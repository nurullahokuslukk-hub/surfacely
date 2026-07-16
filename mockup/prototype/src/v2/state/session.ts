import type { Locale } from "../../i18n";
import type { V2Route } from "../routes/v2Routes";
import {
  findings,
  INITIAL_DECISIONS,
  INITIAL_EXPORT_SELECTION,
  type Decisions,
  type DecisionKind,
  type ExportScenario,
  type ExportSelection,
  type Finding,
  type FindingId,
} from "../data/v1Adapter";

export type FindingsView = "list" | "board";
export type ProjectMode = "published" | "prelaunch";
export type DataPanel = "controls" | "api";
export type DemoProjectId = "speaksprint" | "orbitkit" | "nimbus";
export type IndiaStage = "prelaunch" | "beta" | "published";
export type IndiaPlatform = "android" | "web" | "ios" | "other";
export type IndiaSurface =
  | "landing"
  | "play"
  | "screenshot"
  | "readme";

/**
 * Single typed V2 session state (V2_BUILD_PLAN §6 + 92 contract).
 * Decisions / findings / export reuse V1 central types via adapter.
 * `auditGroupExpanded` is rail disclosure only — not the WS_AUDITS route.
 */
export interface V2SessionState {
  route: V2Route;
  locale: Locale;
  reduceMotion: boolean;
  projectMode: ProjectMode;
  projectInput: string;
  auditScope: Record<string, boolean>;
  analysisComplete: boolean;
  findings: readonly Finding[];
  decisions: Decisions;
  selectedFindingId: FindingId | null;
  findingsView: FindingsView;
  /** Rail disclosure ONLY — not WS_AUDITS route. */
  auditGroupExpanded: boolean;
  exportSelection: ExportSelection;
  exportScenario: ExportScenario;
  /** true after TRY_FINDING opened ≥1 */
  hasSeenFirstValue: boolean;
  /** WS_DATA sub-panel — controls vs synthetic Developer API */
  dataPanel: DataPanel;
  /** Active synthetic project in workspace (multi-project console) */
  activeProjectId: DemoProjectId;
  /** India validation inputs (market=in only; local/synthetic) */
  indiaStage: IndiaStage | null;
  indiaPlatform: IndiaPlatform | null;
  indiaSurfaces: readonly IndiaSurface[];
}

export type V2SessionAction =
  | { type: "SET_ROUTE"; route: V2Route }
  | { type: "SET_FINDINGS_VIEW"; view: FindingsView }
  | { type: "SET_AUDIT_GROUP_EXPANDED"; expanded: boolean }
  | { type: "SELECT_FINDING"; id: FindingId | null }
  | { type: "MARK_FIRST_VALUE_SEEN" }
  | { type: "SYNC_PREFS"; locale: Locale; reduceMotion: boolean }
  | { type: "SET_PROJECT_MODE"; mode: ProjectMode }
  | { type: "SET_PROJECT_INPUT"; value: string }
  | { type: "SET_AUDIT_SCOPE"; scope: Record<string, boolean> }
  | { type: "SET_ANALYSIS_COMPLETE"; complete: boolean }
  | { type: "SET_DECISION"; id: FindingId; decision: DecisionKind | null }
  | { type: "SET_EXPORT_SELECTION"; selection: ExportSelection }
  | { type: "SET_EXPORT_SCENARIO"; scenario: ExportScenario }
  | { type: "SET_DATA_PANEL"; panel: DataPanel }
  | { type: "SET_ACTIVE_PROJECT"; id: DemoProjectId }
  | { type: "SET_INDIA_STAGE"; stage: IndiaStage }
  | { type: "SET_INDIA_PLATFORM"; platform: IndiaPlatform }
  | { type: "TOGGLE_INDIA_SURFACE"; surface: IndiaSurface }
  | { type: "RESET_DEMO" };

export function createInitialV2SessionState(
  prefs: { locale: Locale; reduceMotion: boolean },
): V2SessionState {
  return {
    route: "SITE_HOME",
    locale: prefs.locale,
    reduceMotion: prefs.reduceMotion,
    projectMode: "published",
    projectInput: "",
    auditScope: {
      listing_snapshot: true,
      audience_promise: false,
    },
    analysisComplete: false,
    findings: findings,
    decisions: { ...INITIAL_DECISIONS },
    selectedFindingId: null,
    findingsView: "list",
    auditGroupExpanded: false,
    exportSelection: { ...INITIAL_EXPORT_SELECTION },
    exportScenario: "normal",
    hasSeenFirstValue: false,
    dataPanel: "controls",
    activeProjectId: "speaksprint",
    indiaStage: null,
    indiaPlatform: null,
    indiaSurfaces: [],
  };
}

function ephemeralReset(state: V2SessionState): V2SessionState {
  const fresh = createInitialV2SessionState({
    locale: state.locale,
    reduceMotion: state.reduceMotion,
  });
  return {
    ...fresh,
    locale: state.locale,
    reduceMotion: state.reduceMotion,
  };
}

export function v2SessionReducer(
  state: V2SessionState,
  action: V2SessionAction,
): V2SessionState {
  switch (action.type) {
    case "SET_ROUTE": {
      const next: V2SessionState = { ...state, route: action.route };
      if (action.route === "TRY_FINDING") {
        next.hasSeenFirstValue = true;
      }
      return next;
    }
    case "SET_FINDINGS_VIEW":
      return { ...state, findingsView: action.view };
    case "SET_AUDIT_GROUP_EXPANDED":
      return { ...state, auditGroupExpanded: action.expanded };
    case "SELECT_FINDING":
      return { ...state, selectedFindingId: action.id };
    case "MARK_FIRST_VALUE_SEEN":
      return { ...state, hasSeenFirstValue: true };
    case "SYNC_PREFS":
      return {
        ...state,
        locale: action.locale,
        reduceMotion: action.reduceMotion,
      };
    case "SET_PROJECT_MODE":
      return { ...state, projectMode: action.mode };
    case "SET_PROJECT_INPUT":
      return { ...state, projectInput: action.value };
    case "SET_AUDIT_SCOPE":
      return { ...state, auditScope: { ...action.scope } };
    case "SET_ANALYSIS_COMPLETE":
      return { ...state, analysisComplete: action.complete };
    case "SET_DECISION":
      return {
        ...state,
        decisions: { ...state.decisions, [action.id]: action.decision },
      };
    case "SET_EXPORT_SELECTION":
      return { ...state, exportSelection: { ...action.selection } };
    case "SET_EXPORT_SCENARIO":
      return { ...state, exportScenario: action.scenario };
    case "SET_DATA_PANEL":
      return { ...state, dataPanel: action.panel };
    case "SET_ACTIVE_PROJECT":
      return { ...state, activeProjectId: action.id };
    case "SET_INDIA_STAGE":
      return { ...state, indiaStage: action.stage };
    case "SET_INDIA_PLATFORM":
      return { ...state, indiaPlatform: action.platform };
    case "TOGGLE_INDIA_SURFACE": {
      const set = new Set(state.indiaSurfaces);
      if (set.has(action.surface)) set.delete(action.surface);
      else if (set.size < 3) set.add(action.surface);
      return { ...state, indiaSurfaces: [...set] };
    }
    case "RESET_DEMO":
      return ephemeralReset(state);
    default: {
      const _exhaustive: never = action;
      void _exhaustive;
      return state;
    }
  }
}
