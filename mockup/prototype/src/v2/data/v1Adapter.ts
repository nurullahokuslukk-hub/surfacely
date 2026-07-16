/**
 * Thin adapter: V2 reuses V1 central finding / decision / export types.
 * No parallel finding model and no fixture duplication.
 */
import type { FindingFixture } from "../../data";

export type Finding = FindingFixture;

export {
  findings,
  getFinding,
  type FindingFixture,
  type FindingId,
  type DecisionKind,
  type ExportDataTypeId,
} from "../../data";

export {
  INITIAL_DECISIONS,
  INITIAL_EXPORT_SELECTION,
  type Decisions,
  type ExportSelection,
  type ExportScenario,
} from "../../app/flow";
