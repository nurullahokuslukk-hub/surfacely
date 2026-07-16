import { useI18n } from "../../../../i18n";
import { useV2I18n } from "../../../i18n";
import { useV2Session } from "../../../state/V2SessionProvider";
import { V2FindingDetailSections } from "../../../components/FindingDetail";
import { V2Button } from "../../../components/primitives";

export function FindingScreen() {
  const { t } = useV2I18n();
  const { t: v1 } = useI18n();
  const { state, dispatch } = useV2Session();
  const findingId = state.selectedFindingId ?? state.findings[0].id;

  return (
    <>
      <h1 className="v2-ws-title">{v1.findings[findingId].title}</h1>
      <V2FindingDetailSections
        findingId={findingId}
        decision={state.decisions[findingId]}
        onDecision={(kind) => dispatch({ type: "SET_DECISION", id: findingId, decision: kind })}
      />
      <V2Button variant="ghost" onClick={() => dispatch({ type: "SET_ROUTE", route: "WS_FINDINGS" })}>
        {t.try.finding.back}
      </V2Button>
    </>
  );
}
