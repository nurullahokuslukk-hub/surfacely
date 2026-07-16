import type { ReactNode } from "react";
import { useV2I18n } from "../i18n";
import { V2BrandMark, V2SettingsIconTrigger, V2SettingsPanel } from "./V2SettingsPanel";
import { V2Button, V2SyntheticLabel } from "./primitives";

interface V2ProductChromeProps {
  children: ReactNode;
  onBack?: () => void;
  backLabel?: string;
}

/** Light site-themed chrome for try/auth flows. */
export function V2ProductChrome({ children, onBack, backLabel }: V2ProductChromeProps) {
  const { t, locale } = useV2I18n();

  return (
    <div className="v2-theme v2-site-theme v2-grid-bg v2-shell v2-product" lang={locale}>
      <a className="v2-skip-link" href="#v2-product-main">
        {t.aria.skipToContent}
      </a>
      <header className="v2-product-header">
        <V2BrandMark />
        <div className="v2-product-header__actions">
          <V2SettingsPanel
            themeClassName="v2-site-theme"
            renderTrigger={(open) => <V2SettingsIconTrigger onOpen={open} />}
          />
          {onBack ? (
            <V2Button variant="ghost" onClick={onBack}>
              {backLabel ?? t.nav.back}
            </V2Button>
          ) : null}
        </div>
      </header>
      <div className="v2-persistent-banner" role="status">
        <V2SyntheticLabel>{t.status.persistent}</V2SyntheticLabel>
      </div>
      <main id="v2-product-main" className="v2-product-main">
        {children}
      </main>
    </div>
  );
}
