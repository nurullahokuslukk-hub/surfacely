import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { tr } from "./tr";
import { hi } from "./hi";

// `tr` defines the canonical shape; `hi` is checked against `Dictionary`, so the
// two locales are guaranteed to expose exactly the same keys at compile time.
export type Dictionary = typeof tr;
export type Locale = "tr" | "hi";

export const DEFAULT_LOCALE: Locale = "hi";
export const SUPPORTED_LOCALES: readonly Locale[] = ["hi", "tr"];

const dictionaries: Record<Locale, Dictionary> = { tr, hi };

// The only two values the prototype is allowed to persist (see 03_BRAND_AND_I18N.md).
// v3: first-open default is Hindi (India-first ICP); bump clears stale TR prefs from older demos.
const LOCALE_STORAGE_KEY = "surfacely.prototype.locale.v3";
const MOTION_STORAGE_KEY = "surfacely.prototype.reduceMotion";

function isLocale(value: unknown): value is Locale {
  return value === "tr" || value === "hi";
}

function readStoredLocale(): Locale {
  try {
    const stored = localStorage.getItem(LOCALE_STORAGE_KEY);
    if (isLocale(stored)) return stored;
  } catch {
    // localStorage unavailable (e.g. privacy mode); fall back to default.
  }
  return DEFAULT_LOCALE;
}

function readStoredMotion(): boolean {
  try {
    const stored = localStorage.getItem(MOTION_STORAGE_KEY);
    if (stored === "true") return true;
    if (stored === "false") return false;
  } catch {
    // ignore and fall back to the OS preference below
  }
  try {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  } catch {
    return false;
  }
}

export interface I18nContextValue {
  locale: Locale;
  /** Active dictionary for the current locale. */
  t: Dictionary;
  setLocale: (locale: Locale) => void;
  reduceMotion: boolean;
  setReduceMotion: (value: boolean) => void;
  /** Resets ephemeral demo/screen state only; locale and motion prefs are kept. */
  resetDemo: () => void;
  /** Bump this as a React `key` to remount the demo subtree on reset. */
  demoResetKey: number;
}

const I18nContext = createContext<I18nContextValue | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(readStoredLocale);
  const [reduceMotion, setReduceMotionState] = useState<boolean>(readStoredMotion);
  const [demoResetKey, setDemoResetKey] = useState(0);

  useEffect(() => {
    // Document lang is owned by DocumentLangSync / bootDocumentLang — do not set here.
    try {
      localStorage.setItem(LOCALE_STORAGE_KEY, locale);
    } catch {
      // persistence is best-effort only
    }
  }, [locale]);

  useEffect(() => {
    document.documentElement.dataset.reduceMotion = String(reduceMotion);
    try {
      localStorage.setItem(MOTION_STORAGE_KEY, String(reduceMotion));
    } catch {
      // persistence is best-effort only
    }
  }, [reduceMotion]);

  const setLocale = useCallback((next: Locale) => setLocaleState(next), []);
  const setReduceMotion = useCallback((value: boolean) => setReduceMotionState(value), []);
  const resetDemo = useCallback(() => setDemoResetKey((key) => key + 1), []);

  const value = useMemo<I18nContextValue>(
    () => ({
      locale,
      t: dictionaries[locale],
      setLocale,
      reduceMotion,
      setReduceMotion,
      resetDemo,
      demoResetKey,
    }),
    [locale, reduceMotion, demoResetKey, setLocale, setReduceMotion, resetDemo],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nContextValue {
  const ctx = useContext(I18nContext);
  if (!ctx) {
    throw new Error("useI18n must be used within an I18nProvider");
  }
  return ctx;
}
