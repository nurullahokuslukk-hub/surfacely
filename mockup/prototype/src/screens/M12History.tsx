import { useI18n } from "../i18n";
import { findings, type DecisionKind } from "../data";
import { FlowNav } from "../components";
import type { Decisions } from "../app/flow";

// M12 — Optional history. A synthetic snapshot of the decisions after first
// value. Optional and account-free: nothing here requires sign-in, and any
// time/sync value is an illustrative visual example only.
export function M12History({
  onBack,
  decisions,
}: {
  onBack: () => void;
  decisions: Decisions;
}) {
  const { t } = useI18n();

  const decisionLabel = (kind: DecisionKind | null) =>
    kind ? t.decision[kind] : t.decision.none;

  const sessionSummary = findings
    .map((finding) => `${finding.id}: ${decisionLabel(decisions[finding.id])}`)
    .join(" · ");
  const anyDecision = findings.some((finding) => decisions[finding.id] != null);

  // Prior snapshot uses the canonical AUDIT_EXAMPLE outcomes as a synthetic
  // illustrative example (accept / edit / reject).
  const priorSummary = findings
    .map((finding) => `${finding.id}: ${decisionLabel(finding.canonicalDecision)}`)
    .join(" · ");

  return (
    <main className="screen" id="main-content">
      <FlowNav label={t.nav.historyTrack} onBack={onBack} />
      <h1 className="screen__title">{t.m12.title}</h1>
      <p className="screen__lede">{t.m12.lede}</p>

      <p className="synthetic-note">{t.m12.noAccountNote}</p>

      <dl className="history-list">
        <div className="history-row">
          <dt className="history-row__run">{t.m12.thisSession}</dt>
          <dd className="history-row__decisions">
            {anyDecision ? sessionSummary : t.m12.decisionsNone}
          </dd>
        </div>
        <div className="history-row">
          <dt className="history-row__run">{t.m12.priorSnapshot}</dt>
          <dd className="history-row__decisions">{priorSummary}</dd>
        </div>
      </dl>

      <p className="score-note">{t.m12.illustrativeNote}</p>
    </main>
  );
}
