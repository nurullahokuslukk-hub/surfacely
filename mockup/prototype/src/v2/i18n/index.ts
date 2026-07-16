import { useMemo } from "react";
import { useI18n, type Locale } from "../../i18n";
import { useIndiaMarket, type IndiaLocale } from "../india/IndiaMarketContext";
import { enIn } from "./enIn";
import { hi } from "./hi";
import { tr, type V2Dictionary } from "./tr";

export type { V2Dictionary, Locale };
export type V2Locale = Locale | IndiaLocale;
export { tr, hi, enIn };

const baselineDictionaries: Record<Locale, V2Dictionary> = { tr, hi };
const indiaDictionaries: Record<IndiaLocale, V2Dictionary> = { enIn, hi };

/** V2 copy layer — locale source remains shared V1 I18nProvider outside India mode. */
export function useV2I18n() {
  const i18n = useI18n();
  const india = useIndiaMarket();

  const locale: V2Locale = india.active ? india.locale : i18n.locale;
  const t = useMemo(
    () => (india.active ? indiaDictionaries[india.locale] : baselineDictionaries[i18n.locale]),
    [india.active, india.locale, i18n.locale],
  );

  const setLocale = (next: V2Locale) => {
    if (india.active && (next === "enIn" || next === "hi")) {
      india.setLocale(next);
      return;
    }
    if (next === "tr" || next === "hi") {
      i18n.setLocale(next);
    }
  };

  return {
    ...i18n,
    locale,
    t,
    setLocale,
    indiaActive: india.active,
    priceCell: india.priceCell,
  };
}
