import { useI18n } from "../i18n";
import type { DecisionKind } from "../data";

// Small status pill showing a finding's current decision. Text is localized;
// `none` covers the not-yet-decided state.
export function DecisionBadge({ decision }: { decision: DecisionKind | null }) {
  const { t } = useI18n();
  const variant = decision ?? "none";
  const label = decision ? t.decision[decision] : t.decision.none;
  return <span className={`decision-badge decision-badge--${variant}`}>{label}</span>;
}
