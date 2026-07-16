import { useV2I18n } from "../i18n";
import { useV2Session } from "../state/V2SessionProvider";
import { V2Button, V2Card, V2InlineNotice, V2SectionHeading } from "../components/primitives";

/**
 * Open prep surface for routes not yet implemented (Aşama 07+).
 * Uses only shared V2 dictionary keys — no invented phase-07/08 copy.
 */
export function PhasePlaceholder() {
  const { t, locale } = useV2I18n();
  const { state, dispatch } = useV2Session();

  return (
    <div className="v2-theme v2-grid-bg v2-shell" lang={locale}>
      <div className="v2-persistent-banner" role="status">
        {t.status.persistent}
      </div>
      <a className="v2-skip-link" href="#v2-prep-main">
        {t.aria.skipToContent}
      </a>
      <main id="v2-prep-main" className="v2-main v2-prep-main">
        <V2SectionHeading
          level={1}
          title={t.common.simulated}
          subtitle={t.common.notRealUserData}
        />
        <V2Card elevated>
          <p>
            <span lang="en">{state.route}</span>
          </p>
          <V2InlineNotice>
            {t.common.noNetwork} — {t.loading.generic}
          </V2InlineNotice>
          <div className="v2-showcase-row" style={{ marginTop: "var(--v2-space-4)" }}>
            <V2Button
              variant="secondary"
              onClick={() => dispatch({ type: "SET_ROUTE", route: "SITE_HOME" })}
            >
              {t.nav.back}
            </V2Button>
          </div>
        </V2Card>
      </main>
    </div>
  );
}
