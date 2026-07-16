import { useState } from "react";
import { useI18n } from "../i18n";
import { FlowNav } from "../components";
import { ALT_STATE_ORDER, type AltStateId } from "../app/flow";

// Alternative-states catalog. Every named edge case (unsupported URL,
// insufficient evidence, low confidence, export rejection, simulated read error,
// recommendation rejection, ambiguous outcome) is reachable here in both
// locales. Each preview is an honest synthetic snapshot — notably, the
// insufficient-evidence state never fabricates a result.
export function AltStates({ onBack }: { onBack: () => void }) {
  const { t } = useI18n();
  const [selected, setSelected] = useState<AltStateId>(ALT_STATE_ORDER[0]);
  const state = t.alt.states[selected];

  return (
    <main className="screen" id="main-content">
      <FlowNav label={t.nav.altTrack} onBack={onBack} />
      <h1 className="screen__title">{t.alt.title}</h1>
      <p className="screen__lede">{t.alt.lede}</p>

      <div className="alt-tabs" role="tablist" aria-label={t.alt.title}>
        {ALT_STATE_ORDER.map((id) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={selected === id}
            className="alt-tab"
            onClick={() => setSelected(id)}
          >
            {t.alt.states[id].label}
          </button>
        ))}
      </div>

      <section className="detail-section" role="tabpanel">
        <div className="detail-head">
          <span className="meta-line__tag">{t.alt.previewTag}</span>
        </div>
        <h2 className="alt-panel__title">{state.label}</h2>
        <p className="detail-section__value">{state.body}</p>
      </section>
    </main>
  );
}
