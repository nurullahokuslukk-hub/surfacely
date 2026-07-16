import { useId, useState } from "react";
import { useI18n } from "../i18n";
import type { DecisionKind, FindingId } from "../data";
import { FlowNav, DecisionBadge } from "../components";

// M07 — Decision. Accept, Edit, Reject or Decide later. Edit reveals an inline
// editable copy of the recommendation (local UI state only — nothing is
// persisted). Recording any decision returns to M05, where the card reflects it.
export function M07Decision({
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
  onDecide: (kind: DecisionKind) => void;
}) {
  const { t } = useI18n();
  const copy = t.findings[findingId];
  const editId = useId();
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState<string | null>(null);

  const shownRecommendation = draft ?? copy.recommendation;

  const actions: { kind: DecisionKind; label: string; variant: "primary" | "secondary" | "ghost" }[] = [
    { kind: "accept", label: t.m07.accept, variant: "primary" },
    { kind: "edit", label: t.m07.edit, variant: "secondary" },
    { kind: "reject", label: t.m07.reject, variant: "secondary" },
    { kind: "defer", label: t.m07.defer, variant: "ghost" },
  ];

  return (
    <main className="screen" id="main-content">
      <FlowNav step={step} onBack={onBack} />

      <div className="detail-head">
        <span className="finding-card__id">{findingId}</span>
        <DecisionBadge decision={decision} />
      </div>
      <h1 className="screen__title">{copy.title}</h1>

      <section className="recommendation">
        <p className="detail-section__label">{t.m07.recommendationLabel}</p>
        {editing ? (
          <>
            <label className="sr-only" htmlFor={editId}>
              {t.m07.editLabel}
            </label>
            <textarea
              id={editId}
              className="field__input field__textarea"
              rows={4}
              value={shownRecommendation}
              onChange={(event) => setDraft(event.target.value)}
            />
            <div className="cta-row">
              <button type="button" className="btn btn--primary" onClick={() => onDecide("edit")}>
                {t.m07.saveEdit}
              </button>
              <button
                type="button"
                className="btn btn--ghost"
                onClick={() => {
                  setEditing(false);
                  setDraft(null);
                }}
              >
                {t.m07.cancelEdit}
              </button>
            </div>
          </>
        ) : (
          <p className="recommendation__text">{shownRecommendation}</p>
        )}
      </section>

      {!editing && (
        <>
          <p className="screen__lede">{t.m07.prompt}</p>
          <div className="decision-actions">
            {actions.map((action) => (
              <button
                key={action.kind}
                type="button"
                className={`btn btn--${action.variant}`}
                onClick={() => (action.kind === "edit" ? setEditing(true) : onDecide(action.kind))}
              >
                {action.label}
              </button>
            ))}
          </div>
        </>
      )}
    </main>
  );
}
