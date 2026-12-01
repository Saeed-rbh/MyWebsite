// Core role definitions, concise bilingual labels (EN + FA), optimal role
// combinations for 5 to 16+ players, night resolution, and localStorage helpers.

export const STORAGE_KEY = "mafia_standalone_v3";

export const ROLE_ORDER = [
  "godfather",
  "drLecter",
  "silencer",
  "simpleMafia",
  "doctor",
  "detective",
  "sniper",
  "dieHard",
  "mayor",
  "civilian",
];

export const ROLE_DEFINITIONS = {
  godfather: {
    key: "godfather",
    team: "mafia",
    unique: true,
    appearsCitizen: true,
    en: "Godfather",
    fa: "پدرخوانده",
    descEn: "Leads Mafia. Appears as Citizen to Detective.",
    descFa: "رئیس مافیا. استعلام او برای کارآگاه شهروند است.",
  },
  drLecter: {
    key: "drLecter",
    team: "mafia",
    unique: true,
    canSelfSaveOnce: true,
    en: "Dr. Lecter",
    fa: "دکتر لکتر",
    descEn: "Saves one Mafia from night shots (self once).",
    descFa: "هر شب یک مافیا را از شلیک شب نجات می‌دهد (خودش یک‌بار).",
  },
  silencer: {
    key: "silencer",
    team: "mafia",
    unique: true,
    en: "Natasha",
    fa: "ناتاشا",
    descEn: "Silences one player for the next day.",
    descFa: "هر شب یک نفر را برای روز بعد ساکت می‌کند.",
  },
  simpleMafia: {
    key: "simpleMafia",
    team: "mafia",
    unique: false,
    en: "Simple Mafia",
    fa: "مافیای ساده",
    descEn: "Wakes and coordinates with the Mafia team.",
    descFa: "شب‌ها همراه تیم مافیا بیدار می‌شود.",
  },
  doctor: {
    key: "doctor",
    team: "town",
    unique: true,
    canSelfSaveOnce: true,
    en: "Doctor",
    fa: "دکتر شهر",
    descEn: "Saves one player each night (self once).",
    descFa: "هر شب یک نفر را نجات می‌دهد (خودش یک‌بار).",
  },
  detective: {
    key: "detective",
    team: "town",
    unique: true,
    en: "Detective",
    fa: "کارآگاه",
    descEn: "Checks one player's alignment each night.",
    descFa: "هر شب استعلام هویت یک بازیکن را می‌گیرد.",
  },
  sniper: {
    key: "sniper",
    team: "town",
    unique: true,
    defaultBullets: 2,
    en: "Sniper",
    fa: "حرفه‌ای",
    descEn: "2 night shots. Shooting a Citizen eliminates Sniper.",
    descFa: "۲ تیر شب دارد؛ شلیک به شهروند باعث خروج خودش می‌شود.",
  },
  dieHard: {
    key: "dieHard",
    team: "town",
    unique: true,
    defaultArmor: 1,
    maxInquiries: 2,
    en: "Die-Hard",
    fa: "جان‌سخت",
    descEn: "1 night armor + 2 eliminated-role inquiries.",
    descFa: "دارای زره شب و ۲ بار استعلام نقش‌های خارج‌شده.",
  },
  mayor: {
    key: "mayor",
    team: "town",
    unique: true,
    defaultVetoes: 1,
    en: "Mayor",
    fa: "شهردار",
    descEn: "Can cancel one daytime vote per game.",
    descFa: "یک‌بار در بازی می‌تواند رأی‌گیری روز را ملغی کند.",
  },
  civilian: {
    key: "civilian",
    team: "town",
    unique: false,
    en: "Citizen",
    fa: "شهروند ساده",
    descEn: "Finds the Mafia through daytime deduction and voting.",
    descFa: "در روز با استدلال و رأی‌گیری مافیا را پیدا می‌کند.",
  },
};

