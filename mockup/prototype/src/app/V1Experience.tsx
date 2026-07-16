import { useCallback, useState } from "react";
import type { DecisionKind, ExportDataTypeId, FindingId } from "../data";
import {
  BACK_TARGET,
  INITIAL_DECISIONS,
  INITIAL_EXPORT_SELECTION,
  STEP_OF,
  type Decisions,
  type ExportScenario,
  type ExportSelection,
  type FlowMode,
  type ScreenId,
} from "./flow";
import {
  M01Landing,
  M02ProjectInput,
  M03Scope,
  M04Processing,
  M05Summary,
  M06FindingDetail,
  M07Decision,
  M08DeepExport,
  M09Comparison,
  M10Outcome,
  M11DataControls,
  M12History,
  AltStates,
} from "../screens";

/**
 * V1 experience boundary: M01–M12 (+ ALT) flow preserved as-is.
 * Visual design, copy, and behavior are not redesigned here.
 *
 * All ephemeral flow state lives in this component, which is mounted inside the
 * demo-reset-keyed subtree — so "reset demo" returns to M01, while a locale
 * change (which does not bump the key) preserves the current screen, the open
 * finding, and the deep-audit export selection.
 */
export function V1Experience() {
  const [screen, setScreen] = useState<ScreenId>("M01");
  const [mode, setMode] = useState<FlowMode>("published");
  const [openFindingId, setOpenFindingId] = useState<FindingId | null>(null);
  const [decisions, setDecisions] = useState<Decisions>(INITIAL_DECISIONS);
  // Deep-audit (M08) selection is lifted here so it survives a mid-flow language
  // change (the Flow subtree is not remounted on locale change).
  const [exportSelection, setExportSelection] = useState<ExportSelection>(
    INITIAL_EXPORT_SELECTION,
  );
  const [exportScenario, setExportScenario] = useState<ExportScenario>("normal");

  const goBack = useCallback(() => {
    setScreen((current) => BACK_TARGET[current] ?? current);
  }, []);

  const selectMode = useCallback((next: FlowMode) => {
    setMode(next);
    setScreen("M02");
  }, []);

  const openFinding = useCallback((id: FindingId) => {
    setOpenFindingId(id);
    setScreen("M06");
  }, []);

  const recordDecision = useCallback((id: FindingId, kind: DecisionKind) => {
    setDecisions((current) => ({ ...current, [id]: kind }));
    setScreen("M05");
  }, []);

  const toggleExportType = useCallback((id: ExportDataTypeId) => {
    setExportSelection((current) => ({ ...current, [id]: !current[id] }));
  }, []);

  const goTo = useCallback((next: ScreenId) => () => setScreen(next), []);

  const summary = (
    <M05Summary
      step={STEP_OF.M05}
      onBack={goBack}
      decisions={decisions}
      onOpenFinding={openFinding}
      onDeepAudit={goTo("M08")}
      onAltStates={goTo("ALT")}
    />
  );

  switch (screen) {
    case "M01":
      return <M01Landing onSelectMode={selectMode} />;
    case "M02":
      return (
        <M02ProjectInput
          mode={mode}
          onModeChange={setMode}
          step={STEP_OF.M02}
          onBack={goBack}
          onContinue={goTo("M03")}
        />
      );
    case "M03":
      return <M03Scope step={STEP_OF.M03} onBack={goBack} onRun={goTo("M04")} />;
    case "M04":
      return <M04Processing step={STEP_OF.M04} onBack={goBack} onDone={goTo("M05")} />;
    case "M05":
      return summary;
    case "M06":
      return openFindingId ? (
        <M06FindingDetail
          step={STEP_OF.M06}
          onBack={goBack}
          findingId={openFindingId}
          decision={decisions[openFindingId]}
          onDecide={goTo("M07")}
        />
      ) : (
        summary
      );
    case "M07":
      return openFindingId ? (
        <M07Decision
          step={STEP_OF.M07}
          onBack={goBack}
          findingId={openFindingId}
          decision={decisions[openFindingId]}
          onDecide={(kind) => recordDecision(openFindingId, kind)}
        />
      ) : (
        summary
      );
    case "M08":
      return (
        <M08DeepExport
          onBack={goBack}
          selection={exportSelection}
          onToggle={toggleExportType}
          scenario={exportScenario}
          onScenarioChange={setExportScenario}
          onImport={goTo("M09")}
          onReject={goTo("M05")}
        />
      );
    case "M09":
      return <M09Comparison onBack={goBack} onContinue={goTo("M10")} />;
    case "M10":
      return <M10Outcome onBack={goBack} decisions={decisions} onContinue={goTo("M11")} />;
    case "M11":
      return <M11DataControls onBack={goBack} onHistory={goTo("M12")} />;
    case "M12":
      return <M12History onBack={goBack} decisions={decisions} />;
    case "ALT":
      return <AltStates onBack={goBack} />;
  }
}
