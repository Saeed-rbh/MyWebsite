import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Helmet } from "react-helmet-async";
import "./Mafia.css";
import mafiaLogo from "../../assets/mafia_logo.jpg";
import { RoleIcon, TabIcon } from "./MafiaIcons";
import {
  DEFAULT_ROLES_CONFIG,
  PLAYER_COUNT_PILLS,
  RECOMMENDED_LINEUPS,
  ROLE_DEFINITIONS,
  ROLE_ORDER,
  UI_TEXT,
  buildInitialPlayers,
  computeNightPreview,
  createEmptyNightDraft,
  evaluateWinState,
  formatNum,
  getPlayerDisplayName,
  getRecommendedLineupForCount,
  getRoleDescription,
  getRolePrimaryTitle,
  getRoleSecondaryTitle,
  getTeamCounts,
  isMatchingRecommended,
  loadSavedState,
  saveState,
  secureShuffle,
  summarizeConfigRoles,
  validateSetup,
} from "./mafiaData";

const HOLD_UNLOCK_MS = 1050;
const CARD_FLIP_GUARD_MS = 400;
const CARD_FLIP_BACK_MS = 500;

const UNIQUE_MAFIA_KEYS = ["godfather", "drLecter", "silencer"];
const UNIQUE_TOWN_KEYS = ["doctor", "detective", "sniper", "dieHard", "mayor"];

