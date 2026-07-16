import { useI18n } from "../i18n";
import { exportSignals, F003_CORROBORATING_SIGNAL } from "../data";
import { FlowNav, SyntheticMetaLine } from "../components";
import { DEEP_STEP_OF, DEEP_TOTAL } from "../app/flow";

// M09 — Before/after evidence comparison. Shows EV-DEMO-01/02/03 (synthetic,
// English theme kept verbatim as source evidence) and explains why F-003's
// confidence rose once the export context corroborated it — explicitly NOT a
// real-world validation.
export function M09Comparison({
  onBack,
  onContinue,
}: {
  onBack: () => void;
  onContinue: () => void;
}) {
  const { t } = useI18n();

  return (
    <main className="screen" id="main-content">
      <FlowNav
        step={DEEP_STEP_OF.M09}
        total={DEEP_TOTAL}
        label={t.nav.deepTrack}
        onBack={onBack}
      />
      <h1 className="screen__title">{t.m09.title}</h1>
      <p className="screen__lede">{t.m09.lede}</p>

      <div className="ba-grid">
        <section className="ba-col">
          <p className="detail-section__label">{t.m09.beforeLabel}</p>
          <p className="ba-col__value">{t.m09.f003Before}</p>
        </section>
        <section className="ba-col ba-col--after">
          <p className="detail-section__label">{t.m09.afterLabel}</p>
          <p className="ba-col__value">{t.m09.f003After}</p>
        </section>
      </div>

      <section className="evidence-card">
        <p className="evidence-card__label">{t.m09.signalsLabel}</p>
        <ul className="signal-list" lang="en">
          {exportSignals.map((signal) => {
            const freq =
              signal.frequency === "repeated_in_demo_export"
                ? t.m09.freqRepeated
                : t.m09.freqPresent;
            const highlight = signal.id === F003_CORROBORATING_SIGNAL;
            return (
              <li
                key={signal.id}
                className={`signal-list__item${highlight ? " signal-list__item--key" : ""}`}
              >
                <span className="finding-card__id">{signal.id}</span>
                <span className="signal-list__theme">{signal.theme}</span>
                <span className="signal-list__freq" lang={t.meta.langTag}>
                  {freq}
                </span>
              </li>
            );
          })}
        </ul>
        <SyntheticMetaLine meta={exportSignals[0]} />
      </section>

      <section className="detail-section">
        <p className="detail-section__label">{t.m09.f003Title}</p>
        <p className="detail-section__value">
          <span className="confidence-level">{t.m09.f003Delta}</span>
        </p>
        <p className="field__note">{t.m09.notRealWorld}</p>
      </section>

      <div className="cta-row">
        <button type="button" className="btn btn--primary" onClick={onContinue}>
          {t.m09.continueCta}
        </button>
      </div>
    </main>
  );
}
