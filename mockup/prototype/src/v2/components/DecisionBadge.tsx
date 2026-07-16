import { useI18n } from "../../i18n";
import type { DecisionKind } from "../data/v1Adapter";
import { V2Badge } from "./primitives";

const TONE: Record<DecisionKind, "success" | "warning" | "info" | "default"> = {
  accept: "success",
  edit: "info",
  reject: "warning",
  defer: "default",
};

export function V2DecisionBadge({ decision }: { decision: DecisionKind | null }) {
  const { t } = useI18n();
  const label = decision ? t.decision[decision] : t.decision.none;
  const tone = decision ? TONE[decision] : "default";
  return <V2Badge tone={tone}>{label}</V2Badge>;
}
