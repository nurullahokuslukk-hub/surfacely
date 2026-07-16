/**
 * Single authoritative document language for the prototype.
 * Call from one place only — do not set documentElement.lang elsewhere.
 */
export type DocumentLang = "en-IN" | "hi" | "tr";

export function toDocumentLang(locale: string): DocumentLang {
  if (locale === "enIn" || locale === "en-IN") return "en-IN";
  if (locale === "tr") return "tr";
  return "hi";
}

export function applyDocumentLang(locale: string): void {
  document.documentElement.lang = toDocumentLang(locale);
}

/** Persist India locale and apply document lang in one place for market=in. */
export function persistIndiaLocale(locale: "enIn" | "hi"): void {
  try {
    localStorage.setItem("surfacely.prototype.locale.india.v1", locale);
  } catch {
    // best-effort
  }
  applyDocumentLang(locale);
}

/**
 * Early boot: set html lang before React paints, using market query + storage.
 * Safe to call from inline script or main.tsx before render.
 */
export function bootDocumentLang(search: string = window.location.search): DocumentLang {
  const params = new URLSearchParams(search);
  const market = params.get("market")?.toLowerCase();
  let lang: DocumentLang = "hi";

  if (market === "in") {
    try {
      const stored = localStorage.getItem("surfacely.prototype.locale.india.v1");
      lang = stored === "hi" ? "hi" : "en-IN";
    } catch {
      lang = "en-IN";
    }
  } else {
    try {
      const stored = localStorage.getItem("surfacely.prototype.locale.v3");
      lang = stored === "tr" ? "tr" : "hi";
    } catch {
      lang = "hi";
    }
  }

  document.documentElement.lang = lang;
  return lang;
}
