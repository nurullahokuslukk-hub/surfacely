import { useI18n } from "../../../../i18n";
import { useV2I18n } from "../../../i18n";
import { useV2Session } from "../../../state/V2SessionProvider";
import { V2DecisionBadge } from "../../../components/DecisionBadge";
import { V2Card, V2EmptyState } from "../../../components/primitives";

export function HistoryScreen() {
  const { t } = useV2I18n();
  const { t: v1 } = useI18n();
  const { state } = useV2Session();
  const sessionDecisions = state.findings.filter((f) => state.decisions[f.id]);

  return (
    <>
      <h1 className="v2-ws-title">{t.ws.history.title}</h1>
      <p className="v2-field__hint">{t.ws.history.correlationNote}</p>
      <h2>{t.ws.history.sessionSection}</h2>
      {sessionDecisions.length === 0 ? (
        <V2EmptyState message={t.ws.history.empty} />
      ) : (
        <ul>
          {sessionDecisions.map((f) => (
            <li key={f.id}>
              <span lang="en">{f.id}</span> — {v1.findings[f.id].title} —{" "}
              <V2DecisionBadge decision={state.decisions[f.id]} />
            </li>
          ))}
        </ul>
      )}
      <h2>{t.ws.history.priorSection}</h2>
      <p>{t.ws.history.priorLabel}</p>
      <V2Card>
        <p>{t.common.synthetic} · {t.common.exampleOnly}</p>
      </V2Card>
    </>
  );
}
