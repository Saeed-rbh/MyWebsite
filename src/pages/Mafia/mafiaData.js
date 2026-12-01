// Core role definitions, bilingual translations (EN + FA), balanced presets,
// smart player-count scaling, night-action resolution, and localStorage helpers.

export const STORAGE_KEY = "mafia_standalone_v2";

export const ROLE_ORDER = [
  "godfather",
  "drLecter",
  "simpleMafia",
  "doctor",
  "detective",
  "sniper",
  "dieHard",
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
    shortEn: "Reads as Citizen",
    shortFa: "استعلام منفی",
    descEn:
      "Leads the Mafia night shot and appears as a Citizen when investigated by the Detective.",
    descFa:
      "شلیک شب مافیا را هدایت می‌کند و استعلام او برای کارآگاه منفی (شهروند) اعلام می‌شود.",
  },
  drLecter: {
    key: "drLecter",
    team: "mafia",
    unique: true,
    canSelfSaveOnce: true,
    en: "Dr. Lecter",
    fa: "دکتر لکتر",
    shortEn: "Mafia Doctor",
    shortFa: "پزشک مافیا",
    descEn:
      "Protects one Mafia member each night from a Sniper shot. Can save himself only once per game.",
    descFa:
      "هر شب یک عضو مافیا را از شلیک اسنایپر نجات می‌دهد و فقط یک‌بار می‌تواند خودش را نجات دهد.",
  },
  simpleMafia: {
    key: "simpleMafia",
    team: "mafia",
    unique: false,
    en: "Simple Mafia",
    fa: "مافیای ساده",
    shortEn: "Wakes with Mafia",
    shortFa: "عضو تیم مافیا",
    descEn:
      "Wakes up with the Mafia team at night and coordinates during daytime debates.",
    descFa:
      "شب‌ها همراه تیم مافیا بیدار می‌شود و در طول روز با تیم مافیا هم‌فکری می‌کند.",
  },
  doctor: {
    key: "doctor",
    team: "town",
    unique: true,
    canSelfSaveOnce: true,
    en: "Doctor",
    fa: "دکتر شهر",
    shortEn: "Nightly protection",
    shortFa: "نجات شبانه",
    descEn:
      "Saves one player each night from the Mafia shot. Can save himself only once per game.",
    descFa:
      "هر شب یک بازیکن را از شلیک مافیا نجات می‌دهد و در کل بازی فقط یک‌بار اجازه نجات خودش را دارد.",
  },
  detective: {
    key: "detective",
    team: "town",
    unique: true,
    en: "Detective",
    fa: "کارآگاه",
    shortEn: "Nightly inquiry",
    shortFa: "استعلام هویت",
    descEn:
      "Asks the Moderator about one player's alignment each night. All Mafia read positive except the Godfather.",
    descFa:
      "هر شب استعلام هویت یک بازیکن را می‌گیرد. استعلام تمام مافیاها به‌جز پدرخوانده مثبت است.",
  },
  sniper: {
    key: "sniper",
    team: "town",
    unique: true,
    defaultBullets: 2,
    en: "Sniper",
    fa: "اسنایپر",
    shortEn: "2 night shots",
    shortFa: "تک‌تیرانداز (۲ تیر)",
    descEn:
      "Has 2 bullets to shoot suspects at night. Shooting Mafia eliminates them; shooting a Citizen eliminates the Sniper.",
    descFa:
      "دارای ۲ تیر در شب است. با شلیک به مافیا او را حذف می‌کند، اما شلیک به شهروند باعث خروج خودش می‌شود.",
  },
  dieHard: {
    key: "dieHard",
    team: "town",
    unique: true,
    defaultArmor: 1,
    maxInquiries: 2,
    en: "Die-Hard",
    fa: "جان‌سخت",
    shortEn: "Armor + 2 inquiries",
    shortFa: "زره + ۲ استعلام",
    descEn:
      "Survives the first night attack with armor and can request an unattributed list of eliminated roles twice.",
    descFa:
      "با زره از اولین شلیک شب زنده می‌ماند و تا ۲ بار استعلام نقش‌های خارج‌شده از بازی را می‌گیرد.",
  },
  civilian: {
    key: "civilian",
    team: "town",
    unique: false,
    en: "Simple Citizen",
    fa: "شهروند ساده",
    shortEn: "Daytime deduction",
    shortFa: "استدلال و رأی",
    descEn:
      "Has no night action. Relies on sharp observation, discussion, and daytime voting to find the Mafia.",
    descFa:
      "قابلیت شب ندارد و در روز با دقت در صحبت‌ها، استدلال و رأی‌گیری مافیا را پیدا می‌کند.",
  },
};