export const RECOMMENDED_LINEUPS = {
  5: {
    config: {
      godfather: 0,
      drLecter: 0,
      silencer: 0,
      simpleMafia: 1,
      doctor: 1,
      detective: 1,
      sniper: 0,
      dieHard: 0,
      mayor: 0,
      civilian: 2,
    },
  },
  6: {
    config: {
      godfather: 1,
      drLecter: 0,
      silencer: 0,
      simpleMafia: 1,
      doctor: 1,
      detective: 1,
      sniper: 0,
      dieHard: 0,
      mayor: 0,
      civilian: 2,
    },
  },
  7: {
    config: {
      godfather: 1,
      drLecter: 0,
      silencer: 0,
      simpleMafia: 1,
      doctor: 1,
      detective: 1,
      sniper: 0,
      dieHard: 0,
      mayor: 0,
      civilian: 3,
    },
  },
  8: {
    config: {
      godfather: 1,
      drLecter: 1,
      silencer: 0,
      simpleMafia: 0,
      doctor: 1,
      detective: 1,
      sniper: 1,
      dieHard: 0,
      mayor: 0,
      civilian: 3,
    },
  },
  9: {
    config: {
      godfather: 1,
      drLecter: 1,
      silencer: 0,
      simpleMafia: 1,
      doctor: 1,
      detective: 1,
      sniper: 1,
      dieHard: 0,
      mayor: 0,
      civilian: 3,
    },
  },
  10: {
    config: {
      godfather: 1,
      drLecter: 1,
      silencer: 0,
      simpleMafia: 1,
      doctor: 1,
      detective: 1,
      sniper: 1,
      dieHard: 1,
      mayor: 0,
      civilian: 3,
    },
  },
  11: {
    config: {
      godfather: 1,
      drLecter: 1,
      silencer: 1,
      simpleMafia: 0,
      doctor: 1,
      detective: 1,
      sniper: 1,
      dieHard: 1,
      mayor: 1,
      civilian: 3,
    },
  },
  12: {
    config: {
      godfather: 1,
      drLecter: 1,
      silencer: 1,
      simpleMafia: 1,
      doctor: 1,
      detective: 1,
      sniper: 1,
      dieHard: 1,
      mayor: 1,
      civilian: 3,
    },
  },
  13: {
    config: {
      godfather: 1,
      drLecter: 1,
      silencer: 1,
      simpleMafia: 1,
      doctor: 1,
      detective: 1,
      sniper: 1,
      dieHard: 1,
      mayor: 1,
      civilian: 4,
    },
  },
  14: {
    config: {
      godfather: 1,
      drLecter: 1,
      silencer: 1,
      simpleMafia: 1,
      doctor: 1,
      detective: 1,
      sniper: 1,
      dieHard: 1,
      mayor: 1,
      civilian: 5,
    },
  },
  15: {
    config: {
      godfather: 1,
      drLecter: 1,
      silencer: 1,
      simpleMafia: 2,
      doctor: 1,
      detective: 1,
      sniper: 1,
      dieHard: 1,
      mayor: 1,
      civilian: 5,
    },
  },
};

export const PLAYER_COUNT_PILLS = [5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15];

export function getRecommendedLineupForCount(count) {
  const clamped = Math.max(5, Math.round(Number(count) || 8));
  if (RECOMMENDED_LINEUPS[clamped]) {
    return {
      players: clamped,
      config: { ...RECOMMENDED_LINEUPS[clamped].config },
    };
  }
  const totalMafia = Math.max(5, Math.floor(clamped * 0.31));
  const simpleMafia = Math.max(2, totalMafia - 3);
  const totalTown = clamped - (3 + simpleMafia);
  const civilian = Math.max(5, totalTown - 5);
  return {
    players: clamped,
    config: {
      godfather: 1,
      drLecter: 1,
      silencer: 1,
      simpleMafia,
      doctor: 1,
      detective: 1,
      sniper: 1,
      dieHard: 1,
      mayor: 1,
      civilian,
    },
  };
}

export function isMatchingRecommended(rolesConfig) {
  const { total } = getTeamCounts(rolesConfig);
  if (total < 5) return false;
  const rec = getRecommendedLineupForCount(total).config;
  return ROLE_ORDER.every((k) => (rolesConfig[k] || 0) === (rec[k] || 0));
}

