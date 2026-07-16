import { useState } from "react";
import { ALT_STATE_ORDER, type AltStateId } from "../../../../app/flow";
import type { V2Route } from "../../../routes/v2Routes";
import { useV2I18n } from "../../../i18n";
import { useV2Session } from "../../../state/V2SessionProvider";
import { V2Button, V2Card } from "../../../components/primitives";

export function AltStatesScreen() {
  const { t, locale } = useV2I18n();
  const { dispatch } = useV2Session();
  const [selected, setSelected] = useState<AltStateId>(ALT_STATE_ORDER[0]);
  const stateCopy = t.alt[selected];

  return (
    <div className="v2-theme v2-site-theme v2-grid-bg v2-shell v2-product" lang={locale}>
      <main id="v2-alt-main" className="v2-product-main">
        <h1 className="v2-product-title">{t.alt.catalogTitle}</h1>
        <div className="v2-alt-tabs" role="tablist" aria-label={t.alt.catalogTitle}>
          {ALT_STATE_ORDER.map((id) => (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={selected === id}
              className="v2-segmented__btn"
              onClick={() => setSelected(id)}
            >
              {t.alt[id].title}
            </button>
          ))}
        </div>
        <section role="tabpanel" className="v2-alt-panel">
          <V2Card>
            <span className="v2-badge">{stateCopy.badge}</span>
            <h2>{stateCopy.title}</h2>
            <p>{stateCopy.body}</p>
            <V2Button
              variant="primary"
              onClick={() => {
                const recovery: Partial<Record<AltStateId, V2Route>> = {
                  unsupported_url: "TRY_INPUT",
                  insufficient_evidence: "TRY_SCOPE",
                  low_confidence: "TRY_FINDING",
                  export_rejected: "WS_DATA",
                  read_error: "WS_AUDITS",
                  recommendation_rejected: "WS_FINDINGS",
                  ambiguous_outcome: "WS_HISTORY",
                };
                dispatch({ type: "SET_ROUTE", route: recovery[selected] ?? "WS_OVERVIEW" });
              }}
            >
              {stateCopy.recovery}
            </V2Button>
          </V2Card>
        </section>
        <V2Button variant="ghost" onClick={() => dispatch({ type: "SET_ROUTE", route: "TRY_RESULTS" })}>
          {t.nav.back}
        </V2Button>
      </main>
    </div>
  );
}
