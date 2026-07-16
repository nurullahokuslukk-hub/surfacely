import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { persistIndiaLocale } from "../../app/documentLang";
import { readMarket, readPriceCell, type MarketId, type PriceCellId } from "../../app/market";

export type IndiaLocale = "enIn" | "hi";

const INDIA_LOCALE_KEY = "surfacely.prototype.locale.india.v1";

function readStoredIndiaLocale(): IndiaLocale {
  try {
    const stored = localStorage.getItem(INDIA_LOCALE_KEY);
    if (stored === "enIn" || stored === "hi") return stored;
  } catch {
    // ignore
  }
  return "enIn";
}

export interface IndiaMarketContextValue {
  active: boolean;
  market: MarketId;
  priceCell: PriceCellId;
  locale: IndiaLocale;
  setLocale: (locale: IndiaLocale) => void;
}

const IndiaMarketContext = createContext<IndiaMarketContextValue | null>(null);

export function IndiaMarketProvider({ children }: { children: ReactNode }) {
  const [market] = useState<MarketId>(() => readMarket());
  const [priceCell] = useState<PriceCellId>(() => readPriceCell());
  const [locale, setLocaleState] = useState<IndiaLocale>(readStoredIndiaLocale);
  const active = market === "in";

  useEffect(() => {
    if (!active) return;
    try {
      localStorage.setItem(INDIA_LOCALE_KEY, locale);
    } catch {
      // best-effort
    }
  }, [active, locale]);

  const setLocale = useCallback(
    (next: IndiaLocale) => {
      setLocaleState(next);
      if (active) persistIndiaLocale(next);
    },
    [active],
  );

  const value = useMemo(
    () => ({ active, market, priceCell, locale, setLocale }),
    [active, market, priceCell, locale, setLocale],
  );

  return <IndiaMarketContext.Provider value={value}>{children}</IndiaMarketContext.Provider>;
}

export function useIndiaMarket(): IndiaMarketContextValue {
  const ctx = useContext(IndiaMarketContext);
  if (!ctx) {
    return {
      active: false,
      market: null,
      priceCell: null,
      locale: "enIn",
      setLocale: () => undefined,
    };
  }
  return ctx;
}
