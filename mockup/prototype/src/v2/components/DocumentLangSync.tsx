import { useEffect } from "react";
import { applyDocumentLang } from "../../app/documentLang";
import { useV2I18n } from "../i18n";

/**
 * Single authoritative writer for document.documentElement.lang.
 * Must be mounted inside I18nProvider + IndiaMarketProvider.
 */
export function DocumentLangSync() {
  const { locale } = useV2I18n();

  useEffect(() => {
    applyDocumentLang(String(locale));
  }, [locale]);

  return null;
}
