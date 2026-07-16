import { useI18n } from "../i18n";
import type { DecisionKind, FindingFixture } from "../data";
import { DecisionBadge } from "./DecisionBadge";

// Clickable audit-summary card. Whole card is a button for a large focus/hit
// target; the accessible name includes the id, title and the open action.
export function FindingCard({
  finding,
  decision,
  onOpen,
}: {
  finding: FindingFixture;
  decision: DecisionKind | null;
  onOpen: () => void;
}) {
  const { t } = useI18n();
  const copy = t.findings[finding.id];
  return (
    <button
      type="button"
      className="finding-card"
      onClick={onOpen}
      aria-label={`${finding.id}: ${copy.title} — ${t.m05.viewDetail}`}
    >
      <span className="finding-card__top">
        <span className="finding-card__id">{finding.id}</span>
        <DecisionBadge decision={decision} />
      </span>
      <span className="finding-card__title">{copy.title}</span>
      <span className="finding-card__cue" aria-hidden="true">
        {t.m05.viewDetail} →
      </span>
    </button>
  );
}