export const DEFAULT_ROLES_CONFIG = { ...RECOMMENDED_LINEUPS[8].config };

export const UI_TEXT = {
  en: {
    appTitle: "Mafia",
    playersLabel: "Players",
    resetToBestBtn: "Auto-Balance",
    guideBtn: "Guide",
    guideSheetTitle: "Lineups (5–15)",
    loadLineupBtn: "Use",
    activeLineupBtn: "Active",
    playerNamesBtn: "Names",
    namesModalTitle: "Player Names",
    clearNames: "Clear",
    doneBtn: "Done",
    playerPlaceholder: (num) => `Player ${num}`,
    mafiaSection: "Mafia",
    townSection: "Town",
    mafiaShort: "Mafia",
    townShort: "Town",
    balanceNeedMafia: "Add 1+ Mafia",
    balanceNeedTownMajority: "Town must exceed Mafia",
    balanceMinPlayers: "Min 4 players",
    balanceReady: (m, t) => `${m} Mafia · ${t} Town`,
    dealCta: (n) => `Deal ${n} Cards`,
    seatLabel: (n) => `#${n}`,
    dealingStep: (idx, total) => `${idx} / ${total}`,
    exitBtn: "Exit",
    confirmAbortTitle: "End Game?",
    confirmYes: "End",
    confirmCancel: "Cancel",
    passDeviceTo: "Pass to",
    revealButton: "Reveal Role",
    teamMafiaBadge: "Mafia",
    teamTownBadge: "Town",
    hideAndPassTo: (nextName) => `Next · ${nextName}`,
    hideAndFinish: "Finish Dealing",
    gameReadyTitle: "Game Ready",
    playersStat: "Players",
    lineupSummary: "Roles",
    holdToUnlock: "Hold for Moderator",
    holdingUnlock: "Hold…",
    redealSame: "Redeal",
    editSetup: "Setup",
    confirmRedealTitle: "Redeal Roles?",
    confirmRedealYes: "Redeal",
    dayPhase: (r) => `Day ${r}`,
    nightPhase: (r) => `Night ${r}`,
    lockPanel: "Lock",
    tabRoster: "Roster",
    tabNight: "Night",
    tabLog: "Log",
    filterAll: "All",
    filterAlive: "Alive",
    filterMafia: "Mafia",
    filterTown: "Town",
    outBadge: "Out",
    markOutVote: "Out",
    revivePlayer: "Restore",
    armorIntact: "Armor",
    armorBroken: "No Armor",
    selfSaveReady: "Self-Save",
    selfSaveUsed: "Self-Saved",
    vetoReady: "Veto",
    vetoUsed: "Vetoed",
    silencedToday: "🔇 Silenced",
    bulletsLeft: (n) => `${n} 🎯`,
    inquiriesLeft: (used, max) => `Inq ${used}/${max}`,
    renameSeatTitle: "Player",
    saveBtn: "Save",
    townWinsTitle: "Town Wins",
    mafiaWinsTitle: "Mafia Wins",
    chaosBanner: "Final 3 · Chaos",
    stepMafiaShot: "Mafia Shot",
    stepLecterSave: "Lecter Save",
    stepSilencer: "Natasha Silence",
    stepDoctorSave: "Doctor Save",
    stepDetective: "Detective",
    stepSniper: "Sniper",
    stepDieHard: "Die-Hard",
    detectivePositive: "👍 Mafia",
    detectiveNegative: "👎 Citizen",
    detectiveGodfatherNote: "Godfather",
    dieHardToggleLabel: "Eliminated Roles Inquiry",
    dieHardNoneOut: "None out yet",
    dawnPreviewTitle: "Dawn",
    dawnNoCasualties: "No casualties",
    dawnCasualtiesLabel: "Out:",
    dawnSavedNote: (name, by) => `${name} saved (${by})`,
    dawnArmorNote: (name) => `${name} armor hit`,
    dawnSilencedNote: (name) => `🔇 ${name}`,
    dawnSniperBackfire: (sniperName) => `${sniperName} misfired`,
    applyDawnBtn: (nextDay) => `Start Day ${nextDay}`,
    emptyLog: "No events yet",
    logDayOut: (day, name, role) => `Day ${day}: ${name} (${role}) out`,
    logMayorVeto: (day, name) => `Day ${day}: Mayor veto (${name})`,
    logRestored: (name) => `${name} restored`,
    logNightSummary: (night, casualtiesText, notesText) =>
      `Night ${night}: ${casualtiesText}${notesText ? ` · ${notesText}` : ""}`,
    logNobodyDied: "No casualties",
    logEliminated: (names) => `Out: ${names}`,
  },
  fa: {
    appTitle: "مافیا",
    playersLabel: "بازیکنان",
    resetToBestBtn: "استاندارد",
    guideBtn: "راهنما",
    guideSheetTitle: "ترکیب‌ها (۵ تا ۱۵)",
    loadLineupBtn: "انتخاب",
    activeLineupBtn: "فعال",
    playerNamesBtn: "نام‌ها",
    namesModalTitle: "نام بازیکنان",
    clearNames: "پاک کردن",
    doneBtn: "تأیید",
    playerPlaceholder: (num) => `بازیکن ${toFaDigits(num)}`,
    mafiaSection: "مافیا",
    townSection: "شهروند",
    mafiaShort: "مافیا",
    townShort: "شهروند",
    balanceNeedMafia: "حداقل ۱ مافیا",
    balanceNeedTownMajority: "شهروند بیشتر از مافیا باشد",
    balanceMinPlayers: "حداقل ۴ نفر",
    balanceReady: (m, t) => `${toFaDigits(m)} مافیا · ${toFaDigits(t)} شهروند`,
    dealCta: (n) => `توزیع ${toFaDigits(n)} کارت`,
    seatLabel: (n) => `#${toFaDigits(n)}`,
    dealingStep: (idx, total) => `${toFaDigits(idx)} / ${toFaDigits(total)}`,
    exitBtn: "خروج",
    confirmAbortTitle: "پایان بازی؟",
    confirmYes: "پایان",
    confirmCancel: "انصراف",
    passDeviceTo: "بدهید به",
    revealButton: "نمایش نقش",
    teamMafiaBadge: "مافیا",
    teamTownBadge: "شهروند",
    hideAndPassTo: (nextName) => `نفر بعد · ${nextName}`,
    hideAndFinish: "پایان توزیع",
    gameReadyTitle: "آماده شروع",
    playersStat: "بازیکنان",
    lineupSummary: "نقش‌ها",
    holdToUnlock: "نگه دارید: گرداننده",
    holdingUnlock: "نگه دارید…",
    redealSame: "توزیع مجدد",
    editSetup: "ترکیب",
    confirmRedealTitle: "توزیع مجدد؟",
    confirmRedealYes: "توزیع مجدد",
    dayPhase: (r) => `روز ${toFaDigits(r)}`,
    nightPhase: (r) => `شب ${toFaDigits(r)}`,
    lockPanel: "قفل",
    tabRoster: "بازیکنان",
    tabNight: "شب",
    tabLog: "گزارش",
    filterAll: "همه",
    filterAlive: "زنده",
    filterMafia: "مافیا",
    filterTown: "شهروند",
    outBadge: "خارج",
    markOutVote: "حذف",
    revivePlayer: "بازگشت",
    armorIntact: "زره",
    armorBroken: "بی‌زره",
    selfSaveReady: "نجات خود",
    selfSaveUsed: "نجات زده",
    vetoReady: "وتو",
    vetoUsed: "وتو زده",
    silencedToday: "🔇 ساکت",
    bulletsLeft: (n) => `${toFaDigits(n)} 🎯`,
    inquiriesLeft: (used, max) => `استعلام ${toFaDigits(used)}/${toFaDigits(max)}`,
    renameSeatTitle: "بازیکن",
    saveBtn: "ذخیره",
    townWinsTitle: "برد شهروند",
    mafiaWinsTitle: "برد مافیا",
    chaosBanner: "فینال ۳ نفره (کی‌آس)",
    stepMafiaShot: "شلیک مافیا",
    stepLecterSave: "نجات لکتر",
    stepSilencer: "سکوت ناتاشا",
    stepDoctorSave: "نجات دکتر",
    stepDetective: "کارآگاه",
    stepSniper: "حرفه‌ای",
    stepDieHard: "جان‌سخت",
    detectivePositive: "👍 مافیا",
    detectiveNegative: "👎 شهروند",
    detectiveGodfatherNote: "پدرخوانده",
    dieHardToggleLabel: "استعلام نقش‌های خارج‌شده",
    dieHardNoneOut: "بدون خروجی",
    dawnPreviewTitle: "نتیجه شب",
    dawnNoCasualties: "بدون کشته",
    dawnCasualtiesLabel: "خروجی:",
    dawnSavedNote: (name, by) => `نجات ${name} (${by})`,
    dawnArmorNote: (name) => `زره ${name}`,
    dawnSilencedNote: (name) => `🔇 ${name}`,
    dawnSniperBackfire: (sniperName) => `خطای ${sniperName}`,
    applyDawnBtn: (nextDay) => `شروع روز ${toFaDigits(nextDay)}`,
    emptyLog: "گزارشی ثبت نشده",
    logDayOut: (day, name, role) => `روز ${toFaDigits(day)}: حذف ${name} (${role})`,
    logMayorVeto: (day, name) => `روز ${toFaDigits(day)}: وتو شهردار (${name})`,
    logRestored: (name) => `بازگشت ${name}`,
    logNightSummary: (night, casualtiesText, notesText) =>
      `شب ${toFaDigits(night)}: ${casualtiesText}${notesText ? ` · ${notesText}` : ""}`,
    logNobodyDied: "بدون کشته",
    logEliminated: (names) => `خروجی: ${names}`,
  },
};

