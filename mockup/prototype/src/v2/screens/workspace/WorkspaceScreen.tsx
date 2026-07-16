import { useV2Session } from "../../state/V2SessionProvider";
import { WorkspaceShell } from "./WorkspaceShell";
import { AltStatesScreen } from "./screens/AltStatesScreen";
import { OverviewScreen } from "./screens/OverviewScreen";
import { AuditsScreen } from "./screens/AuditsScreen";
import { FindingsScreen } from "./screens/FindingsScreen";
import { FindingScreen } from "./screens/FindingScreen";
import { EvidenceScreen } from "./screens/EvidenceScreen";
import { HistoryScreen } from "./screens/HistoryScreen";
import { DataScreen } from "./screens/DataScreen";

export function WorkspaceScreen() {
  const { state } = useV2Session();

  if (state.route === "ALT_STATES") {
    return <AltStatesScreen />;
  }

  const canvas = (() => {
    switch (state.route) {
      case "WS_OVERVIEW":
        return <OverviewScreen />;
      case "WS_AUDITS":
        return <AuditsScreen />;
      case "WS_FINDINGS":
        return <FindingsScreen />;
      case "WS_FINDING":
        return <FindingScreen />;
      case "WS_EVIDENCE":
        return <EvidenceScreen />;
      case "WS_HISTORY":
        return <HistoryScreen />;
      case "WS_DATA":
        return <DataScreen />;
      default:
        return <OverviewScreen />;
    }
  })();

  return <WorkspaceShell>{canvas}</WorkspaceShell>;
}