export const PRESETS = [
  {
    players: 6,
    config: {
      godfather: 1,
      drLecter: 0,
      simpleMafia: 1,
      doctor: 1,
      detective: 1,
      sniper: 0,
      dieHard: 0,
      civilian: 2,
    },
  },
  {
    players: 8,
    config: {
      godfather: 1,
      drLecter: 1,
      simpleMafia: 0,
      doctor: 1,
      detective: 1,
      sniper: 1,
      dieHard: 0,
      civilian: 3,
    },
  },
  {
    players: 10,
    config: {
      godfather: 1,
      drLecter: 1,
      simpleMafia: 1,
      doctor: 1,
      detective: 1,
      sniper: 1,
      dieHard: 1,
      civilian: 3,
    },
  },
  {
    players: 12,
    config: {
      godfather: 1,
      drLecter: 1,
      simpleMafia: 2,
      doctor: 1,
      detective: 1,
      sniper: 1,
      dieHard: 1,
      civilian: 4,
    },
  },
];

export const DEFAULT_ROLES_CONFIG = { ...PRESETS[1].config };

export const UI_TEXT = {
  en: {
    appTitle: "Mafia",
    setupSubtitle: "Tap special roles to include them",
    playersLabel: "Players",
    presetsLabel: "Presets",
    presetBadge: (n) => `${n}P`,
    playerNamesBtn: "Names",
    namesModalTitle: "Player Names",
    namesModalHint: "Optional — saved for your next round. Leave blank for seat numbers.",
    clearNames: "Clear All",
    doneBtn: "Done",
    closeBtn: "Close",
    playerPlaceholder: (num) => `Player ${num}`,
    mafiaSection: "Mafia Team",
    townSection: "Town Team",
    specialRolesHint: "Tap to toggle",
    extraRolesLabel: "Additional Members",
    mafiaShort: "Mafia",
    townShort: "Town",
    balanceNeedMafia: "Select at least 1 Mafia role",
    balanceNeedTownMajority: "Town must outnumber Mafia",
    balanceMinPlayers: "Need at least 4 players",
    balanceReady: (m, t) => `${m} Mafia · ${t} Town`,
    dealCta: (n) => `Deal ${n} Cards`,
    seatLabel: (n) => `Seat ${n}`,
    dealingStep: (idx, total) => `${idx} of ${total}`,
    exitBtn: "Exit",
    confirmAbortTitle: "End Current Game?",
    confirmAbortBody: "All dealt roles and round history will be cleared.",
    confirmYes: "End Game",
    confirmCancel: "Cancel",
    passDeviceTo: "Pass phone to",
    tapCardPrompt: "Tap anywhere on the card to view your secret role",
    revealButton: "Tap to Reveal Role",
    secretKeepHidden: "Memorize your role, then hide before passing",
    teamMafiaBadge: "Mafia Team",
    teamTownBadge: "Town Team",
    hideAndPassTo: (nextName) => `Hide & Pass to ${nextName}`,
    hideAndFinish: "Hide & Finish Dealing",
    gameReadyTitle: "Roles Dealt",
    gameReadySubtitle: "All identities are safely hidden",
    playersStat: "Players",
    lineupSummary: "Roles in This Game",
    handoffTitle: "Hand Phone to Moderator",
    handoffNotice: "Press and hold below to enter God's Eyes. A quick tap won't open it.",
    holdToUnlock: "Hold for Moderator Panel",
    holdingUnlock: "Keep Holding…",
    redealSame: "Redeal Roles",
    editSetup: "Edit Setup",
    confirmRedealTitle: "Redeal Same Lineup?",
    confirmRedealBody: "Roles will be reshuffled and dealt again from Seat 1.",
    confirmRedealYes: "Redeal",
    godTitle: "God's Eyes",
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
    aliveLabel: "Alive",
    outBadge: "Out",
    markOutVote: "Vote Out",
    revivePlayer: "Restore",
    armorIntact: "Armor Ready",
    armorBroken: "Armor Spent",
    selfSaveReady: "Self-Save Ready",
    selfSaveUsed: "Self-Save Used",
    bulletsLeft: (n) => `${n} Bullet${n === 1 ? "" : "s"}`,
    inquiriesLeft: (used, max) => `Inquiry ${used}/${max}`,
    renameSeatTitle: "Rename Player",
    saveBtn: "Save",
    townWinsTitle: "Town Wins!",
    townWinsDesc: "Every Mafia member has been eliminated.",
    mafiaWinsTitle: "Mafia Wins!",
    mafiaWinsParity: "Mafia has reached numerical parity with the Town.",
    mafiaWinsHandshake: "Final 2 Handshake — Mafia takes the city.",
    chaosBanner: "Final 3 — Chaos Day (1 Mafia vs 2 Town)",
    goToNight: (r) => `Go to Night ${r}`,
    backToDay: (r) => `Back to Day ${r}`,
    nightHeader: (r) => `Night ${r} Actions`,
    nightSub: "Tap a player under each wake step. Tap again to clear.",
    stepMafiaShot: "Mafia Shot",
    stepLecterSave: "Dr. Lecter Save",
    stepDoctorSave: "Doctor Save",
    stepDetective: "Detective Inquiry",
    stepSniper: "Sniper Shot",
    stepDieHard: "Die-Hard Inquiry",
    skippedBadge: "Skipped",
    selfSaveLimitNote: "Self-save used",
    noBulletsNote: "No bullets left",
    detectivePositive: "Thumbs Up — Mafia",
    detectiveNegative: "Thumbs Down — Citizen",
    detectiveGodfatherNote: "Godfather reads as Citizen",
    dieHardToggleLabel: "Request eliminated roles at Dawn",
    dieHardAnnouncement: "Shuffled roles out of the game:",
    dieHardNoneOut: "No players eliminated yet.",
    dawnPreviewTitle: "Dawn Summary",
    dawnNoCasualties: "Silent night — nobody leaves at Dawn.",
    dawnCasualtiesLabel: "Eliminated at Dawn:",
    dawnCasualtiesHint: "Tap any player chip below to override for house rules:",
    dawnSavedNote: (name, by) => `${name} was saved by ${by}.`,
    dawnArmorNote: (name) => `${name}'s Die-Hard armor absorbed the shot.`,
    dawnSniperBackfire: (sniperName, targetName) =>
      `${sniperName} shot Citizen ${targetName} — Sniper leaves!`,
    applyDawnBtn: (nextDay) => `Confirm Dawn & Start Day ${nextDay}`,
    emptyLog: "Round events and night outcomes will appear here.",
    logDayOut: (day, name, role) => `Day ${day}: ${name} (${role}) voted out.`,
    logRestored: (name) => `${name} restored to the game.`,
    logNightSummary: (night, casualtiesText, notesText) =>
      `Night ${night}: ${casualtiesText}${notesText ? ` · ${notesText}` : ""}`,
    logNobodyDied: "Silent night (no casualties)",
    logEliminated: (names) => `Out at Dawn: ${names}`,
  },
  fa: {
    appTitle: "مافیا",
    setupSubtitle: "برای افزودن نقش‌های ویژه روی آن‌ها بزنید",
    playersLabel: "بازیکنان",
    presetsLabel: "آماده",
    presetBadge: (n) => `${toFaDigits(n)} نفره`,
    playerNamesBtn: "نام‌ها",
    namesModalTitle: "نام بازیکنان",
    namesModalHint: "اختیاری — برای دست‌های بعد ذخیره می‌شود. در صورت خالی بودن شماره صندلی نمایش داده می‌شود.",
    clearNames: "پاک کردن همه",
    doneBtn: "تأیید",
    closeBtn: "بستن",
    playerPlaceholder: (num) => `بازیکن ${toFaDigits(num)}`,
    mafiaSection: "تیم مافیا",
    townSection: "تیم شهروند",
    specialRolesHint: "لمس برای انتخاب",
    extraRolesLabel: "نفرات تکمیلی",
    mafiaShort: "مافیا",
    townShort: "شهروند",
    balanceNeedMafia: "حداقل ۱ نقش مافیا انتخاب کنید",
    balanceNeedTownMajority: "شهروندان باید بیشتر از مافیا باشند",
    balanceMinPlayers: "حداقل ۴ بازیکن لازم است",
    balanceReady: (m, t) => `${toFaDigits(m)} مافیا · ${toFaDigits(t)} شهروند`,
    dealCta: (n) => `توزیع ${toFaDigits(n)} کارت نقش`,
    seatLabel: (n) => `صندلی ${toFaDigits(n)}`,
    dealingStep: (idx, total) => `${toFaDigits(idx)} از ${toFaDigits(total)}`,
    exitBtn: "خروج",
    confirmAbortTitle: "پایان بازی فعلی؟",
    confirmAbortBody: "تمام نقش‌های توزیع‌شده و گزارش بازی پاک می‌شود.",
    confirmYes: "پایان بازی",
    confirmCancel: "انصراف",
    passDeviceTo: "گوشی را بدهید به",
    tapCardPrompt: "برای دیدن محرمانه نقش خود روی کارت بزنید",
    revealButton: "نمایش نقش من",
    secretKeepHidden: "نقش را به خاطر بسپارید و پیش از دادن گوشی پنهان کنید",
    teamMafiaBadge: "تیم مافیا",
    teamTownBadge: "تیم شهروند",
    hideAndPassTo: (nextName) => `پنهان کردن و دادن به ${nextName}`,
    hideAndFinish: "پنهان کردن و پایان توزیع",
    gameReadyTitle: "نقش‌ها پخش شد",
    gameReadySubtitle: "تمام هویت‌ها پنهان هستند",
    playersStat: "بازیکنان",
    lineupSummary: "نقش‌های حاضر در بازی",
    handoffTitle: "گوشی را به گرداننده بدهید",
    handoffNotice: "برای باز کردن پنل گرداننده دکمه زیر را نگه دارید. با لمس عادی باز نمی‌شود.",
    holdToUnlock: "نگه دارید: پنل گرداننده",
    holdingUnlock: "نگه دارید…",
    redealSame: "توزیع دوباره",
    editSetup: "ویرایش ترکیب",
    confirmRedealTitle: "توزیع مجدد همین ترکیب؟",
    confirmRedealBody: "نقش‌ها دوباره بُر خورده و از صندلی ۱ پخش می‌شوند.",
    confirmRedealYes: "توزیع مجدد",
    godTitle: "پنل گرداننده",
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
    aliveLabel: "زنده",
    outBadge: "خارج",
    markOutVote: "خروج با رأی",
    revivePlayer: "بازگشت",
    armorIntact: "زره سالم",
    armorBroken: "زره شکسته",
    selfSaveReady: "نجات خود: دارد",
    selfSaveUsed: "نجات خود: زده",
    bulletsLeft: (n) => `${toFaDigits(n)} تیر`,
    inquiriesLeft: (used, max) => `استعلام ${toFaDigits(used)}/${toFaDigits(max)}`,
    renameSeatTitle: "تغییر نام بازیکن",
    saveBtn: "ذخیره",
    townWinsTitle: "پیروزی شهروندان!",
    townWinsDesc: "تمام اعضای مافیا از بازی خارج شدند.",
    mafiaWinsTitle: "پیروزی مافیا!",
    mafiaWinsParity: "تعداد مافیا و شهروند برابر شد.",
    mafiaWinsHandshake: "روز بیعت (۱ به ۱) — پیروزی مافیا.",
    chaosBanner: "روز فینال / کی‌آس (۱ مافیا و ۲ شهروند)",
    goToNight: (r) => `رفتن به شب ${toFaDigits(r)}`,
    backToDay: (r) => `بازگشت به روز ${toFaDigits(r)}`,
    nightHeader: (r) => `نوبت‌های شب ${toFaDigits(r)}`,
    nightSub: "در هر بخش روی نام هدف بزنید. برای لغو دوباره روی همان نام بزنید.",
    stepMafiaShot: "شلیک مافیا",
    stepLecterSave: "نجات دکتر لکتر",
    stepDoctorSave: "نجات دکتر شهر",
    stepDetective: "استعلام کارآگاه",
    stepSniper: "شلیک اسنایپر",
    stepDieHard: "استعلام جان‌سخت",
    skippedBadge: "رد شد",
    selfSaveLimitNote: "نجات خود استفاده شده",
    noBulletsNote: "تیر تمام شده",
    detectivePositive: "استعلام مثبت — مافیا 👍",
    detectiveNegative: "استعلام منفی — شهروند 👎",
    detectiveGodfatherNote: "پدرخوانده استعلام شهروند دارد",
    dieHardToggleLabel: "درخواست اعلام نقش‌های خارج‌شده در صبح",
    dieHardAnnouncement: "نقش‌های خارج‌شده (بُرخورده):",
    dieHardNoneOut: "هنوز کسی خارج نشده است.",
    dawnPreviewTitle: "نتیجه صبح",
    dawnNoCasualties: "شب بدون کشته — کسی خارج نمی‌شود.",
    dawnCasualtiesLabel: "خروجی صبح:",
    dawnCasualtiesHint: "در صورت نیاز برای قوانین جمع خودتان تغییر دهید:",
    dawnSavedNote: (name, by) => `${name} توسط ${by} نجات یافت.`,
    dawnArmorNote: (name) => `زره جان‌سخت (${name}) شلیک را دفع کرد.`,
    dawnSniperBackfire: (sniperName, targetName) =>
      `${sniperName} به شهروند (${targetName}) شلیک کرد — خروج اسنایپر!`,
    applyDawnBtn: (nextDay) => `ثبت نتیجه و شروع روز ${toFaDigits(nextDay)}`,
    emptyLog: "گزارش رأی‌گیری‌ها و شب‌های بازی اینجا ثبت می‌شود.",
    logDayOut: (day, name, role) => `روز ${toFaDigits(day)}: ${name} (${role}) با رأی خارج شد.`,
    logRestored: (name) => `${name} به بازی بازگشت.`,
    logNightSummary: (night, casualtiesText, notesText) =>
      `شب ${toFaDigits(night)}: ${casualtiesText}${notesText ? ` · ${notesText}` : ""}`,
    logNobodyDied: "شب بدون کشته",
    logEliminated: (names) => `خروجی صبح: ${names}`,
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

export function getSeatDisplayName(indexZeroBased, playerNames, lang) {
  const trimmed = (playerNames?.[indexZeroBased] || "").trim();
  if (trimmed) return trimmed;
  const num = indexZeroBased + 1;
  return lang === "fa" ? `بازیکن ${toFaDigits(num)}` : `Player ${num}`;
}

export function getRolePrimaryTitle(roleKey, lang) {
  const def = ROLE_DEFINITIONS[roleKey];
  if (!def) return roleKey;
  return lang === "fa" ? def.fa : def.en;
}

export function getRoleSecondaryTitle(roleKey, lang) {
  const def = ROLE_DEFINITIONS[roleKey];
  if (!def) return "";
  return lang === "fa" ? def.en : def.fa;
}

export function getRoleDescription(roleKey, lang) {
  const def = ROLE_DEFINITIONS[roleKey];
  if (!def) return "";
  return lang === "fa" ? def.descFa : def.descEn;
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
    if (ROLE_DEFINITIONS[key].team === "mafia") mafia += count;
    else town += count;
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
  const isClassicRatio = ratio >= 0.22 && ratio <= 0.4;
  return {
    valid: true,
    reason: t.balanceReady(mafia, town),
    tone: isClassicRatio ? "good" : "neutral",
  };
}

export function findMatchingPreset(rolesConfig) {
  for (const preset of PRESETS) {
    const matches = ROLE_ORDER.every(
      (key) => (rolesConfig[key] || 0) === (preset.config[key] || 0)
    );
    if (matches) return preset.players;
  }
  return null;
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
    selfSaveUsed: false,
    inquiriesUsed: 0,
  }));
}

