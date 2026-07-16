import type { DecisionKind, ExportDataTypeId, FindingId } from "../data";

// Core (Phase 4) main audit flow.
export type CoreScreenId = "M01" | "M02" | "M03" | "M04" | "M05" | "M06" | "M07";
// Deep (Phase 5) optional audit flow + the alternative-states catalog.
export type DeepScreenId = "M08" | "M09" | "M10" | "M11" | "M12";
export type ScreenId = CoreScreenId | DeepScreenId | "ALT";

// M01 offers the published main CTA and the pre-launch secondary mode.
export type FlowMode = "published" | "prelaunch";

// The core audit is a 7-step track; its numbering is unchanged from Phase 4.
export const TOTAL_STEPS = 7;

export const STEP_OF: Record<CoreScreenId, number> = {
  M01: 1,
  M02: 2,
  M03: 3,
  M04: 4,
  M05: 5,
  M06: 6,
  M07: 7,
};

// The optional deep audit is presented as its own 4-step track (M08–M11) so the
// core M01–M07 step indicator is preserved exactly. M12 is an optional add-on.
export const DEEP_TOTAL = 4;
export const DEEP_STEP_OF: Record<"M08" | "M09" | "M10" | "M11", number> = {
  M08: 1,
  M09: 2,
  M10: 3,
  M11: 4,
};

// Explicit back targets (instead of a history stack) so that going "back" from
// the summary never re-enters the transient M04 processing screen, and the deep
// track walks back through itself before returning to the summary.
export const BACK_TARGET: Record<ScreenId, ScreenId | null> = {
  M01: null,
  M02: "M01",
  M03: "M02",
  M04: "M03",
  M05: "M03",
  M06: "M05",
  M07: "M06",
  M08: "M05",
  M09: "M08",
  M10: "M09",
  M11: "M10",
  M12: "M11",
  ALT: "M05",
};

export type Decisions = Record<FindingId, DecisionKind | null>;

export const INITIAL_DECISIONS: Decisions = {
  "F-001": null,
  "F-002": null,
  "F-003": null,
};

// --- Deep-audit (M08+) ephemeral state -------------------------------------
// All of this is local UI state only; nothing is persisted or sent anywhere.

// Which OPTIONAL export data types the user chose to include. The mandatory
// project-signals bundle is always part of the synthetic export and is not a
// toggle. This selection must survive a mid-flow language change on M08.
export type ExportSelection = Record<ExportDataTypeId, boolean>;

export const INITIAL_EXPORT_SELECTION: ExportSelection = {
  builder_chat_summary: false,
  store_outcome_notes: false,
};

// M08 lets the user preview a normal synthetic read or a *simulated* read error
// (no real file is ever read either way).
export type ExportScenario = "normal" | "read_error";

// M10 outcome states. Default is `not_measured`; the others are illustrative
// qualitative labels only — never a fabricated percentage or metric.
export type OutcomeStatus =
  | "not_measured"
  | "useful"
  | "neutral"
  | "negative"
  | "ambiguous";

// The seven named alternative states, surfaced as an accessible catalog.
export type AltStateId =
  | "unsupported_url"
  | "insufficient_evidence"
  | "low_confidence"
  | "export_rejected"
  | "read_error"
  | "recommendation_rejected"
  | "ambiguous_outcome";

export const ALT_STATE_ORDER: readonly AltStateId[] = [
  "unsupported_url",
  "insufficient_evidence",
  "low_confidence",
  "export_rejected",
  "read_error",
  "recommendation_rejected",
  "ambiguous_outcome",
];
