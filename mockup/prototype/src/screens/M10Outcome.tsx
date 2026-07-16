import { useState } from "react";
import { useI18n } from "../i18n";
import { findings, type FindingId } from "../data";
import { FlowNav, DecisionBadge } from "../components";
import {
  DEEP_STEP_OF,
  DEEP_TOTAL,
  type Decisions,
  type OutcomeStatus,
} from "../app/flow";

const OUTCOME_ORDER: readonly OutcomeStatus[] = [
  "not_measured",
  "useful",
  "neutral",
  "negative",
  "ambiguous",
];

// M10 — Recommendation → applied change → outcome loop. Baseline, recommendation,
// decision, whether the change was applied, and the outcome. Default outcome is
// `not_measured`; the other labels are illustrative qualitative markers only —
// no fabricated percentage or metric — and correlation is not treated as cause.
export function M10Outcome({
  onBack,
  decisions,
  onContinue,
}: {
  onBack: () => void;
  decisions: Decisions;
  onContinue: () => void;
}) {
  const { t } = useI18n();
  const [applied, setApplied] = useState<Record<FindingId, boolean>>({
    "F-001": false,
    "F-002": false,
    "F-003": false,
  });
  const [outcome, setOutcome] = useState<Record<FindingId, OutcomeStatus>>({
    "F-001": "not_measured",
    "F-002": "not_measured",
    "F-003": "not_measured",
  });

  const outcomeLabel: Record<OutcomeStatus, string> = {
    not_measured: t.m10.outcomeNotMeasured,
    useful: t.m10.outcomeUseful,
    neutral: t.m10.outcomeNeutral,
    negative: t.m10.outcomeNegative,
    ambiguous: t.m10.outcomeAmbiguous,
  };

  return (
    <main className="screen" id="main-content">
      <FlowNav
        step={DEEP_STEP_OF.M10}
        total={DEEP_TOTAL}
        label={t.nav.deepTrack}
        onBack={onBack}
      />
      <h1 className="screen__title">{t.m10.title}</h1>
      <p className="screen__lede">{t.m10.lede}</p>

      <div className="outcome-list">
        {findings.map((finding) => {
          const decision = decisions[finding.id];
          const copy = t.findings[finding.id];
          const rejected = decision === "reject";
          const canMeasure = decision === "accept" || decision === "edit";
          const outcomeId = `${finding.id}-outcome`;
          return (
            <section key={finding.id} className="outcome-card">
              <div className="detail-head">
                <span className="finding-card__id">{finding.id}</span>
                <DecisionBadge decision={decision} />
              </div>

              <dl className="outcome-row">
                <div className="outcome-cell">
                  <dt className="detail-section__label">{t.m10.colBaseline}</dt>
                  <dd className="outcome-cell__value">{t.m10.baselineText}</dd>
                </div>
                <div className="outcome-cell">
                  <dt className="detail-section__label">{t.m10.colRecommendation}</dt>
                  <dd className="outcome-cell__value">{copy.recommendation}</dd>
                </div>
                <div className="outcome-cell">
                  <dt className="detail-section__label">{t.m10.colApplied}</dt>
                  <dd className="outcome-cell__value">
                    {rejected ? (
                      <span>{t.m10.appliedNa}</span>
                    ) : (
                      <label className="toggle-inline">
                        <input
                          type="checkbox"
                          className="switch"
                          checked={applied[finding.id]}
                          onChange={(event) =>
                            setApplied((current) => ({
                              ...current,
                              [finding.id]: event.target.checked,
                            }))
                          }
                        />
                        <span>
                          {applied[finding.id] ? t.m10.appliedYes : t.m10.appliedNo}
                        </span>
                      </label>
                    )}
                  </dd>
                </div>
                <div className="outcome-cell">
                  <dt className="detail-section__label" id={outcomeId}>
                    {t.m10.colOutcome}
                  </dt>
                  <dd className="outcome-cell__value">
                    {canMeasure ? (
                      <div className="segmented segmented--wrap" role="group" aria-labelledby={outcomeId}>
                        {OUTCOME_ORDER.map((status) => (
                          <button
                            key={status}
                            type="button"
                            className="segmented__option"
                            aria-pressed={outcome[finding.id] === status}
                            onClick={() =>
                              setOutcome((current) => ({
                                ...current,
                                [finding.id]: status,
                              }))
                            }
                          >
                            {outcomeLabel[status]}
                          </button>
                        ))}
                      </div>
                    ) : (
                      <span>{outcomeLabel.not_measured}</span>
                    )}
                  </dd>
                </div>
              </dl>
            </section>
          );
        })}
      </div>

      <p className="score-note">{t.m10.causationWarning}</p>
      <p className="score-note">{t.m10.illustrativeNote}</p>

      <div className="cta-row">
        <button type="button" className="btn btn--primary" onClick={onContinue}>
          {t.m10.continueCta}
        </button>
      </div>
    </main>
  );
}
