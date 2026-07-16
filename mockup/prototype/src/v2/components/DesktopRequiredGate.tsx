import { useV2I18n } from "../i18n";
import { useV2Session } from "../state/V2SessionProvider";
import { V2Button, V2SyntheticLabel } from "./primitives";
import { V2BrandMark, V2SettingsIconTrigger, V2SettingsPanel } from "./V2SettingsPanel";

/**
 * Desktop-required gate — not a route. Preserves route + session state.
 * Shown when viewport &lt;1024px on non-SITE_HOME surfaces.
 */
export function DesktopRequiredGate() {
  const { t, locale } = useV2I18n();
  const { state, dispatch } = useV2Session();

  return (
    <div className="v2-theme v2-site-theme v2-grid-bg v2-shell v2-product v2-gate" lang={locale}>
      <header className="v2-product-header">
        <V2BrandMark />
        <div className="v2-product-header__actions">
          <V2SettingsPanel
            themeClassName="v2-site-theme"
            renderTrigger={(open) => <V2SettingsIconTrigger onOpen={open} />}
          />
        </div>
      </header>

      <main id="v2-gate-main" className="v2-gate-main">
        <V2SyntheticLabel>{t.status.persistent}</V2SyntheticLabel>
        <h1 className="v2-gate-main__title">{t.desktopGate.title}</h1>
        <p className="v2-gate-main__body">{t.desktopGate.body}</p>
        <p className="v2-gate-main__route" aria-live="polite">
          <span className="v2-sr-only">route</span>
          <span lang="en">{state.route}</span>
        </p>
        <V2Button
          variant="primary"
          onClick={() => dispatch({ type: "SET_ROUTE", route: "SITE_HOME" })}
        >
          {t.desktopGate.backToSite}
        </V2Button>
      </main>
    </div>
  );
}