export function evaluateWinState(players) {
  if (!players || players.length === 0) {
    return { winner: null, reason: null, chaosDay: false, aliveMafia: 0, aliveTown: 0 };
  }
  const aliveMafia = players.filter((p) => !p.isOut && p.team === "mafia").length;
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
    doctorSaveId: null,
    detectiveTargetId: null,
    sniperTargetId: null,
    dieHardInquire: false,
  };
}

export function computeNightPreview(players, draft, lang) {
  const t = UI_TEXT[lang];
  const byId = new Map(players.map((p) => [p.id, p]));

  const mafiaTarget = draft.mafiaTargetId ? byId.get(Number(draft.mafiaTargetId)) : null;
  const lecterSave = draft.lecterSaveId ? byId.get(Number(draft.lecterSaveId)) : null;
  const doctorSave = draft.doctorSaveId ? byId.get(Number(draft.doctorSaveId)) : null;
  const detectiveTarget = draft.detectiveTargetId
    ? byId.get(Number(draft.detectiveTargetId))
    : null;
  const sniperTarget = draft.sniperTargetId ? byId.get(Number(draft.sniperTargetId)) : null;

  const sniperPlayer = players.find((p) => !p.isOut && p.roleKey === "sniper") || null;
  const doctorPlayer = players.find((p) => !p.isOut && p.roleKey === "doctor") || null;
  const lecterPlayer = players.find((p) => !p.isOut && p.roleKey === "drLecter") || null;
  const dieHardPlayer = players.find((p) => !p.isOut && p.roleKey === "dieHard") || null;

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

  if (sniperPlayer && sniperTarget && !sniperTarget.isOut && sniperPlayer.bullets > 0) {
    const sniperName = getPlayerDisplayName(sniperPlayer, lang);
    const targetName = getPlayerDisplayName(sniperTarget, lang);
    if (sniperTarget.team === "town") {
      suggestedCasualtyIds.add(sniperPlayer.id);
      notes.push(t.dawnSniperBackfire(sniperName, targetName));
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
    notes,
    detectiveResult,
    doctorSelfSaving: Boolean(
      doctorPlayer && doctorSave && doctorPlayer.id === doctorSave.id
    ),
    lecterSelfSaving: Boolean(
      lecterPlayer && lecterSave && lecterPlayer.id === lecterSave.id
    ),
    sniperFired: Boolean(sniperPlayer && sniperTarget && sniperPlayer.bullets > 0),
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
