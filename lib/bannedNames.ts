const bannedEnglish = [
  "admin", "administrator", "moderator", "mod",
  "cr7", "cristiano", "ronaldo",
  "fuck", "fucking", "fucker", "fucked", "fags", "fag", "faggot",
  "shit", "shitty", "shitting",
  "bitch", "bitchy",
  "ass", "asshole", "assholes",
  "dick", "dickhead",
  "cock", "cocksucker",
  "pussy", "pussies",
  "cunt", "cunts",
  "nigger", "nigga", "niggas",
  "retard", "retarded",
  "slut", "sluts", "whore", "whores",
  "damn", "dammit",
  "wank", "wanker",
  "bollocks", "bollock",
  "twat", "twats",
  "prick",
  "knob",
  "tosser",
  "bellend",
  "git",
  "idiot", "idiots",
  "stupid", "dumb",
  "loser",
  "hitler", "nazi", "nazis",
  "terrorist",
  "rapist",
  "pedo", "pedophile",
];

const bannedPersian = [
  "بی‌ناموس", "بی ناموس", "ناموس", "ناموسی",
  "کیر", "کیری", "کس", "کسه", "کوس", "کوسی",
  "جنده", "جنده‌ای", "حرومزاده", "حرامزاده",
  "لجن", "گوه", "گوز", "گا", "گاییدن",
  "بکن", "بکنی", "بکارت", "لاکی",
  "arse", "arses",
  "whore", "slut",
  "fag", "faggot",
  "motherfucker",
  "son of a bitch",
  "bastard",
  "dick",
  "pussy",
  " cunt",
];

const impersonationNames = [
  "cr7", "cristiano", "ronaldo", "messi", "mbappe", "neymar",
  "admin", "moderator", "mod", "support", "team",
];

export function isNameAllowed(
  name: string
): { allowed: boolean; reason?: string } {
  const normalized = name
    .trim()
    .toLowerCase()
    .replace(/[\s_\-\.]+/g, "");

  if (normalized.length < 2) {
    return { allowed: false, reason: "Name must be at least 2 characters" };
  }

  if (normalized.length > 20) {
    return { allowed: false, reason: "Name must be 20 characters or less" };
  }

  // Check English banned words
  for (const word of bannedEnglish) {
    if (normalized.includes(word.toLowerCase())) {
      return {
        allowed: false,
        reason: "This name contains inappropriate words",
      };
    }
  }

  // Check Persian banned words (check on the original trimmed name too)
  const originalTrimmed = name.trim().toLowerCase();
  for (const word of bannedPersian) {
    if (originalTrimmed.includes(word.toLowerCase())) {
      return {
        allowed: false,
        reason: "این نام شامل کلمات نامناسب است / This name contains inappropriate words",
      };
    }
  }

  // Check impersonation
  for (const word of impersonationNames) {
    if (normalized === word) {
      return {
        allowed: false,
        reason: "This name is reserved",
      };
    }
  }

  return { allowed: true };
}
