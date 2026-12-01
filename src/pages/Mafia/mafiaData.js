// Core role definitions, bilingual translations (EN + FA), mathematically &
// competitively optimal role combinations for every player count (5 to 16+),
// night-action resolution, and localStorage helpers.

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
  silencer: {
    key: "silencer",
    team: "mafia",
    unique: true,
    en: "Natasha",
    fa: "ناتاشا",
    shortEn: "Silences 1 player/day",
    shortFa: "سکوت روزانه",
    descEn:
      "Mafia Silencer. Chooses one player each night who must remain silent during the next day (cannot pick the same player two nights in a row).",
    descFa:
      "سایلنسر مافیا. هر شب یک بازیکن را ساکت می‌کند تا در روز بعد حق صحبت نداشته باشد (نمی‌تواند دو شب پیاپی یک نفر را ساکت کند).",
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
    fa: "حرفه‌ای (اسنایپر)",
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
  mayor: {
    key: "mayor",
    team: "town",
    unique: true,
    defaultVetoes: 1,
    en: "Mayor",
    fa: "شهردار",
    shortEn: "Vetoes 1 day vote",
    shortFa: "ملغی کردن رأی‌گیری",
    descEn:
      "Once per game during the day vote, can veto the execution so nobody is eliminated that day.",
    descFa:
      "یک‌بار در کل بازی می‌تواند رأی‌گیری روز را ملغی (وتو) کند تا در آن روز کسی از بازی خارج نشود.",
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

// Curated optimal combinations for every player count from 5 to 15
// Grounded in parity math (mislynch buffers) & Shab-haye Mafia / Classic Pro standards.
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
    tagEn: "Mini Classic · 1v4",
    tagFa: "مینی کلاسیک · ۱ به ۴",
    whyEn:
      "Uses Simple Mafia instead of Godfather so the Detective stays effective in a 1-Mafia game.",
    whyFa:
      "در بازی تک‌مافیا به جای پدرخوانده از مافیای ساده استفاده می‌شود تا استعلام کارآگاه کارایی داشته باشد.",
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
    tagEn: "Fast Classic · 2v4",
    tagFa: "کلاسیک سرعتی · ۲ به ۴",
    whyEn:
      "High-stakes 6-player setup: Detective hunts the Simple Mafia while Doctor prevents Day-1 parity.",
    whyFa:
      "ترکیب فشرده ۶ نفره: کارآگاه به دنبال مافیای ساده می‌گردد و دکتر مانع برابری زودهنگام می‌شود.",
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
    tagEn: "Balanced Classic · 2v5",
    tagFa: "کلاسیک متعادل · ۲ به ۵",
    whyEn:
      "Gives Town a full 1-mislynch safety buffer with pure deduction before introducing night shooters.",
    whyFa:
      "به شهروندان فرصت یک خطای رأی‌گیری می‌دهد و بدون شلوغی نقش‌های شب، تمرکز را روی استدلال نگه می‌دارد.",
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
    tagEn: "Tactical Sweet Spot · 2v6",
    tagFa: "ترکیب طلایی ۸ نفره · ۲ به ۶",
    whyEn:
      "25% Mafia sweet spot: Sniper enters for Town, balanced by Dr. Lecter protecting Mafia from night shots.",
    whyFa:
      "نسبت ایده‌آل ۲ به ۶: ورود حرفه‌ای (اسنایپر) به شهر با حضور دکتر لکتر در تیم مافیا بالانس می‌شود.",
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
    tagEn: "Pro 9-Player · 3v6",
    tagFa: "کلاسیک پیشرفته · ۳ به ۶",
    whyEn:
      "3rd Mafia joins at 9 players (1:2 ratio); Sniper and Doctor give Town counter-play at night.",
    whyFa:
      "در ۹ نفر مافیای سوم وارد می‌شود و شهروندان با کمک اسنایپر و دکتر تعادل شب را حفظ می‌کنند.",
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
    tagEn: "Gold Standard · 3v7",
    tagFa: "استاندارد ۱۰ نفره · ۳ به ۷",
    whyEn:
      "Die-Hard's night armor absorbs one kill and unlocks role inquiries, creating the classic 3v7 balance.",
    whyFa:
      "اضافه شدن جان‌سخت با زره شب و استعلام خارج‌شده‌ها، محبوب‌ترین تعادل ۳ به ۷ را می‌سازد.",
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
    tagEn: "Specialist 11P · 3v8",
    tagFa: "حرفه‌ای ۱۱ نفره · ۳ به ۸",
    whyEn:
      "4 Mafia is too heavy at 11 players; upgrading Simple Mafia to Natasha + adding Mayor keeps 3v8 tense.",
    whyFa:
      "۴ مافیا در ۱۱ نفر سنگین است؛ جایگزینی مافیای ساده با ناتاشا در برابر شهردار، بازی ۳ به ۸ را دقیق نگه می‌دارد.",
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
    tagEn: "Shab-haye Mafia · 4v8",
    tagFa: "استاندارد شب‌های مافیا · ۴ به ۸",
    whyEn:
      "Official 12-player tournament ratio: 4 Mafia (Godfather, Lecter, Natasha, Simple) vs 5 Town specialists + 3 Citizens.",
    whyFa:
      "ترکیب رسمی تورنمنت ۱۲ نفره (۴ مافیا و ۸ شهروند) با حضور کامل ۵ نقش ویژه شهر و ۳ شهروند ساده.",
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
    tagEn: "Extended Tournament · 4v9",
    tagFa: "تورنمنت ۱۳ نفره · ۴ به ۹",
    whyEn:
      "4 Mafia vs 9 Town gives a clean 2-mislynch cushion for larger discussion circles.",
    whyFa:
      "۴ مافیا در برابر ۹ شهروند با ۴ شهروند ساده، فضای کافی برای استدلال در جمع‌های بزرگ‌تر می‌دهد.",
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
    tagEn: "Large Table · 4v10",
    tagFa: "دورهمی ۱۴ نفره · ۴ به ۱۰",
    whyEn:
      "Keeps power roles capped at 1 each so nights stay brisk while 5 Citizens drive daytime deduction.",
    whyFa:
      "حفظ یک نسخه از هر نقش ویژه باعث سرعت شب‌ها می‌شود و ۵ شهروند ساده بازی روز را جذاب می‌کنند.",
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
    tagEn: "Full Council · 5v10",
    tagFa: "حداکثر ظرفیت کلاسیک · ۵ به ۱۰",
    whyEn:
      "Classic 15-player ceiling (exact 1:2 ratio): 5 Mafia vs 5 Town specialists + 5 Simple Citizens.",
    whyFa:
      "سقف استاندارد ۱۵ نفره با نسبت دقیق یک‌سوم (۵ مافیا در برابر ۵ نقش ویژه و ۵ شهروند ساده).",
  },
};