const FA_DIGITS = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];

export function toFaDigits(value) {
  return String(value).replace(/\d/g, (d) => FA_DIGITS[Number(d)]);
}

export function formatNum(value, lang) {
  return lang === "fa" ? toFaDigits(value) : String(value);
}

export function getPlayerDisplayName(player, lang) {
  const trimmed = (player?.name || "").trim();
  if (trimmed) return trimmed;
  return lang === "fa"
    ? `بازیکن ${toFaDigits(player?.id ?? 1)}`
    : `Player ${player?.id ?? 1}`;
}

export function getRolePrimaryTitle(roleKey, lang) {
  const def = ROLE_DEFINITIONS[roleKey];
  if (!def) return roleKey;
  return lang === "fa" ? def.fa : def.en;
}

export function getRoleSecondaryTitle(roleKey, lang) {
  const def = ROLE_DEFINITIONS[roleKey];
  if (!def) return "";
  // Show Persian subtitle in English mode; keep Persian mode clean without duplicate English
  return lang === "fa" ? "" : def.fa;
}

export function getRoleDescription(roleKey, lang) {
  const def = ROLE_DEFINITIONS[roleKey];
  if (!def) return "";
  return lang === "fa" ? def.descFa : def.descEn;
}

export function summarizeConfigRoles(config, lang) {
  const parts = [];
  ROLE_ORDER.forEach((key) => {
    const cnt = Number(config[key] || 0);
    if (cnt <= 0) return;
    const title = getRolePrimaryTitle(key, lang);
    parts.push(cnt > 1 ? `${title} ×${formatNum(cnt, lang)}` : title);
  });
  return parts.join(lang === "fa" ? " · " : " · ");
}

