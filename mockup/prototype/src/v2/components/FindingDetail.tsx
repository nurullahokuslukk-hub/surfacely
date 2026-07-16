import { useId, useState } from "react";
import { useI18n } from "../../i18n";
import { useV2I18n } from "../i18n";
import { getFinding, type DecisionKind, type FindingId } from "../data/v1Adapter";
import { V2Button, V2InlineNotice, V2SyntheticLabel } from "./primitives";
import { V2DecisionBadge } from "./DecisionBadge";

interface FindingDetailSectionsProps {
  findingId: FindingId;
  decision: DecisionKind | null;
  onDecision: (kind: DecisionKind) => void;
  showActions?: boolean;
}

/** Shared finding detail — observation through missing + decision actions. */
export function V2FindingDetailSections({
  findingId,
  decision,
  onDecision,
  showActions = true,
}: FindingDetailSectionsProps) {
  const { t: v2 } = useV2I18n();
  const { t } = useI18n();
  const finding = getFinding(findingId);
  const copy = t.findings[findingId];
  const editId = useId();
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState<string | null>(null);
  const [savedNotice, setSavedNotice] = useState(false);

  const shownRecommendation = draft ?? copy.recommendation;

  const handleDecision = (kind: DecisionKind) => {
    if (kind === "edit" && !editing) {
      setEditing(true);
      return;
    }
    onDecision(kind);
    setSavedNotice(true);
    setEditing(false);
  };

  return (
    <>
      <div className="v2-finding-head">
        <span className="v2-finding-head__id" lang="en">
          {findingId}
        </span>
        <V2DecisionBadge decision={decision} />
      </div>

      <p className="v2-engine-chain" aria-label={v2.try.finding.engineChain}>
        <span className="v2-engine-chain__node">{v2.try.finding.nodeEvidence}</span>
        <span className="v2-engine-chain__node">{v2.try.finding.nodeObservation}</span>
        <span className="v2-engine-chain__node">{v2.try.finding.nodeInference}</span>
        <span className="v2-engine-chain__node">{v2.try.finding.nodeFinding}</span>
        <span className="v2-engine-chain__node">{v2.try.finding.nodeRecommendation}</span>
        <span className="v2-engine-chain__node">{v2.try.finding.nodeDecision}</span>
      </p>

      <dl className="v2-detail-sections">
        <div className="v2-detail-section">
          <dt>{v2.try.finding.observation}</dt>
          <dd>{copy.observation}</dd>
        </div>
        <div className="v2-detail-section">
          <dt>{v2.try.finding.evidence}</dt>
          <dd>{copy.evidence}</dd>
        </div>
        <div className="v2-detail-section">
          <dt>{v2.try.finding.interpretation}</dt>
          <dd>{copy.interpretation}</dd>
        </div>
        <div className="v2-detail-section">
          <dt>{v2.try.finding.confidence}</dt>
          <dd>{copy.confidenceReason}</dd>
        </div>
        <div className="v2-detail-section">
          <dt>{v2.try.finding.recommendation}</dt>
          <dd>
            {editing ? (
              <>
                <label className="v2-sr-only" htmlFor={editId}>
                  {v2.try.finding.edit}
                </label>
                <textarea
                  id={editId}
                  className="v2-field__input v2-field__textarea"
                  rows={4}
                  value={shownRecommendation}
                  onChange={(e) => setDraft(e.target.value)}
                />
                <div className="v2-action-row">
                  <V2Button variant="primary" onClick={() => handleDecision("edit")}>
                    {v2.try.finding.edit}
                  </V2Button>
                  <V2Button
                    variant="ghost"
                    onClick={() => {
                      setEditing(false);
                      setDraft(null);
                    }}
                  >
                    {v2.ws.data.cancel}
                  </V2Button>
                </div>
              </>
            ) : (
              shownRecommendation
            )}
          </dd>
        </div>
        <div className="v2-detail-section v2-detail-section--missing">
          <dt>{v2.try.finding.missing}</dt>
          <dd>{copy.missing}</dd>
        </div>
      </dl>

      <V2SyntheticLabel>
        {v2.common.synthetic} · {finding.source_type}
      </V2SyntheticLabel>

      {showActions ? (
        <section className="v2-finding-decide" aria-labelledby="v2-decide-prompt">
          <h2 id="v2-decide-prompt" className="v2-finding-decide__title">
            {v2.try.finding.decidePrompt}
          </h2>
          <div className="v2-action-row" role="group" aria-label={v2.try.finding.decidePrompt}>
            <V2Button variant="primary" onClick={() => handleDecision("accept")}>
              {v2.try.finding.accept}
            </V2Button>
            <V2Button variant="secondary" onClick={() => handleDecision("edit")}>
              {v2.try.finding.edit}
            </V2Button>
            <V2Button variant="secondary" onClick={() => handleDecision("reject")}>
              {v2.try.finding.reject}
            </V2Button>
            <V2Button variant="ghost" onClick={() => handleDecision("defer")}>
              {v2.try.finding.later}
            </V2Button>
          </div>
        </section>
      ) : null}

      {savedNotice ? (
        <V2InlineNotice tone="success">{v2.try.finding.decisionSaved}</V2InlineNotice>
      ) : null}
    </>
  );
}