export const PLAYER_COUNT_PILLS = [5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15];

export function getRecommendedLineupForCount(count) {
  const clamped = Math.max(5, Math.round(Number(count) || 8));
  if (RECOMMENDED_LINEUPS[clamped]) {
    const entry = RECOMMENDED_LINEUPS[clamped];
    return {
      players: clamped,
      config: { ...entry.config },
      tagEn: entry.tagEn,
      tagFa: entry.tagFa,
      whyEn: entry.whyEn,
      whyFa: entry.whyFa,
    };
  }
  // Smooth scaling for 16+ players (~30% Mafia, capped power roles so nights stay fast)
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
    tagEn: `Large Party · ${3 + simpleMafia}v${5 + civilian}`,
    tagFa: `جمع بزرگ · ${toFaDigits(3 + simpleMafia)} به ${toFaDigits(5 + civilian)}`,
    whyEn:
      "Scales Mafia to ~30% while keeping 1 of each specialist so night phases stay fast.",
    whyFa:
      "نسبت ۳۰٪ مافیا را حفظ می‌کند و با ثابت نگه داشتن نقش‌های شب، از طولانی شدن شب‌ها جلوگیری می‌کند.",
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
    autoBalancedBadge: "Best Mix",
    customMixBadge: "Custom Mix",
    resetToBestBtn: "Use Best Mix",
    guideBtn: "Lineup Guide",
    guideSheetTitle: "Lineup Guide (5–15P)",
    guideSheetSub:
      "Balanced using parity math and standard Shab-haye Mafia / Classic Pro rules. Tap any row to load.",
    loadLineupBtn: "Use",
    activeLineupBtn: "Active",
    playerNamesBtn: "Names",
    namesModalTitle: "Player Names",
    namesModalHint:
      "Optional — saved for your next round. Leave blank for seat numbers.",
    clearNames: "Clear All",
    doneBtn: "Done",
    closeBtn: "Close",
    playerPlaceholder: (num) => `Player ${num}`,
    mafiaSection: "Mafia Team",
    townSection: "Town Team",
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
    handoffNotice:
      "Press and hold below to enter God's Eyes. A quick tap won't open it.",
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
    outBadge: "Out",
    markOutVote: "Vote Out",
    revivePlayer: "Restore",
    armorIntact: "Armor Ready",
    armorBroken: "Armor Spent",
    selfSaveReady: "Self-Save Ready",
    selfSaveUsed: "Self-Save Used",
    vetoReady: "Veto Ready",
    vetoUsed: "Veto Used",
    silencedToday: "🔇 Silenced Today",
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
    nightHeader: (r) => `Night ${r} Actions`,
    nightSub: "Tap a player under each wake step. Tap again to clear.",
    stepMafiaShot: "Mafia Shot",
    stepLecterSave: "Dr. Lecter Save",
    stepSilencer: "Natasha Silence",
    stepDoctorSave: "Doctor Save",
    stepDetective: "Detective Inquiry",
    stepSniper: "Sniper Shot",
    stepDieHard: "Die-Hard Inquiry",
    skippedBadge: "Skipped",
    selfSaveLimitNote: "Self-save used",
    repeatSilenceNote: "Last night's target locked",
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
    dawnSilencedNote: (name) => `${name} is silenced for the upcoming Day.`,
    dawnSniperBackfire: (sniperName, targetName) =>
      `${sniperName} shot Citizen ${targetName} — Sniper leaves!`,
    applyDawnBtn: (nextDay) => `Confirm Dawn & Start Day ${nextDay}`,
    emptyLog: "Round events and night outcomes will appear here.",
    logDayOut: (day, name, role) => `Day ${day}: ${name} (${role}) voted out.`,
    logMayorVeto: (day, name) => `Day ${day}: Mayor (${name}) vetoed the vote.`,
    logRestored: (name) => `${name} restored to the game.`,
    logNightSummary: (night, casualtiesText, notesText) =>
      `Night ${night}: ${casualtiesText}${notesText ? ` · ${notesText}` : ""}`,
    logNobodyDied: "Silent night (no casualties)",
    logEliminated: (names) => `Out at Dawn: ${names}`,
  },
  fa: {
    appTitle: "مافیا",
    playersLabel: "تعداد بازیکنان",
    autoBalancedBadge: "بهترین ترکیب",
    customMixBadge: "ترکیب دستی",
    resetToBestBtn: "چیدمان استاندارد",
    guideBtn: "راهنمای ترکیب",
    guideSheetTitle: "راهنمای ترکیب (۵ تا ۱۵ نفر)",
    guideSheetSub:
      "بر اساس ریاضیات تعادل بازی و استاندارد شب‌های مافیا / کلاسیک. برای انتخاب روی هر ردیف بزنید.",
    loadLineupBtn: "انتخاب",
    activeLineupBtn: "فعال",
    playerNamesBtn: "نام‌ها",
    namesModalTitle: "نام بازیکنان",
    namesModalHint:
      "اختیاری — برای دست‌های بعد ذخیره می‌شود. در صورت خالی بودن شماره صندلی نمایش داده می‌شود.",
    clearNames: "پاک کردن همه",
    doneBtn: "تأیید",
    closeBtn: "بستن",
    playerPlaceholder: (num) => `بازیکن ${toFaDigits(num)}`,
    mafiaSection: "تیم مافیا",
    townSection: "تیم شهروند",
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
    handoffNotice:
      "برای باز کردن پنل گرداننده دکمه زیر را نگه دارید. با لمس عادی باز نمی‌شود.",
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
    outBadge: "خارج",
    markOutVote: "خروج با رأی",
    revivePlayer: "بازگشت",
    armorIntact: "زره سالم",
    armorBroken: "زره شکسته",
    selfSaveReady: "نجات خود: دارد",
    selfSaveUsed: "نجات خود: زده",
    vetoReady: "وتو آماده",
    vetoUsed: "وتو استفاده شد",
    silencedToday: "🔇 ساکت امروز",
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
    nightHeader: (r) => `نوبت‌های شب ${toFaDigits(r)}`,
    nightSub: "در هر بخش روی نام هدف بزنید. برای لغو دوباره روی همان نام بزنید.",
    stepMafiaShot: "شلیک مافیا",
    stepLecterSave: "نجات دکتر لکتر",
    stepSilencer: "سکوت ناتاشا",
    stepDoctorSave: "نجات دکتر شهر",
    stepDetective: "استعلام کارآگاه",
    stepSniper: "شلیک اسنایپر",
    stepDieHard: "استعلام جان‌سخت",
    skippedBadge: "رد شد",
    selfSaveLimitNote: "نجات خود استفاده شده",
    repeatSilenceNote: "هدف دیشب قفل است",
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
    dawnSilencedNote: (name) => `${name} در روز پیش‌رو ساکت است.`,
    dawnSniperBackfire: (sniperName, targetName) =>
      `${sniperName} به شهروند (${targetName}) شلیک کرد — خروج اسنایپر!`,
    applyDawnBtn: (nextDay) => `ثبت نتیجه و شروع روز ${toFaDigits(nextDay)}`,
    emptyLog: "گزارش رأی‌گیری‌ها و شب‌های بازی اینجا ثبت می‌شود.",
    logDayOut: (day, name, role) => `روز ${toFaDigits(day)}: ${name} (${role}) با رأی خارج شد.`,
    logMayorVeto: (day, name) => `روز ${toFaDigits(day)}: شهردار (${name}) رأی‌گیری را ملغی کرد.`,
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

export function summarizeConfigRoles(config, lang) {
  const parts = [];
  ROLE_ORDER.forEach((key) => {
    const cnt = Number(config[key] || 0);
    if (cnt <= 0) return;
    const title = getRolePrimaryTitle(key, lang);
    parts.push(cnt > 1 ? `${title} ×${formatNum(cnt, lang)}` : title);
  });
  return parts.join(lang === "fa" ? "، " : ", ");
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
