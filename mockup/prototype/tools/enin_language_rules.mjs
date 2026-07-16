/**
 * Shared en-IN language purity rules (TASK-025).
 * Used by tools/check_v2_enin_language_purity.mjs and tests/helpers/localeScan.ts
 */

/** Turkish letters that must never appear in en-IN UI. */
export const TURKISH_DIACRITIC = /[çğışöüÇĞİÖŞÜ]/;

const FOLD_MAP = {
  ç: "c",
  Ç: "c",
  ğ: "g",
  Ğ: "g",
  ı: "i",
  İ: "i",
  I: "i",
  ö: "o",
  Ö: "o",
  ş: "s",
  Ş: "s",
  ü: "u",
  Ü: "u",
};

/** NFC + Turkish diacritic fold + lowercase + collapse whitespace. */
export function normalizeForCompare(value) {
  return String(value)
    .normalize("NFC")
    .replace(/[çÇğĞıİIöÖşŞüÜ]/g, (ch) => FOLD_MAP[ch] ?? ch)
    .toLowerCase()
    .replace(/[''`´]/g, "")
    .replace(/[^a-z0-9₹\s./+-]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * ASCII / folded Turkish UI tokens and phrases that indicate leaked TR copy.
 * Includes the independent-audit adversarial set.
 */
export const TURKISH_ASCII_PHRASES = [
  "hemen basla",
  "fiyatlari gor",
  "nasil calisir",
  "daha fazla bilgi",
  "hesap olmadan dene",
  "ucretsiz dene",
  "kaydet ve devam",
  "ayarlar",
  "bu urun",
  "ne gorursunuz",
  "ornek urun",
  "demoyu sifirla",
  "buyutun",
  "konusma pratigi",
  "parola",
  "magaza",
  "vaat",
  "bulgu",
  "kanit",
  "sentetik",
  "hesap yok",
  "devam et",
  "simdi dene",
  "ucretsiz",
  "incele",
  "gorunur",
  "listeleme",
];

const PHRASE_RE = new RegExp(
  `\\b(?:${TURKISH_ASCII_PHRASES.map((p) => p.replace(/\s+/g, "\\s+")).join("|")})\\b`,
  "i",
);

export function hasTurkishDiacritic(value) {
  return TURKISH_DIACRITIC.test(String(value));
}

export function hasTurkishAsciiPhrase(value) {
  const folded = normalizeForCompare(value);
  return PHRASE_RE.test(folded);
}

/**
 * True when a string carries Turkish UI signal (diacritics or known TR phrases).
 * Shared English brand/loanwords alone do not count.
 */
export function looksTurkish(value) {
  return hasTurkishDiacritic(value) || hasTurkishAsciiPhrase(value);
}

/**
 * True when en-IN leaf is a folded copy of the Turkish leaf for the same key,
 * and that Turkish leaf itself looks Turkish (not a shared English brand token).
 */
export function isSimilarToTurkish(enValue, trValue) {
  if (typeof enValue !== "string" || typeof trValue !== "string") return false;
  if (!enValue.trim() || !trValue.trim()) return false;
  // Only compare against Turkish-looking TR leaves — English loanwords in TR
  // (SpeakSprint, Evidence, Audit) may legitimately equal en-IN.
  if (!looksTurkish(trValue) && !looksTurkish(enValue)) return false;
  const en = normalizeForCompare(enValue);
  const tr = normalizeForCompare(trValue);
  if (!en || !tr) return false;
  if (en === tr) return true;
  // Longer TR phrase pasted into EN (or vice versa) after fold.
  if (tr.length >= 12 && (en.includes(tr) || tr.includes(en))) return true;
  return false;
}

export function classifyTurkishLeak(value, trCounterpart) {
  if (hasTurkishDiacritic(value)) {
    return { reason: "turkish_diacritic", excerpt: String(value).slice(0, 120) };
  }
  if (hasTurkishAsciiPhrase(value)) {
    return { reason: "turkish_ascii_phrase", excerpt: String(value).slice(0, 120) };
  }
  if (trCounterpart != null && isSimilarToTurkish(value, trCounterpart)) {
    return { reason: "similar_to_turkish_leaf", excerpt: String(value).slice(0, 120) };
  }
  return null;
}
