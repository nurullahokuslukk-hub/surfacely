// Typed synthetic fixtures for the main audit flow (Phase 4).
//
// Every object here is derived from the canonical, approved fixtures:
//   - mockup/fixtures/SYNTHETIC_DEMO_PROJECT.md  (UX-DEMO-002)
//   - mockup/fixtures/AUDIT_EXAMPLE.md           (UX-AUD-001)
//
// No product decision, data point or integration is invented. All localized
// prose lives in the i18n dictionaries; this module only holds structural,
// language-neutral fixture values (ids, confidence level, the canonical
// main-path decision, and the English listing kept verbatim as source evidence).
//
// Per 04_CORE_FLOW.md every fixture object carries the three honesty markers
// `synthetic`, `source_type` and `not_real_user_data`.

export interface SyntheticMeta {
  readonly synthetic: true;
  readonly source_type: string;
  readonly not_real_user_data: true;
}

export type FindingId = "F-001" | "F-002" | "F-003";
export type ConfidenceLevel = "medium" | "high";
export type DecisionKind = "accept" | "edit" | "reject" | "defer";

/**
 * Synthetic public listing snapshot. The English strings are kept verbatim as
 * *source evidence* (04_CORE_FLOW.md allows the original English listing to
 * remain as evidence); the surrounding UI chrome is always localized.
 */
export interface ListingSnapshot extends SyntheticMeta {
  readonly name: string;
  readonly subtitle: string;
  readonly shortDescription: string;
}

export interface DemoProject extends SyntheticMeta {
  readonly id: "speaksprint";
  /** Clearly non-real demo link (RFC-2606 example domain); never a live store URL. */
  readonly demoUrl: string;
  readonly listing: ListingSnapshot;
}

export interface FindingFixture extends SyntheticMeta {
  readonly id: FindingId;
  readonly confidence: ConfidenceLevel;
  /** Canonical outcome from AUDIT_EXAMPLE — the intended main-path decision. */
  readonly canonicalDecision: DecisionKind;
}

const listing: ListingSnapshot = {
  synthetic: true,
  source_type: "synthetic_listing_snapshot",
  not_real_user_data: true,
  name: "SpeakSprint: Learn English AI",
  subtitle: "Smart lessons for everyone",
  shortDescription:
    "Improve English with personalized AI lessons, vocabulary tools, progress tracking and daily practice.",
};

export const demoProject: DemoProject = {
  synthetic: true,
  source_type: "synthetic_demo_project",
  not_real_user_data: true,
  id: "speaksprint",
  demoUrl: "https://apps.example.com/app/speaksprint-demo",
  listing,
};

// Order is the audit-summary order (F-001, F-002, F-003).
export const findings: readonly FindingFixture[] = [
  {
    synthetic: true,
    source_type: "synthetic_audit_example",
    not_real_user_data: true,
    id: "F-001",
    confidence: "medium",
    canonicalDecision: "accept",
  },
  {
    synthetic: true,
    source_type: "synthetic_audit_example",
    not_real_user_data: true,
    id: "F-002",
    confidence: "medium",
    canonicalDecision: "edit",
  },
  {
    synthetic: true,
    source_type: "synthetic_audit_example",
    not_real_user_data: true,
    id: "F-003",
    confidence: "high",
    canonicalDecision: "reject",
  },
] as const;

export function getFinding(id: FindingId): FindingFixture {
  const found = findings.find((finding) => finding.id === id);
  if (!found) throw new Error(`Unknown finding id: ${id}`);
  return found;
}

// --- Deep audit (Phase 5) synthetic fixtures --------------------------------
//
// Derived from the canonical, approved fixtures:
//   - mockup/fixtures/SYNTHETIC_FIXTURES.md  (UX-FIX-001)
//   - mockup/fixtures/AUDIT_EXAMPLE.md       (UX-AUD-001)
//
// The export is a *local synthetic selection*: no real file is read, no network
// request is made, no OAuth/API-key/account is involved. English `theme` strings
// are kept verbatim as source evidence (like the listing snapshot) and rendered
// in a lang="en" block; all surrounding UI chrome is localized.

export type EvidenceId = "EV-DEMO-01" | "EV-DEMO-02" | "EV-DEMO-03";

// `frequency` is a synthetic-scenario repeat label, NOT a real statistic
// (SYNTHETIC_FIXTURES.md: "Frequency gerçek istatistik değildir").
export type FrequencyLabel = "repeated_in_demo_export" | "present_in_demo_export";

export interface ExportSignal extends SyntheticMeta {
  readonly id: EvidenceId;
  /** English theme kept verbatim as source evidence. */
  readonly theme: string;
  readonly frequency: FrequencyLabel;
}

export const exportSignals: readonly ExportSignal[] = [
  {
    synthetic: true,
    source_type: "synthetic_export_signal",
    not_real_user_data: true,
    id: "EV-DEMO-01",
    theme: "job interview speaking practice",
    frequency: "repeated_in_demo_export",
  },
  {
    synthetic: true,
    source_type: "synthetic_export_signal",
    not_real_user_data: true,
    id: "EV-DEMO-02",
    theme: "five-minute voice scenarios",
    frequency: "repeated_in_demo_export",
  },
  {
    synthetic: true,
    source_type: "synthetic_export_signal",
    not_real_user_data: true,
    id: "EV-DEMO-03",
    theme: "workplace confidence",
    frequency: "present_in_demo_export",
  },
] as const;

// The single synthetic export "file" the user selects on M08. The name is a
// fixture value shown verbatim and is never a path to a real file on disk.
export interface DemoExport extends SyntheticMeta {
  readonly fileName: string;
  readonly signals: readonly ExportSignal[];
}

export const demoExport: DemoExport = {
  synthetic: true,
  source_type: "synthetic_project_export",
  not_real_user_data: true,
  fileName: "speaksprint-demo-project-export.zip",
  signals: exportSignals,
};

// Optional data types the user can choose to include in the deep audit. The
// mandatory project-signals bundle is always part of the export and is not
// listed here (it is not a toggle). Labels/hints live in the i18n dictionaries.
export type ExportDataTypeId = "builder_chat_summary" | "store_outcome_notes";

export const optionalExportDataTypes: readonly ExportDataTypeId[] = [
  "builder_chat_summary",
  "store_outcome_notes",
];

// The signal that corroborates F-003 once the export context is added — this is
// why F-003's confidence rises from a listing-only hypothesis to "high" (still
// synthetic; explicitly not real-world validation).
export const F003_CORROBORATING_SIGNAL: EvidenceId = "EV-DEMO-02";