export function secureShuffle(items) {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    let rand;
    if (typeof crypto !== "undefined" && crypto.getRandomValues) {
      const buf = new Uint32Array(1);
      crypto.getRandomValues(buf);
      rand = buf[0] / (0xffffffff + 1);
    } else {
      rand = Math.random();
    }
    const j = Math.floor(rand * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function getTeamCounts(rolesConfig) {
  let mafia = 0;
  let town = 0;
  ROLE_ORDER.forEach((key) => {
    const count = Number(rolesConfig[key] || 0);
    if (ROLE_DEFINITIONS[key]?.team === "mafia") mafia += count;
    else if (ROLE_DEFINITIONS[key]?.team === "town") town += count;
  });
  return { mafia, town, total: mafia + town };
}

export function validateSetup(rolesConfig, lang) {
  const t = UI_TEXT[lang];
  const { mafia, town, total } = getTeamCounts(rolesConfig);
  if (total < 4) {
    return { valid: false, reason: t.balanceMinPlayers, tone: "warn" };
  }
  if (mafia < 1) {
    return { valid: false, reason: t.balanceNeedMafia, tone: "warn" };
  }
  if (mafia >= town) {
    return { valid: false, reason: t.balanceNeedTownMajority, tone: "warn" };
  }
  const ratio = mafia / total;
  const isClassicRatio = ratio >= 0.19 && ratio <= 0.36;
  return {
    valid: true,
    reason: t.balanceReady(mafia, town),
    tone: isClassicRatio ? "good" : "neutral",
  };
}

export function buildInitialPlayers(rolesConfig, playerNames = []) {
  const pool = [];
  ROLE_ORDER.forEach((key) => {
    const count = Number(rolesConfig[key] || 0);
    for (let i = 0; i < count; i++) {
      pool.push(ROLE_DEFINITIONS[key]);
    }
  });

  const shuffled = secureShuffle(pool);

  return shuffled.map((def, idx) => ({
    id: idx + 1,
    name: (playerNames[idx] || "").trim(),
    roleKey: def.key,
    team: def.team,
    isOut: false,
    outReason: null,
    armor: def.defaultArmor || 0,
    bullets: def.defaultBullets || 0,
    vetoesLeft: def.defaultVetoes || 0,
    selfSaveUsed: false,
    inquiriesUsed: 0,
    silencedToday: false,
  }));
}

export function evaluateWinState(players) {
  if (!players || players.length === 0) {
    return {
      winner: null,
      reason: null,
      chaosDay: false,
      aliveMafia: 0,
      aliveTown: 0,
    };
  }
  const aliveMafia = players.filter(
    (p) => !p.isOut && p.team === "mafia"
  ).length;
  const aliveTown = players.filter((p) => !p.isOut && p.team === "town").length;

  if (aliveMafia === 0) {
    return {
      winner: "town",
      reason: "all_mafia_out",
      chaosDay: false,
      aliveMafia,
      aliveTown,
    };
  }
  if (aliveMafia >= aliveTown) {
    return {
      winner: "mafia",
      reason: aliveMafia === 1 && aliveTown === 1 ? "handshake" : "parity",
      chaosDay: false,
      aliveMafia,
      aliveTown,
    };
  }
  return {
    winner: null,
    reason: null,
    chaosDay: aliveMafia === 1 && aliveTown === 2,
    aliveMafia,
    aliveTown,
  };
}

export function createEmptyNightDraft() {
  return {
    mafiaTargetId: null,
    lecterSaveId: null,
    silencerTargetId: null,
    doctorSaveId: null,
    detectiveTargetId: null,
    sniperTargetId: null,
    dieHardInquire: false,
  };
}

export function computeNightPreview(players, draft, lang) {
  const t = UI_TEXT[lang];
  const byId = new Map(players.map((p) => [p.id, p]));

  const mafiaTarget = draft.mafiaTargetId
    ? byId.get(Number(draft.mafiaTargetId))
    : null;
  const lecterSave = draft.lecterSaveId
    ? byId.get(Number(draft.lecterSaveId))
    : null;
  const silencerTarget = draft.silencerTargetId
    ? byId.get(Number(draft.silencerTargetId))
    : null;
  const doctorSave = draft.doctorSaveId
    ? byId.get(Number(draft.doctorSaveId))
    : null;
  const detectiveTarget = draft.detectiveTargetId
    ? byId.get(Number(draft.detectiveTargetId))
    : null;
  const sniperTarget = draft.sniperTargetId
    ? byId.get(Number(draft.sniperTargetId))
    : null;

  const sniperPlayer =
    players.find((p) => !p.isOut && p.roleKey === "sniper") || null;
  const doctorPlayer =
    players.find((p) => !p.isOut && p.roleKey === "doctor") || null;
  const lecterPlayer =
    players.find((p) => !p.isOut && p.roleKey === "drLecter") || null;
  const silencerPlayer =
    players.find((p) => !p.isOut && p.roleKey === "silencer") || null;
  const dieHardPlayer =
    players.find((p) => !p.isOut && p.roleKey === "dieHard") || null;

  const suggestedCasualtyIds = new Set();
  const notes = [];
  let armorBrokenPlayerId = null;

  if (mafiaTarget && !mafiaTarget.isOut) {
    const targetName = getPlayerDisplayName(mafiaTarget, lang);
    if (doctorSave && doctorSave.id === mafiaTarget.id) {
      notes.push(
        t.dawnSavedNote(targetName, getRolePrimaryTitle("doctor", lang))
      );
    } else if (
      mafiaTarget.team === "mafia" &&
      lecterSave &&
      lecterSave.id === mafiaTarget.id
    ) {
      notes.push(
        t.dawnSavedNote(targetName, getRolePrimaryTitle("drLecter", lang))
      );
    } else if (mafiaTarget.roleKey === "dieHard" && mafiaTarget.armor > 0) {
      armorBrokenPlayerId = mafiaTarget.id;
      notes.push(t.dawnArmorNote(targetName));
    } else {
      suggestedCasualtyIds.add(mafiaTarget.id);
    }
  }

  if (
    sniperPlayer &&
    sniperTarget &&
    !sniperTarget.isOut &&
    sniperPlayer.bullets > 0
  ) {
    const sniperName = getPlayerDisplayName(sniperPlayer, lang);
    const targetName = getPlayerDisplayName(sniperTarget, lang);
    if (sniperTarget.team === "town") {
      suggestedCasualtyIds.add(sniperPlayer.id);
      notes.push(t.dawnSniperBackfire(sniperName));
    } else {
      if (lecterSave && lecterSave.id === sniperTarget.id) {
        notes.push(
          t.dawnSavedNote(targetName, getRolePrimaryTitle("drLecter", lang))
        );
      } else if (doctorSave && doctorSave.id === sniperTarget.id) {
        notes.push(
          t.dawnSavedNote(targetName, getRolePrimaryTitle("doctor", lang))
        );
      } else {
        suggestedCasualtyIds.add(sniperTarget.id);
      }
    }
  }

  if (silencerPlayer && silencerTarget && !silencerTarget.isOut) {
    notes.push(t.dawnSilencedNote(getPlayerDisplayName(silencerTarget, lang)));
  }

  let detectiveResult = null;
  if (detectiveTarget) {
    const isGodfather = detectiveTarget.roleKey === "godfather";
    const isPositive = detectiveTarget.team === "mafia" && !isGodfather;
    detectiveResult = {
      target: detectiveTarget,
      isPositive,
      isGodfather,
    };
  }

  return {
    suggestedCasualtyIds: Array.from(suggestedCasualtyIds),
    armorBrokenPlayerId,
    silencedPlayerId:
      silencerPlayer && silencerTarget && !silencerTarget.isOut
        ? silencerTarget.id
        : null,
    notes,
    detectiveResult,
    doctorSelfSaving: Boolean(
      doctorPlayer && doctorSave && doctorPlayer.id === doctorSave.id
    ),
    lecterSelfSaving: Boolean(
      lecterPlayer && lecterSave && lecterPlayer.id === lecterSave.id
    ),
    sniperFired: Boolean(
      sniperPlayer && sniperTarget && sniperPlayer.bullets > 0
    ),
    dieHardPlayer,
  };
}

export function loadSavedState() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return null;
    return parsed;
  } catch {
    return null;
  }
}

export function saveState(state) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota or private mode errors
  }
}
