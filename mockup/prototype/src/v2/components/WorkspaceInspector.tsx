import { useState } from "react";
import { useI18n } from "../../i18n";
import { useV2I18n } from "../i18n";
import { useV2Session } from "../state/V2SessionProvider";
import { getFinding } from "../data/v1Adapter";
import { V2FindingDetailSections } from "./FindingDetail";
import { V2Button, V2Card, V2InlineNotice, V2InspectorShell } from "./primitives";

type AiAction =
  | "summarizeEvidence"
  | "simplifyFinding"
  | "compareEvidence"
  | "showBasis"
  | "nextCheck";

const AI_ACTIONS: readonly AiAction[] = [
  "summarizeEvidence",
  "simplifyFinding",
  "compareEvidence",
  "showBasis",
  "nextCheck",
];

const AI_RESULT_KEYS: Record<
  AiAction,
  | "resultSummarizeEvidence"
  | "resultSimplifyFinding"
  | "resultCompareEvidence"
  | "resultShowBasis"
  | "resultNextCheck"
> = {
  summarizeEvidence: "resultSummarizeEvidence",
  simplifyFinding: "resultSimplifyFinding",
  compareEvidence: "resultCompareEvidence",
  showBasis: "resultShowBasis",
  nextCheck: "resultNextCheck",
};

export function V2WorkspaceInspector() {
  const { t } = useV2I18n();
  const { t: v1 } = useI18n();
  const { state, dispatch } = useV2Session();
  const findingId = state.selectedFindingId;
  const [aiAction, setAiAction] = useState<AiAction | null>(null);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiResult, setAiResult] = useState<string | null>(null);

  if (!findingId) return null;

  const runAi = (action: AiAction) => {
    setAiAction(action);
    setAiLoading(true);
    setAiResult(null);
    const delay = state.reduceMotion ? 0 : 600;
    window.setTimeout(() => {
      setAiLoading(false);
      setAiResult(t.ai[AI_RESULT_KEYS[action]]);
    }, delay);
  };

  const close = () => {
    dispatch({ type: "SELECT_FINDING", id: null });
    setAiResult(null);
    setAiAction(null);
  };

  const finding = getFinding(findingId);

  return (
    <V2InspectorShell label={t.inspector.title}>
      <div className="v2-inspector-head">
        <h2 className="v2-inspector-head__title">{t.inspector.title}</h2>
        <V2Button variant="ghost" onClick={close}>
          {t.inspector.close}
        </V2Button>
      </div>

      <h3 className="v2-inspector-finding-title">{v1.findings[findingId].title}</h3>
      <span className="v2-sr-only" lang="en">
        {findingId}
      </span>

      <V2FindingDetailSections
        findingId={findingId}
        decision={state.decisions[findingId]}
        showActions={false}
        onDecision={() => {
          /* AI inspector never changes decisions */
        }}
      />

      <V2Card className="v2-ai-panel">
        <p className="v2-ai-panel__badge">{t.ai.badge}</p>
        <h3 className="v2-ai-panel__title">{t.ai.title}</h3>
        <p className="v2-field__hint">{t.ai.cannotDecide}</p>
        <div className="v2-ai-actions" role="group" aria-label={t.ai.title}>
          {AI_ACTIONS.map((action) => (
            <V2Button
              key={action}
              variant={aiAction === action ? "primary" : "secondary"}
              onClick={() => runAi(action)}
              disabled={aiLoading}
            >
              {t.ai[action]}
            </V2Button>
          ))}
        </div>
        {aiLoading ? (
          <p role="status" aria-live="polite">
            {t.ai.loading}
          </p>
        ) : null}
        {aiResult ? (
          <div className="v2-ai-result" role="status" data-testid="v2-ai-result">
            <p className="v2-ai-result__label">{t.ai.resultLabel}</p>
            <p>{aiResult}</p>
            <p className="v2-field__hint">
              {t.ai.tiedTo}: <span lang="en">EV-DEMO-01, EV-DEMO-02</span>
            </p>
            <p className="v2-field__hint">{t.ai.noRealAction}</p>
          </div>
        ) : null}
        <V2InlineNotice>{t.ai.userDecisionRequired}</V2InlineNotice>
      </V2Card>

      <p className="v2-field__hint" lang="en">
        {finding.source_type}
      </p>
    </V2InspectorShell>
  );
}
