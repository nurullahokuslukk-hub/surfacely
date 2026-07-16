import { useI18n } from "../i18n";
import { getFinding, type DecisionKind, type FindingId } from "../data";
import { FlowNav, DecisionBadge, SyntheticMetaLine } from "../components";

// M06 — Finding detail. Observation, Evidence, Interpretation, Confidence
// reason, Recommendation and What-is-missing are kept as six separate fields.
// The open finding is driven by props (flow state), so switching language here
// preserves which finding is shown.
export function M06FindingDetail({
  step,
  onBack,
  findingId,
  decision,
  onDecide,
}: {
  step: number;
  onBack: () => void;
  findingId: FindingId;
  decision: DecisionKind | null;
  onDecide: () => void;
}) {
  const { t } = useI18n();
  const finding = getFinding(findingId);
  const copy = t.findings[findingId];
  const confidenceLevel =
    finding.confidence === "high" ? t.m06.confidenceHigh : t.m06.confidenceMedium;

  return (
    <main className="screen" id="main-content">
      <FlowNav step={step} onBack={onBack} />

      <div className="detail-head">
        <span className="finding-card__id">{findingId}</span>
        <DecisionBadge decision={decision} />
      </div>
      <h1 className="screen__title">{copy.title}</h1>

      <dl className="detail-sections">
        <div className="detail-section">
          <dt className="detail-section__label">{t.m06.sectionObservation}</dt>
          <dd className="detail-section__value">{copy.observation}</dd>
        </div>
        <div className="detail-section">
          <dt className="detail-section__label">{t.m06.sectionEvidence}</dt>
          <dd className="detail-section__value">{copy.evidence}</dd>
        </div>
        <div className="detail-section">
          <dt className="detail-section__label">{t.m06.sectionInterpretation}</dt>
          <dd className="detail-section__value">{copy.interpretation}</dd>
        </div>
        <div className="detail-section">
          <dt className="detail-section__label">{t.m06.sectionConfidence}</dt>
          <dd className="detail-section__value">
            <span className="confidence-level">{confidenceLevel}</span>
            <span>{copy.confidenceReason}</span>
          </dd>
        </div>
        <div className="detail-section">
          <dt className="detail-section__label">{t.m06.sectionRecommendation}</dt>
          <dd className="detail-section__value">{copy.recommendation}</dd>
        </div>
        <div className="detail-section detail-section--missing">
          <dt className="detail-section__label">{t.m06.sectionMissing}</dt>
          <dd className="detail-section__value">{copy.missing}</dd>
        </div>
      </dl>

      <SyntheticMetaLine meta={finding} />

      <div className="cta-row">
        <button type="button" className="btn btn--primary" onClick={onDecide}>
          {t.m06.decideCta}
        </button>
      </div>
    </main>
  );
}
