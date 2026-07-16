import { useI18n } from "../i18n";
import { findings, type FindingId } from "../data";
import { FlowNav, FindingCard } from "../components";
import type { Decisions } from "../app/flow";

// M05 — Audit summary. Exactly three synthetic findings, no total numeric score.
// Each card is clickable and reflects its current decision. From here the user
// can optionally continue into the deep audit (M08) or view the alternative
// states — neither is forced, and the base value is shown first.
export function M05Summary({
  step,
  onBack,
  decisions,
  onOpenFinding,
  onDeepAudit,
  onAltStates,
}: {
  step: number;
  onBack: () => void;
  decisions: Decisions;
  onOpenFinding: (id: FindingId) => void;
  onDeepAudit: () => void;
  onAltStates: () => void;
}) {
  const { t } = useI18n();

  return (
    <main className="screen" id="main-content">
      <FlowNav step={step} onBack={onBack} />
      <h1 className="screen__title">{t.m05.title}</h1>
      <p className="screen__lede">{t.m05.subtitle}</p>

      <div className="finding-grid">
        {findings.map((finding) => (
          <FindingCard
            key={finding.id}
            finding={finding}
            decision={decisions[finding.id]}
            onOpen={() => onOpenFinding(finding.id)}
          />
        ))}
      </div>

      <p className="score-note">{t.m05.noScoreNote}</p>

      <section className="deep-entry">
        <div className="cta-row">
          <button type="button" className="btn btn--secondary" onClick={onDeepAudit}>
            {t.m05.deepCta}
          </button>
          <button type="button" className="btn btn--ghost" onClick={onAltStates}>
            {t.m05.altCta}
          </button>
        </div>
        <p className="field__note">{t.m05.deepHint}</p>
      </section>
    </main>
  );
}