const Mafia = () => {
  const initialSaved = useMemo(() => loadSavedState(), []);

  const [lang, setLang] = useState(() =>
    initialSaved?.lang === "fa" ? "fa" : "en"
  );

  const [rolesConfig, setRolesConfig] = useState(() => {
    if (initialSaved?.rolesConfig && typeof initialSaved.rolesConfig === "object") {
      const merged = { ...DEFAULT_ROLES_CONFIG };
      ROLE_ORDER.forEach((key) => {
        if (typeof initialSaved.rolesConfig[key] === "number") {
          merged[key] = Math.max(0, initialSaved.rolesConfig[key]);
        }
      });
      return merged;
    }
    return { ...DEFAULT_ROLES_CONFIG };
  });

  const [playerNames, setPlayerNames] = useState(() =>
    Array.isArray(initialSaved?.playerNames) ? initialSaved.playerNames : []
  );

  const [gameState, setGameState] = useState(() => {
    const savedMode = initialSaved?.gameState;
    const hasPlayers =
      Array.isArray(initialSaved?.players) && initialSaved.players.length > 0;
    if (!hasPlayers) return "setup";
    if (savedMode === "dealing") return "dealing";
    if (savedMode === "ready" || savedMode === "god") return "ready";
    return "setup";
  });

  const [players, setPlayers] = useState(() =>
    Array.isArray(initialSaved?.players) ? initialSaved.players : []
  );

  const [currentPlayerIndex, setCurrentPlayerIndex] = useState(() => {
    const idx = Number(initialSaved?.currentPlayerIndex || 0);
    const maxIdx = Math.max(0, (initialSaved?.players?.length || 1) - 1);
    return Math.min(Math.max(0, idx), maxIdx);
  });

  const [round, setRound] = useState(() =>
    Math.max(1, Number(initialSaved?.round || 1))
  );
  const [isNightPhase, setIsNightPhase] = useState(() =>
    Boolean(initialSaved?.isNightPhase)
  );
  const [lastSilencedId, setLastSilencedId] = useState(() =>
    initialSaved?.lastSilencedId ?? null
  );
  const [gameLog, setGameLog] = useState(() =>
    Array.isArray(initialSaved?.gameLog) ? initialSaved.gameLog : []
  );

  // Mobile-friendly bottom sheets & dialogs
  const [roleInfoSheetKey, setRoleInfoSheetKey] = useState(null);
  const [isNamesSheetOpen, setIsNamesSheetOpen] = useState(false);
  const [isGuideSheetOpen, setIsGuideSheetOpen] = useState(false);
  const [confirmModal, setConfirmModal] = useState(null); // null | 'abort' | 'redeal' | 'setup'
  const [renameTargetPlayer, setRenameTargetPlayer] = useState(null);
  const [renameDraft, setRenameDraft] = useState("");

  // 3D Card dealing state
  const [isFlipped, setIsFlipped] = useState(false);
  const [showBackContent, setShowBackContent] = useState(false);
  const [canConfirmRole, setCanConfirmRole] = useState(false);
  const [isCardBusy, setIsCardBusy] = useState(false);

  // Hold-to-unlock Moderator gate
  const [holdProgress, setHoldProgress] = useState(0);
  const holdRafRef = useRef(null);
  const holdStartRef = useRef(null);

  // Moderator ("God's Eyes") state
  const [godTab, setGodTab] = useState("roster"); // 'roster' | 'night' | 'log'
  const [rosterFilter, setRosterFilter] = useState("all"); // 'all' | 'alive' | 'mafia' | 'town'
  const [nightDraft, setNightDraft] = useState(() => createEmptyNightDraft());
  const [manualCasualtyOverrides, setManualCasualtyOverrides] = useState({});

  const countStripRef = useRef(null);
  const timersRef = useRef([]);
  const queueTimer = useCallback((fn, delay) => {
    const id = window.setTimeout(() => {
      timersRef.current = timersRef.current.filter((item) => item !== id);
      fn();
    }, delay);
    timersRef.current.push(id);
    return id;
  }, []);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
      if (holdRafRef.current) window.cancelAnimationFrame(holdRafRef.current);
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key !== "Escape") return;
      if (roleInfoSheetKey) setRoleInfoSheetKey(null);
      else if (isGuideSheetOpen) setIsGuideSheetOpen(false);
      else if (isNamesSheetOpen) setIsNamesSheetOpen(false);
      else if (renameTargetPlayer) setRenameTargetPlayer(null);
      else if (confirmModal) setConfirmModal(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [
    roleInfoSheetKey,
    isGuideSheetOpen,
    isNamesSheetOpen,
    renameTargetPlayer,
    confirmModal,
  ]);

  useEffect(() => {
    saveState({
      lang,
      rolesConfig,
      playerNames,
      gameState: gameState === "god" ? "ready" : gameState,
      players,
      currentPlayerIndex,
      round,
      isNightPhase,
      lastSilencedId,
      gameLog,
    });
  }, [
    lang,
    rolesConfig,
    playerNames,
    gameState,
    players,
    currentPlayerIndex,
    round,
    isNightPhase,
    lastSilencedId,
    gameLog,
  ]);

  const t = UI_TEXT[lang];
  const isRtl = lang === "fa";

  const teamCounts = useMemo(() => getTeamCounts(rolesConfig), [rolesConfig]);
  const setupValidation = useMemo(
    () => validateSetup(rolesConfig, lang),
    [rolesConfig, lang]
  );
  const isBestMix = useMemo(
    () => isMatchingRecommended(rolesConfig),
    [rolesConfig]
  );
  const currentRecommendation = useMemo(
    () => getRecommendedLineupForCount(Math.max(5, teamCounts.total)),
    [teamCounts.total]
  );
  const winState = useMemo(() => evaluateWinState(players), [players]);

  // Keep the active player-count pill centered in the horizontal strip
  useEffect(() => {
    if (gameState !== "setup" || !countStripRef.current) return;
    const activeChip = countStripRef.current.querySelector(
      `[data-count-pill="${teamCounts.total}"]`
    );
    if (activeChip && typeof activeChip.scrollIntoView === "function") {
      activeChip.scrollIntoView({
        behavior: "smooth",
        inline: "center",
        block: "nearest",
      });
    }
  }, [teamCounts.total, gameState, lang]);

  // --- SETUP HANDLERS ---

  const selectRecommendedCount = (targetCount) => {
    const clamped = Math.max(5, Math.min(20, targetCount));
    const rec = getRecommendedLineupForCount(clamped);
    setRolesConfig({ ...rec.config });
  };

  const toggleUniqueRole = (roleKey) => {
    setRolesConfig((prev) => ({
      ...prev,
      [roleKey]: prev[roleKey] > 0 ? 0 : 1,
    }));
  };

  const updateRoleCount = (roleKey, delta) => {
    setRolesConfig((prev) => {
      const nextVal = (prev[roleKey] || 0) + delta;
      if (nextVal < 0) return prev;
      if (ROLE_DEFINITIONS[roleKey].unique && nextVal > 1) return prev;
      return { ...prev, [roleKey]: nextVal };
    });
  };

  const updateSeatNameInSetup = (index, value) => {
    setPlayerNames((prev) => {
      const next = [...prev];
      while (next.length <= index) next.push("");
      next[index] = value;
      return next;
    });
  };

  const startNewDeal = useCallback(() => {
    if (!validateSetup(rolesConfig, lang).valid) return;
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];

    const dealtPlayers = buildInitialPlayers(rolesConfig, playerNames);
    setPlayers(dealtPlayers);
    setCurrentPlayerIndex(0);
    setRound(1);
    setIsNightPhase(false);
    setLastSilencedId(null);
    setGameLog([]);
    setGodTab("roster");
    setRosterFilter("all");
    setNightDraft(createEmptyNightDraft());
    setManualCasualtyOverrides({});
    setIsFlipped(false);
    setShowBackContent(false);
    setCanConfirmRole(false);
    setIsCardBusy(false);
    setConfirmModal(null);
    setGameState("dealing");
  }, [rolesConfig, playerNames, lang]);

  const returnToSetup = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
    setIsFlipped(false);
    setShowBackContent(false);
    setCanConfirmRole(false);
    setIsCardBusy(false);
    setConfirmModal(null);
    setGameState("setup");
  }, []);

  // --- CARD DEALING HANDLERS ---

  const handleRevealCard = () => {
    if (isFlipped || isCardBusy) return;
    setIsCardBusy(true);
    setShowBackContent(true);
    setCanConfirmRole(false);

    window.requestAnimationFrame(() => {
      setIsFlipped(true);
    });

    queueTimer(() => {
      setCanConfirmRole(true);
      setIsCardBusy(false);
    }, CARD_FLIP_GUARD_MS);
  };

  const handleHideAndNext = (event) => {
    event?.stopPropagation();
    if (!isFlipped || !canConfirmRole || isCardBusy) return;

    setIsCardBusy(true);
    setCanConfirmRole(false);
    setIsFlipped(false);

    queueTimer(() => {
      setShowBackContent(false);
      if (currentPlayerIndex + 1 >= players.length) {
        setIsCardBusy(false);
        setGameState("ready");
      } else {
        setCurrentPlayerIndex((prev) => prev + 1);
        setIsCardBusy(false);
      }
    }, CARD_FLIP_BACK_MS);
  };

  // --- HOLD TO UNLOCK MODERATOR ---

  const cancelHoldUnlock = useCallback(() => {
    if (holdRafRef.current) {
      window.cancelAnimationFrame(holdRafRef.current);
      holdRafRef.current = null;
    }
    holdStartRef.current = null;
    setHoldProgress(0);
  }, []);

  const beginHoldUnlock = useCallback((event) => {
    if (
      event.type === "pointerdown" &&
      event.button !== 0 &&
      event.pointerType === "mouse"
    ) {
      return;
    }
    if (holdStartRef.current !== null) return;
    holdStartRef.current = performance.now();

    const tick = (now) => {
      if (holdStartRef.current === null) return;
      const elapsed = now - holdStartRef.current;
      const pct = Math.min(1, elapsed / HOLD_UNLOCK_MS);
      setHoldProgress(pct);
      if (pct >= 1) {
        holdStartRef.current = null;
        holdRafRef.current = null;
        setHoldProgress(0);
        if (typeof navigator !== "undefined" && navigator.vibrate) {
          navigator.vibrate(35);
        }
        setGameState("god");
      } else {
        holdRafRef.current = window.requestAnimationFrame(tick);
      }
    };

    holdRafRef.current = window.requestAnimationFrame(tick);
  }, []);

  // --- GOD'S EYES HANDLERS ---

  const appendLog = useCallback((enText, faText) => {
    setGameLog((prev) => [
      {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        en: enText,
        fa: faText,
      },
      ...prev,
    ]);
  }, []);

  const togglePlayerOut = (playerId) => {
    const target = players.find((p) => p.id === playerId);
    if (!target) return;
    const willBeOut = !target.isOut;

    setPlayers((prev) =>
      prev.map((p) =>
        p.id === playerId
          ? { ...p, isOut: willBeOut, outReason: willBeOut ? "vote" : null }
          : p
      )
    );

    const nameEn = getPlayerDisplayName(target, "en");
    const nameFa = getPlayerDisplayName(target, "fa");
    const roleEn = getRolePrimaryTitle(target.roleKey, "en");
    const roleFa = getRolePrimaryTitle(target.roleKey, "fa");

    if (willBeOut) {
      appendLog(
        UI_TEXT.en.logDayOut(round, nameEn, roleEn),
        UI_TEXT.fa.logDayOut(round, nameFa, roleFa)
      );
    } else {
      appendLog(UI_TEXT.en.logRestored(nameEn), UI_TEXT.fa.logRestored(nameFa));
    }
  };

  const togglePlayerArmor = (playerId) => {
    setPlayers((prev) =>
      prev.map((p) =>
        p.id === playerId ? { ...p, armor: p.armor > 0 ? 0 : 1 } : p
      )
    );
  };

  const togglePlayerSelfSave = (playerId) => {
    setPlayers((prev) =>
      prev.map((p) =>
        p.id === playerId ? { ...p, selfSaveUsed: !p.selfSaveUsed } : p
      )
    );
  };

  const toggleMayorVeto = (playerId) => {
    const target = players.find((p) => p.id === playerId);
    if (!target) return;
    const willUse = (target.vetoesLeft ?? 1) > 0;
    setPlayers((prev) =>
      prev.map((p) =>
        p.id === playerId ? { ...p, vetoesLeft: willUse ? 0 : 1 } : p
      )
    );
    if (willUse) {
      appendLog(
        UI_TEXT.en.logMayorVeto(round, getPlayerDisplayName(target, "en")),
        UI_TEXT.fa.logMayorVeto(round, getPlayerDisplayName(target, "fa"))
      );
    }
  };

  const togglePlayerSilencedBadge = (playerId) => {
    setPlayers((prev) =>
      prev.map((p) =>
        p.id === playerId ? { ...p, silencedToday: !p.silencedToday } : p
      )
    );
  };

  const cycleSniperBullets = (playerId) => {
    setPlayers((prev) =>
      prev.map((p) => {
        if (p.id !== playerId) return p;
        const maxB = ROLE_DEFINITIONS.sniper.defaultBullets || 2;
        const nextB = p.bullets <= 0 ? maxB : p.bullets - 1;
        return { ...p, bullets: nextB };
      })
    );
  };

  const cycleDieHardInquiries = (playerId) => {
    setPlayers((prev) =>
      prev.map((p) => {
        if (p.id !== playerId) return p;
        const maxInq = ROLE_DEFINITIONS.dieHard.maxInquiries || 2;
        const nextInq = p.inquiriesUsed >= maxInq ? 0 : p.inquiriesUsed + 1;
        return { ...p, inquiriesUsed: nextInq };
      })
    );
  };

  const openRenameSheet = (player) => {
    setRenameTargetPlayer(player);
    setRenameDraft(player.name || "");
  };

  const saveRenamedPlayer = (e) => {
    e?.preventDefault();
    if (!renameTargetPlayer) return;
    const trimmed = renameDraft.trim();
    const targetId = renameTargetPlayer.id;
    setPlayers((prev) =>
      prev.map((p) => (p.id === targetId ? { ...p, name: trimmed } : p))
    );
    setPlayerNames((prev) => {
      const next = [...prev];
      while (next.length < players.length) next.push("");
      next[targetId - 1] = trimmed;
      return next;
    });
    setRenameTargetPlayer(null);
  };

  const toggleNightTarget = (field, playerId) => {
    setNightDraft((prev) => ({
      ...prev,
      [field]: prev[field] === playerId ? null : playerId,
    }));
    setManualCasualtyOverrides({});
  };

  const toggleDieHardNightInquire = () => {
    setNightDraft((prev) => ({
      ...prev,
      dieHardInquire: !prev.dieHardInquire,
    }));
  };

  const nightPreviewEn = useMemo(
    () => computeNightPreview(players, nightDraft, "en"),
    [players, nightDraft]
  );
  const nightPreviewFa = useMemo(
    () => computeNightPreview(players, nightDraft, "fa"),
    [players, nightDraft]
  );
  const activeNightPreview = lang === "fa" ? nightPreviewFa : nightPreviewEn;

  const effectiveCasualtyIds = useMemo(() => {
    const suggested = new Set(activeNightPreview.suggestedCasualtyIds);
    const aliveIds = players.filter((p) => !p.isOut).map((p) => p.id);
    return aliveIds.filter((id) =>
      Object.prototype.hasOwnProperty.call(manualCasualtyOverrides, id)
        ? manualCasualtyOverrides[id]
        : suggested.has(id)
    );
  }, [players, activeNightPreview.suggestedCasualtyIds, manualCasualtyOverrides]);

  const toggleCasualtyOverride = (playerId) => {
    const currentlyOut = effectiveCasualtyIds.includes(playerId);
    setManualCasualtyOverrides((prev) => ({
      ...prev,
      [playerId]: !currentlyOut,
    }));
  };

  const shuffledEliminatedRoleKeys = useMemo(() => {
    const outKeys = players.filter((p) => p.isOut).map((p) => p.roleKey);
    return secureShuffle(outKeys);
  }, [players, nightDraft.dieHardInquire]);

  const applyNightAndAdvanceDay = () => {
    const casualtySet = new Set(effectiveCasualtyIds);
    const casualtyPlayers = players.filter((p) => casualtySet.has(p.id));
    const newlySilencedId = nightPreviewEn.silencedPlayerId;

    const namesEn = casualtyPlayers
      .map(
        (p) =>
          `${getPlayerDisplayName(p, "en")} (${getRolePrimaryTitle(
            p.roleKey,
            "en"
          )})`
      )
      .join(", ");
    const namesFa = casualtyPlayers
      .map(
        (p) =>
          `${getPlayerDisplayName(p, "fa")} (${getRolePrimaryTitle(
            p.roleKey,
            "fa"
          )})`
      )
      .join("، ");

    const casualtiesTextEn =
      casualtyPlayers.length > 0
        ? UI_TEXT.en.logEliminated(namesEn)
        : UI_TEXT.en.logNobodyDied;
    const casualtiesTextFa =
      casualtyPlayers.length > 0
        ? UI_TEXT.fa.logEliminated(namesFa)
        : UI_TEXT.fa.logNobodyDied;

    appendLog(
      UI_TEXT.en.logNightSummary(
        round,
        casualtiesTextEn,
        nightPreviewEn.notes.join(" ")
      ),
      UI_TEXT.fa.logNightSummary(
        round,
        casualtiesTextFa,
        nightPreviewFa.notes.join(" ")
      )
    );

    setPlayers((prev) =>
      prev.map((p) => {
        const next = {
          ...p,
          silencedToday: newlySilencedId === p.id && !casualtySet.has(p.id),
        };
        if (casualtySet.has(p.id)) {
          next.isOut = true;
          next.outReason = "night";
        }
        if (nightPreviewEn.armorBrokenPlayerId === p.id) {
          next.armor = Math.max(0, next.armor - 1);
        }
        if (p.roleKey === "doctor" && nightPreviewEn.doctorSelfSaving) {
          next.selfSaveUsed = true;
        }
        if (p.roleKey === "drLecter" && nightPreviewEn.lecterSelfSaving) {
          next.selfSaveUsed = true;
        }
        if (p.roleKey === "sniper" && nightPreviewEn.sniperFired) {
          next.bullets = Math.max(0, next.bullets - 1);
        }
        if (p.roleKey === "dieHard" && nightDraft.dieHardInquire) {
          const maxInq = ROLE_DEFINITIONS.dieHard.maxInquiries || 2;
          next.inquiriesUsed = Math.min(maxInq, next.inquiriesUsed + 1);
        }
        return next;
      })
    );

    setLastSilencedId(newlySilencedId || null);
    setNightDraft(createEmptyNightDraft());
    setManualCasualtyOverrides({});
    setRound((r) => r + 1);
    setIsNightPhase(false);
    setGodTab("roster");
  };

  // --- SHARED CONTROLS & BOTTOM SHEETS ---

  const renderLangSwitch = () => (
    <div className="lang-segmented" role="group" aria-label="Language">
      <button
        type="button"
        className={`lang-seg-btn ${lang === "en" ? "active" : ""}`}
        onClick={() => setLang("en")}
      >
        EN
      </button>
      <button
        type="button"
        className={`lang-seg-btn lang-seg-fa ${lang === "fa" ? "active" : ""}`}
        onClick={() => setLang("fa")}
      >
        فا
      </button>
    </div>
  );

  const renderRoleInfoSheet = () => {
    if (!roleInfoSheetKey) return null;
    const def = ROLE_DEFINITIONS[roleInfoSheetKey];
    if (!def) return null;

    return (
      <div
        className="sheet-backdrop"
        onClick={() => setRoleInfoSheetKey(null)}
      >
        <div
          className="ios-sheet"
          role="dialog"
          aria-modal="true"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="sheet-grabber" aria-hidden="true" />
          <div className="sheet-header">
            <div className={`sheet-role-badge badge-${def.team}`}>
              <RoleIcon roleKey={roleInfoSheetKey} size={22} />
            </div>
            <div className="sheet-role-titles">
              <h3>{getRolePrimaryTitle(roleInfoSheetKey, lang)}</h3>
              <span>{getRoleSecondaryTitle(roleInfoSheetKey, lang)}</span>
            </div>
            <button
              type="button"
              className="sheet-done-btn"
              onClick={() => setRoleInfoSheetKey(null)}
            >
              {t.doneBtn}
            </button>
          </div>
          <p className="sheet-role-desc">
            {getRoleDescription(roleInfoSheetKey, lang)}
          </p>
        </div>
      </div>
    );
  };

  const renderLineupGuideSheet = () => {
    if (!isGuideSheetOpen) return null;

    return (
      <div
        className="sheet-backdrop"
        onClick={() => setIsGuideSheetOpen(false)}
      >
        <div
          className="ios-sheet ios-sheet-tall"
          role="dialog"
          aria-modal="true"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="sheet-grabber" aria-hidden="true" />
          <div className="sheet-toolbar">
            <h3 className="sheet-toolbar-title">{t.guideSheetTitle}</h3>
            <button
              type="button"
              className="sheet-done-btn"
              onClick={() => setIsGuideSheetOpen(false)}
            >
              {t.doneBtn}
            </button>
          </div>

          <p className="sheet-subhint">{t.guideSheetSub}</p>

          <div className="sheet-scroll-body">
            <div className="guide-rows-list">
              {PLAYER_COUNT_PILLS.map((count) => {
                const entry = RECOMMENDED_LINEUPS[count];
                const counts = getTeamCounts(entry.config);
                const isActive =
                  isBestMix && teamCounts.total === count;

                return (
                  <button
                    key={count}
                    type="button"
                    className={`guide-row-card ${isActive ? "active" : ""}`}
                    onClick={() => {
                      selectRecommendedCount(count);
                      setIsGuideSheetOpen(false);
                    }}
                  >
                    <div className="guide-row-top">
                      <div className="guide-count-title">
                        <span className="guide-num-pill">
                          {formatNum(count, lang)}
                        </span>
                        <strong>
                          {lang === "fa" ? entry.tagFa : entry.tagEn}
                        </strong>
                      </div>

                      <span
                        className={`guide-use-tag ${isActive ? "active" : ""}`}
                      >
                        {isActive ? t.activeLineupBtn : t.loadLineupBtn}
                      </span>
                    </div>

                    <p className="guide-roles-line">
                      {summarizeConfigRoles(entry.config, lang)}
                    </p>

                    <p className="guide-why-line">
                      {lang === "fa" ? entry.whyFa : entry.whyEn}
                    </p>

                    <div className="guide-mini-counts">
                      <span className="gmc-mafia">
                        {formatNum(counts.mafia, lang)} {t.mafiaShort}
                      </span>
                      <span>·</span>
                      <span className="gmc-town">
                        {formatNum(counts.town, lang)} {t.townShort}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderNamesSheet = () => {
    if (!isNamesSheetOpen) return null;
    const filledCount = playerNames
      .slice(0, teamCounts.total)
      .filter((n) => n && n.trim()).length;

    return (
      <div
        className="sheet-backdrop"
        onClick={() => setIsNamesSheetOpen(false)}
      >
        <div
          className="ios-sheet ios-sheet-tall"
          role="dialog"
          aria-modal="true"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="sheet-grabber" aria-hidden="true" />
          <div className="sheet-toolbar">
            {filledCount > 0 ? (
              <button
                type="button"
                className="sheet-clear-btn"
                onClick={() => setPlayerNames([])}
              >
                {t.clearNames}
              </button>
            ) : (
              <span className="sheet-spacer" />
            )}
            <h3 className="sheet-toolbar-title">{t.namesModalTitle}</h3>
            <button
              type="button"
              className="sheet-done-btn"
              onClick={() => setIsNamesSheetOpen(false)}
            >
              {t.doneBtn}
            </button>
          </div>

          <p className="sheet-subhint">{t.namesModalHint}</p>

          <div className="sheet-scroll-body">
            <div className="grouped-inputs-list">
              {Array.from({ length: teamCounts.total }).map((_, idx) => (
                <div key={idx} className="grouped-input-row">
                  <span className="grouped-seat-num">
                    {formatNum(idx + 1, lang)}
                  </span>
                  <input
                    type="text"
                    value={playerNames[idx] || ""}
                    onChange={(e) => updateSeatNameInSetup(idx, e.target.value)}
                    placeholder={t.playerPlaceholder(idx + 1)}
                    maxLength={24}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderRenamePlayerSheet = () => {
    if (!renameTargetPlayer) return null;
    return (
      <div
        className="sheet-backdrop"
        onClick={() => setRenameTargetPlayer(null)}
      >
        <form
          className="ios-sheet"
          role="dialog"
          aria-modal="true"
          onClick={(e) => e.stopPropagation()}
          onSubmit={saveRenamedPlayer}
        >
          <div className="sheet-grabber" aria-hidden="true" />
          <div className="sheet-toolbar">
            <button
              type="button"
              className="sheet-cancel-btn"
              onClick={() => setRenameTargetPlayer(null)}
            >
              {t.confirmCancel}
            </button>
            <h3 className="sheet-toolbar-title">
              {t.renameSeatTitle} #{formatNum(renameTargetPlayer.id, lang)}
            </h3>
            <button type="submit" className="sheet-done-btn">
              {t.saveBtn}
            </button>
          </div>
          <div className="rename-field-wrap">
            <input
              type="text"
              className="rename-sheet-input"
              value={renameDraft}
              autoFocus
              maxLength={24}
              placeholder={t.playerPlaceholder(renameTargetPlayer.id)}
              onChange={(e) => setRenameDraft(e.target.value)}
            />
          </div>
        </form>
      </div>
    );
  };

  const renderConfirmModal = () => {
    if (!confirmModal) return null;
    const isRedeal = confirmModal === "redeal";
    return (
      <div className="sheet-backdrop" onClick={() => setConfirmModal(null)}>
        <div
          className="ios-alert-dialog"
          role="alertdialog"
          aria-modal="true"
          onClick={(e) => e.stopPropagation()}
        >
          <h3>{isRedeal ? t.confirmRedealTitle : t.confirmAbortTitle}</h3>
          <p>{isRedeal ? t.confirmRedealBody : t.confirmAbortBody}</p>
          <div className="alert-actions">
            <button
              type="button"
              className="alert-btn alert-btn-cancel"
              onClick={() => setConfirmModal(null)}
            >
              {t.confirmCancel}
            </button>
            <button
              type="button"
              className={`alert-btn ${
                isRedeal ? "alert-btn-primary" : "alert-btn-destructive"
              }`}
              onClick={() => {
                if (isRedeal) startNewDeal();
                else returnToSetup();
              }}
            >
              {isRedeal ? t.confirmRedealYes : t.confirmYes}
            </button>
          </div>
        </div>
      </div>
    );
  };

  // --- 1. SETUP SCREEN ---

  const renderUniqueRoleTile = (roleKey) => {
    const def = ROLE_DEFINITIONS[roleKey];
    const isSelected = (rolesConfig[roleKey] || 0) > 0;
    const primary = getRolePrimaryTitle(roleKey, lang);
    const secondary = getRoleSecondaryTitle(roleKey, lang);
    const shortHint = lang === "fa" ? def.shortFa : def.shortEn;

    return (
      <div
        key={roleKey}
        className={`role-tile team-${def.team} ${isSelected ? "selected" : ""}`}
      >
        <button
          type="button"
          className="role-tile-main"
          aria-pressed={isSelected}
          onClick={() => toggleUniqueRole(roleKey)}
        >
          <div className="role-tile-top">
            <span className="role-tile-icon">
              <RoleIcon roleKey={roleKey} size={20} />
            </span>
            <span
              className={`role-check ${isSelected ? "checked" : ""}`}
              aria-hidden="true"
            >
              {isSelected ? "✓" : "+"}
            </span>
          </div>
          <div className="role-tile-text">
            <span className="rt-primary">{primary}</span>
            <span className="rt-secondary">{secondary}</span>
            <span className="rt-hint">{shortHint}</span>
          </div>
        </button>

        <button
          type="button"
          className="role-tile-info-btn"
          aria-label={`${primary} info`}
          onClick={() => setRoleInfoSheetKey(roleKey)}
        >
          i
        </button>
      </div>
    );
  };

  const renderStepperRow = (roleKey) => {
    const def = ROLE_DEFINITIONS[roleKey];
    const count = rolesConfig[roleKey] || 0;
    const primary = getRolePrimaryTitle(roleKey, lang);
    const secondary = getRoleSecondaryTitle(roleKey, lang);

    return (
      <div
        key={roleKey}
        className={`stepper-card team-${def.team} ${count > 0 ? "has-count" : ""}`}
      >
        <button
          type="button"
          className="stepper-role-label"
          onClick={() => setRoleInfoSheetKey(roleKey)}
        >
          <span className="stepper-icon">
            <RoleIcon roleKey={roleKey} size={20} />
          </span>
          <div className="stepper-titles">
            <span className="st-primary">{primary}</span>
            <span className="st-secondary">{secondary}</span>
          </div>
        </button>

        <div className="touch-stepper">
          <button
            type="button"
            className="touch-step-btn"
            disabled={count <= 0}
            onClick={() => updateRoleCount(roleKey, -1)}
            aria-label={`Remove ${primary}`}
          >
            −
          </button>
          <span className={`touch-step-val ${count > 0 ? "active" : ""}`}>
            {formatNum(count, lang)}
          </span>
          <button
            type="button"
            className="touch-step-btn"
            onClick={() => updateRoleCount(roleKey, 1)}
            aria-label={`Add ${primary}`}
          >
            +
          </button>
        </div>
      </div>
    );
  };

  const renderSetup = () => {
    const mafiaPct =
      teamCounts.total > 0
        ? Math.round((teamCounts.mafia / teamCounts.total) * 100)
        : 0;
    const filledNamesCount = playerNames
      .slice(0, teamCounts.total)
      .filter((n) => n && n.trim()).length;

    const recTag =
      lang === "fa"
        ? currentRecommendation.tagFa
        : currentRecommendation.tagEn;
    const recWhy =
      lang === "fa"
        ? currentRecommendation.whyFa
        : currentRecommendation.whyEn;

    return (
      <div className="mafia-screen setup-screen">
        {/* Liquid Glass Top Toolbar */}
        <header className="glass-topbar">
          <div className="topbar-brand">
            <img src={mafiaLogo} alt="" className="brand-avatar" />
            <div className="brand-heading">
              <h1>{t.appTitle}</h1>
            </div>
          </div>

          <div className="topbar-trailing">
            <button
              type="button"
              className={`toolbar-pill-btn ${filledNamesCount > 0 ? "has-badge" : ""}`}
              onClick={() => setIsNamesSheetOpen(true)}
            >
              <span>{t.playerNamesBtn}</span>
              {filledNamesCount > 0 && (
                <strong className="pill-count-dot">
                  {formatNum(filledNamesCount, lang)}
                </strong>
              )}
            </button>
            {renderLangSwitch()}
          </div>
        </header>

        {/* Scrollable Content Layer */}
        <div className="screen-scroll-content setup-scroll">
          {/* Smart Auto-Balanced Player Count Card */}
          <section className="hero-count-card">
            <div className="hero-count-top">
              <div className="hero-count-labels">
                <div className="hc-title-row">
                  <span className="hc-title">{t.playersLabel}</span>
                  <span
                    className={`mix-mode-pill ${
                      isBestMix ? "is-best" : "is-custom"
                    }`}
                  >
                    {isBestMix ? `✦ ${t.autoBalancedBadge}` : t.customMixBadge}
                  </span>
                </div>
                <span className="hc-tag">{recTag}</span>
              </div>

              <div className="touch-stepper hero-stepper">
                <button
                  type="button"
                  className="touch-step-btn"
                  disabled={teamCounts.total <= 5}
                  onClick={() => selectRecommendedCount(teamCounts.total - 1)}
                  aria-label="Decrease players"
                >
                  −
                </button>
                <span className="touch-step-val hero-val">
                  {formatNum(teamCounts.total, lang)}
                </span>
                <button
                  type="button"
                  className="touch-step-btn"
                  disabled={teamCounts.total >= 20}
                  onClick={() => selectRecommendedCount(teamCounts.total + 1)}
                  aria-label="Increase players"
                >
                  +
                </button>
              </div>
            </div>

            {/* Scrollable 5..15 Player Count Strip */}
            <div
              ref={countStripRef}
              className="counts-scroll-strip"
              role="group"
              aria-label="Select player count"
            >
              {PLAYER_COUNT_PILLS.map((num) => (
                <button
                  key={num}
                  type="button"
                  data-count-pill={num}
                  className={`count-chip ${
                    teamCounts.total === num && isBestMix ? "active" : ""
                  } ${teamCounts.total === num && !isBestMix ? "current-custom" : ""}`}
                  onClick={() => selectRecommendedCount(num)}
                >
                  {formatNum(num, lang)}
                </button>
              ))}
            </div>

            {/* Balance Rationale & Quick Guide / Reset Actions */}
            <div className="rec-rationale-bar">
              <p className="rec-why-text">{recWhy}</p>
              <div className="rec-actions-row">
                <button
                  type="button"
                  className="inline-link-pill"
                  onClick={() => setIsGuideSheetOpen(true)}
                >
                  {t.guideBtn}
                </button>
                {!isBestMix && teamCounts.total >= 5 && (
                  <button
                    type="button"
                    className="inline-link-pill accent"
                    onClick={() => selectRecommendedCount(teamCounts.total)}
                  >
                    {t.resetToBestBtn}
                  </button>
                )}
              </div>
            </div>
          </section>

          {/* Mafia Team Section */}
          <section className="team-block">
            <div className="section-heading heading-mafia">
              <div className="sh-left">
                <span className="sh-dot dot-mafia" />
                <h2>{t.mafiaSection}</h2>
              </div>
              <span className="sh-count">{formatNum(teamCounts.mafia, lang)}</span>
            </div>

            <div className="role-tiles-grid">
              {UNIQUE_MAFIA_KEYS.map((key) => renderUniqueRoleTile(key))}
            </div>
            {renderStepperRow("simpleMafia")}
          </section>

          {/* Town Team Section */}
          <section className="team-block">
            <div className="section-heading heading-town">
              <div className="sh-left">
                <span className="sh-dot dot-town" />
                <h2>{t.townSection}</h2>
              </div>
              <span className="sh-count">{formatNum(teamCounts.town, lang)}</span>
            </div>

            <div className="role-tiles-grid">
              {UNIQUE_TOWN_KEYS.map((key) => renderUniqueRoleTile(key))}
            </div>
            {renderStepperRow("civilian")}
          </section>
        </div>

        {/* Floating Liquid Glass Bottom Action Bar */}
        <footer className="glass-bottom-bar">
          <div className={`bottom-balance-strip tone-${setupValidation.tone}`}>
            <span className="balance-text">{setupValidation.reason}</span>
            <div className="mini-ratio-bar" aria-hidden="true">
              <span
                className="ratio-mafia"
                style={{ width: `${mafiaPct}%` }}
              />
              <span
                className="ratio-town"
                style={{ width: `${Math.max(0, 100 - mafiaPct)}%` }}
              />
            </div>
          </div>

          <button
            type="button"
            className="primary-cta-btn"
            disabled={!setupValidation.valid}
            onClick={startNewDeal}
          >
            {t.dealCta(teamCounts.total)}
          </button>
        </footer>
      </div>
    );
  };

  // --- 2. CARD DEALING SCREEN ---

  const renderDealing = () => {
    const currentPlayer = players[currentPlayerIndex] || players[0];
    if (!currentPlayer) return null;

    const total = players.length;
    const displayName = getPlayerDisplayName(currentPlayer, lang);
    const hasCustomName = Boolean((currentPlayer.name || "").trim());
    const isLastPlayer = currentPlayerIndex + 1 >= total;
    const nextPlayer = !isLastPlayer ? players[currentPlayerIndex + 1] : null;
    const nextDisplayName = nextPlayer
      ? getPlayerDisplayName(nextPlayer, lang)
      : "";

    return (
      <div className="mafia-screen dealing-screen">
        <header className="glass-topbar">
          <button
            type="button"
            className="toolbar-pill-btn"
            onClick={() => setConfirmModal("abort")}
          >
            {t.exitBtn}
          </button>

          <div className="deal-progress-cluster">
            <span className="deal-step-text">
              {t.dealingStep(currentPlayerIndex + 1, total)}
            </span>
            <div className="seat-dots" aria-hidden="true">
              {players.map((p, idx) => (
                <span
                  key={p.id}
                  className={`seat-dot ${
                    idx < currentPlayerIndex
                      ? "done"
                      : idx === currentPlayerIndex
                      ? "current"
                      : ""
                  }`}
                />
              ))}
            </div>
          </div>

          {renderLangSwitch()}
        </header>

        <div className="card-deal-stage">
          <div className="card-perspective">
            <div className={`playing-card ${isFlipped ? "flipped" : ""}`}>
              {/* FRONT FACE */}
              <div
                className="playing-card-face card-front"
                role="button"
                tabIndex={isFlipped ? -1 : 0}
                aria-hidden={isFlipped}
                onClick={handleRevealCard}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    handleRevealCard();
                  }
                }}
              >
                <div className="card-ornament-frame">
                  <div className="card-corner-top">
                    <span className="card-seat-chip">
                      {t.seatLabel(currentPlayer.id)}
                    </span>
                    <img src={mafiaLogo} alt="" className="card-mini-crest" />
                  </div>

                  <div className="card-front-hero">
                    <span className="pass-eyebrow">{t.passDeviceTo}</span>
                    <h2 className="dealing-player-name">{displayName}</h2>
                    {hasCustomName && (
                      <span className="dealing-seat-sub">
                        {t.playerPlaceholder(currentPlayer.id)}
                      </span>
                    )}
                    <p className="dealing-tap-instruction">{t.tapCardPrompt}</p>
                  </div>

                  <button
                    type="button"
                    className="card-reveal-pill"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleRevealCard();
                    }}
                  >
                    {t.revealButton}
                  </button>
                </div>
              </div>

              {/* BACK FACE */}
              <div
                className="playing-card-face card-back"
                aria-hidden={!isFlipped}
              >
                {showBackContent && (
                  <div className="card-ornament-frame back-frame">
                    <div className="card-corner-top">
                      <span className="back-seat-owner">
                        #{formatNum(currentPlayer.id, lang)} · {displayName}
                      </span>
                      <span className="stealth-alignment-pill">
                        {currentPlayer.team === "mafia"
                          ? t.teamMafiaBadge
                          : t.teamTownBadge}
                      </span>
                    </div>

                    <div className="card-back-hero">
                      <div className="role-medallion">
                        <RoleIcon roleKey={currentPlayer.roleKey} size={32} />
                      </div>
                      <h2 className="revealed-role-title">
                        {getRolePrimaryTitle(currentPlayer.roleKey, lang)}
                      </h2>
                      <span className="revealed-role-sub">
                        {getRoleSecondaryTitle(currentPlayer.roleKey, lang)}
                      </span>

                      <div className="revealed-ability-card">
                        <p>{getRoleDescription(currentPlayer.roleKey, lang)}</p>
                      </div>

                      <p className="memorize-caption">{t.secretKeepHidden}</p>
                    </div>

                    <button
                      type="button"
                      className="card-next-btn"
                      disabled={!canConfirmRole || isCardBusy}
                      onClick={handleHideAndNext}
                    >
                      {isLastPlayer
                        ? t.hideAndFinish
                        : t.hideAndPassTo(nextDisplayName)}
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // --- 3. SAFE HANDOFF / GAME READY SCREEN ---

  const renderReady = () => {
    const initialMafiaCount = players.filter((p) => p.team === "mafia").length;
    const initialTownCount = players.filter((p) => p.team === "town").length;

    const deckRoleCounts = ROLE_ORDER.map((key) => ({
      key,
      team: ROLE_DEFINITIONS[key].team,
      count: players.filter((p) => p.roleKey === key).length,
    })).filter((item) => item.count > 0);

    return (
      <div className="mafia-screen ready-screen">
        <header className="glass-topbar">
          <div className="topbar-brand">
            <img src={mafiaLogo} alt="" className="brand-avatar" />
            <div className="brand-heading">
              <h1>{t.gameReadyTitle}</h1>
              <p className="brand-sub">{t.gameReadySubtitle}</p>
            </div>
          </div>
          {renderLangSwitch()}
        </header>

        <div className="screen-scroll-content ready-scroll">
          <div className="ready-stats-grid">
            <div className="ready-stat-box stat-neutral">
              <strong>{formatNum(players.length, lang)}</strong>
              <span>{t.playersStat}</span>
            </div>
            <div className="ready-stat-box stat-mafia">
              <strong>{formatNum(initialMafiaCount, lang)}</strong>
              <span>{t.mafiaShort}</span>
            </div>
            <div className="ready-stat-box stat-town">
              <strong>{formatNum(initialTownCount, lang)}</strong>
              <span>{t.townShort}</span>
            </div>
          </div>

          <section className="ready-lineup-card">
            <h2>{t.lineupSummary}</h2>
            <div className="ready-role-chips">
              {deckRoleCounts.map((item) => (
                <span
                  key={item.key}
                  className={`lineup-chip chip-${item.team}`}
                >
                  <RoleIcon roleKey={item.key} size={15} />
                  <span>
                    {getRolePrimaryTitle(item.key, lang)} ×
                    {formatNum(item.count, lang)}
                  </span>
                </span>
              ))}
            </div>
          </section>

          <section className="moderator-handoff-card">
            <h3>{t.handoffTitle}</h3>
            <p>{t.handoffNotice}</p>
          </section>
        </div>

        <footer className="glass-bottom-bar ready-bottom-bar">
          <button
            type="button"
            className={`hold-moderator-btn ${
              holdProgress > 0 ? "is-holding" : ""
            }`}
            onPointerDown={beginHoldUnlock}
            onPointerUp={cancelHoldUnlock}
            onPointerLeave={cancelHoldUnlock}
            onPointerCancel={cancelHoldUnlock}
            onContextMenu={(e) => e.preventDefault()}
            onKeyDown={(e) => {
              if ((e.key === "Enter" || e.key === " ") && !e.repeat) {
                e.preventDefault();
                beginHoldUnlock(e);
              }
            }}
            onKeyUp={(e) => {
              if (e.key === "Enter" || e.key === " ") cancelHoldUnlock();
            }}
          >
            <span
              className="hold-progress-fill"
              style={{ transform: `scaleX(${holdProgress})` }}
              aria-hidden="true"
            />
            <span className="hold-btn-content">
              {holdProgress > 0 ? t.holdingUnlock : t.holdToUnlock}
            </span>
          </button>

          <div className="ready-secondary-grid">
            <button
              type="button"
              className="secondary-pill-btn"
              onClick={() => setConfirmModal("redeal")}
            >
              {t.redealSame}
            </button>
            <button
              type="button"
              className="secondary-pill-btn"
              onClick={() => setConfirmModal("setup")}
            >
              {t.editSetup}
            </button>
          </div>
        </footer>
      </div>
    );
  };

  // --- 4. MODERATOR PANEL ("GOD'S EYES") ---

  const renderWinOrChaosBanner = () => {
    if (winState.winner === "town") {
      return (
        <div className="status-banner banner-town">
          <strong>{t.townWinsTitle}</strong>
          <span>{t.townWinsDesc}</span>
        </div>
      );
    }
    if (winState.winner === "mafia") {
      return (
        <div className="status-banner banner-mafia">
          <strong>{t.mafiaWinsTitle}</strong>
          <span>
            {winState.reason === "handshake"
              ? t.mafiaWinsHandshake
              : t.mafiaWinsParity}
          </span>
        </div>
      );
    }
    if (winState.chaosDay) {
      return (
        <div className="status-banner banner-chaos">
          <strong>{t.chaosBanner}</strong>
        </div>
      );
    }
    return null;
  };

  const renderGodRoster = () => {
    const filtered = players.filter((p) => {
      if (rosterFilter === "alive") return !p.isOut;
      if (rosterFilter === "mafia") return p.team === "mafia";
      if (rosterFilter === "town") return p.team === "town";
      return true;
    });

    return (
      <div className="god-view-stack">
        <div className="ios-segmented">
          {[
            ["all", t.filterAll],
            ["alive", t.filterAlive],
            ["mafia", t.filterMafia],
            ["town", t.filterTown],
          ].map(([key, label]) => (
            <button
              key={key}
              type="button"
              className={`seg-option ${rosterFilter === key ? "active" : ""}`}
              onClick={() => setRosterFilter(key)}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="roster-cards-list">
          {filtered.map((player) => {
            const displayName = getPlayerDisplayName(player, lang);
            const hasResources =
              player.silencedToday ||
              player.roleKey === "dieHard" ||
              player.roleKey === "sniper" ||
              player.roleKey === "mayor" ||
              player.roleKey === "doctor" ||
              player.roleKey === "drLecter";

            return (
              <div
                key={player.id}
                className={`roster-seat-card team-${player.team} ${
                  player.isOut ? "is-out" : ""
                }`}
              >
                <div className="roster-card-main">
                  <div className="roster-seat-badge">
                    <RoleIcon roleKey={player.roleKey} size={18} />
                    <span className="seat-num-mini">
                      {formatNum(player.id, lang)}
                    </span>
                  </div>

                  <button
                    type="button"
                    className="roster-identity-btn"
                    onClick={() => openRenameSheet(player)}
                  >
                    <span className="roster-player-name">
                      {displayName}
                      <i className="rename-glyph" aria-hidden="true">
                        ✎
                      </i>
                    </span>
                    <span className="roster-role-line">
                      <strong>
                        {getRolePrimaryTitle(player.roleKey, lang)}
                      </strong>
                      <em>{getRoleSecondaryTitle(player.roleKey, lang)}</em>
                    </span>
                  </button>

                  <button
                    type="button"
                    className={`roster-action-pill ${
                      player.isOut ? "is-restore" : "is-vote"
                    }`}
                    onClick={() => togglePlayerOut(player.id)}
                  >
                    {player.isOut ? t.revivePlayer : t.markOutVote}
                  </button>
                </div>

                {hasResources && (
                  <div className="roster-resources-bar">
                    {player.silencedToday && (
                      <button
                        type="button"
                        className="resource-chip silenced"
                        onClick={() => togglePlayerSilencedBadge(player.id)}
                      >
                        {t.silencedToday}
                      </button>
                    )}

                    {player.roleKey === "dieHard" && (
                      <>
                        <button
                          type="button"
                          className={`resource-chip ${
                            player.armor > 0 ? "active" : "spent"
                          }`}
                          onClick={() => togglePlayerArmor(player.id)}
                        >
                          {player.armor > 0 ? t.armorIntact : t.armorBroken}
                        </button>
                        <button
                          type="button"
                          className="resource-chip neutral"
                          onClick={() => cycleDieHardInquiries(player.id)}
                        >
                          {t.inquiriesLeft(
                            player.inquiriesUsed,
                            ROLE_DEFINITIONS.dieHard.maxInquiries
                          )}
                        </button>
                      </>
                    )}

                    {player.roleKey === "sniper" && (
                      <button
                        type="button"
                        className={`resource-chip ${
                          player.bullets > 0 ? "active" : "spent"
                        }`}
                        onClick={() => cycleSniperBullets(player.id)}
                      >
                        {t.bulletsLeft(player.bullets)}
                      </button>
                    )}

                    {player.roleKey === "mayor" && (
                      <button
                        type="button"
                        className={`resource-chip ${
                          (player.vetoesLeft ?? 1) > 0 ? "active" : "spent"
                        }`}
                        onClick={() => toggleMayorVeto(player.id)}
                      >
                        {(player.vetoesLeft ?? 1) > 0 ? t.vetoReady : t.vetoUsed}
                      </button>
                    )}

                    {(player.roleKey === "doctor" ||
                      player.roleKey === "drLecter") && (
                      <button
                        type="button"
                        className={`resource-chip ${
                          !player.selfSaveUsed ? "active" : "spent"
                        }`}
                        onClick={() => togglePlayerSelfSave(player.id)}
                      >
                        {!player.selfSaveUsed ? t.selfSaveReady : t.selfSaveUsed}
                      </button>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  const renderTargetChipGroup = (
    candidates,
    selectedId,
    field,
    disabledPredicate
  ) => (
    <div className="target-chips-wrap">
      {candidates.map((p) => {
        const isSelected = selectedId === p.id;
        const isDisabled = disabledPredicate ? disabledPredicate(p) : false;
        return (
          <button
            key={p.id}
            type="button"
            disabled={isDisabled}
            className={`target-chip team-${p.team} ${
              isSelected ? "selected" : ""
            }`}
            onClick={() => toggleNightTarget(field, p.id)}
          >
            <span className="tc-num">#{formatNum(p.id, lang)}</span>
            <span className="tc-name">{getPlayerDisplayName(p, lang)}</span>
          </button>
        );
      })}
    </div>
  );

  const renderGodNight = () => {
    const alivePlayers = players.filter((p) => !p.isOut);
    const aliveMafia = alivePlayers.filter((p) => p.team === "mafia");

    const lecter = alivePlayers.find((p) => p.roleKey === "drLecter");
    const silencer = alivePlayers.find((p) => p.roleKey === "silencer");
    const doctor = alivePlayers.find((p) => p.roleKey === "doctor");
    const detective = alivePlayers.find((p) => p.roleKey === "detective");
    const sniper = alivePlayers.find((p) => p.roleKey === "sniper");
    const dieHard = alivePlayers.find((p) => p.roleKey === "dieHard");

    return (
      <div className="god-view-stack">
        <div className="night-header-box">
          <h3>{t.nightHeader(round)}</h3>
          <p>{t.nightSub}</p>
        </div>

        {/* 1. Mafia Night Shot */}
        {aliveMafia.length > 0 && (
          <section className="night-card">
            <div className="night-card-head">
              <div className="nc-title">
                <RoleIcon roleKey="godfather" size={18} />
                <span>{t.stepMafiaShot}</span>
              </div>
              {!nightDraft.mafiaTargetId && (
                <span className="nc-meta">{t.skippedBadge}</span>
              )}
            </div>
            {renderTargetChipGroup(
              alivePlayers,
              nightDraft.mafiaTargetId,
              "mafiaTargetId"
            )}
          </section>
        )}

        {/* 2. Dr. Lecter Save */}
        {lecter && (
          <section className="night-card">
            <div className="night-card-head">
              <div className="nc-title">
                <RoleIcon roleKey="drLecter" size={18} />
                <span>{t.stepLecterSave}</span>
              </div>
              <span className="nc-meta">
                {lecter.selfSaveUsed ? t.selfSaveLimitNote : ""}
              </span>
            </div>
            {renderTargetChipGroup(
              aliveMafia,
              nightDraft.lecterSaveId,
              "lecterSaveId",
              (p) => p.id === lecter.id && lecter.selfSaveUsed
            )}
          </section>
        )}

        {/* 3. Natasha / Silencer */}
        {silencer && (
          <section className="night-card">
            <div className="night-card-head">
              <div className="nc-title">
                <RoleIcon roleKey="silencer" size={18} />
                <span>{t.stepSilencer}</span>
              </div>
              {lastSilencedId && (
                <span className="nc-meta">{t.repeatSilenceNote}</span>
              )}
            </div>
            {renderTargetChipGroup(
              alivePlayers,
              nightDraft.silencerTargetId,
              "silencerTargetId",
              (p) => p.id === lastSilencedId
            )}
          </section>
        )}

        {/* 4. Town Doctor Save */}
        {doctor && (
          <section className="night-card">
            <div className="night-card-head">
              <div className="nc-title">
                <RoleIcon roleKey="doctor" size={18} />
                <span>{t.stepDoctorSave}</span>
              </div>
              <span className="nc-meta">
                {doctor.selfSaveUsed ? t.selfSaveLimitNote : ""}
              </span>
            </div>
            {renderTargetChipGroup(
              alivePlayers,
              nightDraft.doctorSaveId,
              "doctorSaveId",
              (p) => p.id === doctor.id && doctor.selfSaveUsed
            )}
          </section>
        )}

        {/* 5. Detective Inquiry */}
        {detective && (
          <section className="night-card">
            <div className="night-card-head">
              <div className="nc-title">
                <RoleIcon roleKey="detective" size={18} />
                <span>{t.stepDetective}</span>
              </div>
            </div>
            {renderTargetChipGroup(
              alivePlayers.filter((p) => p.id !== detective.id),
              nightDraft.detectiveTargetId,
              "detectiveTargetId"
            )}

            {activeNightPreview.detectiveResult && (
              <div
                className={`detective-callout ${
                  activeNightPreview.detectiveResult.isPositive
                    ? "positive"
                    : "negative"
                }`}
              >
                <strong>
                  {activeNightPreview.detectiveResult.isPositive
                    ? t.detectivePositive
                    : t.detectiveNegative}
                </strong>
                {activeNightPreview.detectiveResult.isGodfather && (
                  <span>{t.detectiveGodfatherNote}</span>
                )}
              </div>
            )}
          </section>
        )}

        {/* 6. Sniper Shot */}
        {sniper && (
          <section className="night-card">
            <div className="night-card-head">
              <div className="nc-title">
                <RoleIcon roleKey="sniper" size={18} />
                <span>{t.stepSniper}</span>
              </div>
              <span className="nc-meta">
                {sniper.bullets > 0
                  ? t.bulletsLeft(sniper.bullets)
                  : t.noBulletsNote}
              </span>
            </div>
            {sniper.bullets > 0 &&
              renderTargetChipGroup(
                alivePlayers.filter((p) => p.id !== sniper.id),
                nightDraft.sniperTargetId,
                "sniperTargetId"
              )}
          </section>
        )}

        {/* 7. Die-Hard Inquiry */}
        {dieHard && (
          <section className="night-card">
            <div className="night-card-head">
              <div className="nc-title">
                <RoleIcon roleKey="dieHard" size={18} />
                <span>{t.stepDieHard}</span>
              </div>
              <span className="nc-meta">
                {t.inquiriesLeft(
                  dieHard.inquiriesUsed,
                  ROLE_DEFINITIONS.dieHard.maxInquiries
                )}
              </span>
            </div>

            <button
              type="button"
              aria-pressed={nightDraft.dieHardInquire}
              className={`diehard-toggle-pill ${
                nightDraft.dieHardInquire ? "selected" : ""
              }`}
              onClick={toggleDieHardNightInquire}
            >
              <span>{t.dieHardToggleLabel}</span>
              <strong>{nightDraft.dieHardInquire ? "✓" : "+"}</strong>
            </button>

            {nightDraft.dieHardInquire && (
              <div className="diehard-roles-callout">
                <p>{t.dieHardAnnouncement}</p>
                {shuffledEliminatedRoleKeys.length === 0 ? (
                  <em>{t.dieHardNoneOut}</em>
                ) : (
                  <div className="ready-role-chips">
                    {shuffledEliminatedRoleKeys.map((rKey, idx) => (
                      <span
                        key={`${rKey}-${idx}`}
                        className={`lineup-chip chip-${ROLE_DEFINITIONS[rKey].team}`}
                      >
                        <RoleIcon roleKey={rKey} size={14} />
                        <span>{getRolePrimaryTitle(rKey, lang)}</span>
                      </span>
                    ))}
                  </div>
                )}
              </div>
            )}
          </section>
        )}

        {/* Dawn Resolution Card */}
        <section className="dawn-summary-card">
          <h4>{t.dawnPreviewTitle}</h4>

          {activeNightPreview.notes.length > 0 && (
            <ul className="dawn-notes">
              {activeNightPreview.notes.map((note, idx) => (
                <li key={idx}>{note}</li>
              ))}
            </ul>
          )}

          <p className="dawn-headline">
            {effectiveCasualtyIds.length === 0
              ? t.dawnNoCasualties
              : `${t.dawnCasualtiesLabel} ${effectiveCasualtyIds
                  .map((id) => {
                    const p = players.find((item) => item.id === id);
                    return p
                      ? `#${formatNum(p.id, lang)} ${getPlayerDisplayName(
                          p,
                          lang
                        )}`
                      : "";
                  })
                  .join(lang === "fa" ? "، " : ", ")}`}
          </p>

          <span className="dawn-subhint">{t.dawnCasualtiesHint}</span>
          <div className="target-chips-wrap">
            {alivePlayers.map((p) => {
              const markedOut = effectiveCasualtyIds.includes(p.id);
              return (
                <button
                  key={p.id}
                  type="button"
                  className={`override-pill ${markedOut ? "marked-out" : ""}`}
                  onClick={() => toggleCasualtyOverride(p.id)}
                >
                  #{formatNum(p.id, lang)} {getPlayerDisplayName(p, lang)}
                  {markedOut ? " ✕" : ""}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            className="primary-cta-btn dawn-cta"
            onClick={applyNightAndAdvanceDay}
          >
            {t.applyDawnBtn(round + 1)}
          </button>
        </section>
      </div>
    );
  };

  const renderGodLog = () => (
    <div className="god-view-stack">
      {gameLog.length === 0 ? (
        <div className="empty-state-card">{t.emptyLog}</div>
      ) : (
        <ul className="timeline-list">
          {gameLog.map((entry) => (
            <li key={entry.id} className="timeline-item">
              {lang === "fa" ? entry.fa : entry.en}
            </li>
          ))}
        </ul>
      )}

      <div className="ready-secondary-grid log-actions">
        <button
          type="button"
          className="secondary-pill-btn"
          onClick={() => setConfirmModal("redeal")}
        >
          {t.redealSame}
        </button>
        <button
          type="button"
          className="secondary-pill-btn"
          onClick={() => setConfirmModal("setup")}
        >
          {t.editSetup}
        </button>
      </div>
    </div>
  );

  const renderGodPanel = () => (
    <div className="mafia-screen god-screen">
      <header className="glass-topbar god-topbar">
        <button
          type="button"
          className={`phase-pill-btn ${isNightPhase ? "night" : "day"}`}
          onClick={() => {
            const nextNight = !isNightPhase;
            setIsNightPhase(nextNight);
            if (nextNight) setGodTab("night");
          }}
        >
          <span>{isNightPhase ? "☾" : "☀"}</span>
          <strong>
            {isNightPhase ? t.nightPhase(round) : t.dayPhase(round)}
          </strong>
        </button>

        <div
          className="live-counts-pill"
          aria-label={`${winState.aliveMafia} ${t.mafiaShort}, ${winState.aliveTown} ${t.townShort}`}
        >
          <span className="lc-item lc-mafia">
            <i className="sh-dot dot-mafia" aria-hidden="true" />
            {formatNum(winState.aliveMafia, lang)}
          </span>
          <span className="lc-sep" aria-hidden="true">
            /
          </span>
          <span className="lc-item lc-town">
            <i className="sh-dot dot-town" aria-hidden="true" />
            {formatNum(winState.aliveTown, lang)}
          </span>
        </div>

        <div className="topbar-trailing">
          {renderLangSwitch()}
          <button
            type="button"
            className="lock-pill-btn"
            onClick={() => setGameState("ready")}
          >
            🔒 {t.lockPanel}
          </button>
        </div>
      </header>

      <div className="screen-scroll-content god-scroll">
        {renderWinOrChaosBanner()}
        {godTab === "roster" && renderGodRoster()}
        {godTab === "night" && renderGodNight()}
        {godTab === "log" && renderGodLog()}
      </div>

      <nav className="glass-tabbar" aria-label="Moderator navigation">
        {[
          ["roster", t.tabRoster, null],
          ["night", t.tabNight, null],
          [
            "log",
            t.tabLog,
            gameLog.length > 0 ? formatNum(gameLog.length, lang) : null,
          ],
        ].map(([key, label, badge]) => (
          <button
            key={key}
            type="button"
            className={`tabbar-item ${godTab === key ? "active" : ""}`}
            onClick={() => {
              setGodTab(key);
              if (key === "night") setIsNightPhase(true);
            }}
          >
            <span className="tabbar-icon-wrap">
              <TabIcon kind={key} size={21} />
              {badge && <em className="tabbar-badge">{badge}</em>}
            </span>
            <span className="tabbar-label">{label}</span>
          </button>
        ))}
      </nav>
    </div>
  );

  return (
    <main
      className={`mafia-wrapper ${isRtl ? "rtl-mode" : "ltr-mode"}`}
      dir={isRtl ? "rtl" : "ltr"}
      lang={lang}
      data-site-motion-ignore="true"
    >
      <Helmet>
        <title>{lang === "fa" ? "مافیا" : "Mafia"}</title>
        <meta name="robots" content="noindex" />
      </Helmet>

      <div className="mafia-device-shell">
        {gameState === "setup" && renderSetup()}
        {gameState === "dealing" && renderDealing()}
        {gameState === "ready" && renderReady()}
        {gameState === "god" && renderGodPanel()}

        {renderRoleInfoSheet()}
        {renderLineupGuideSheet()}
        {renderNamesSheet()}
        {renderRenamePlayerSheet()}
        {renderConfirmModal()}
      </div>
    </main>
  );
};

export default Mafia;
