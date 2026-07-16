import type { DemoProjectId } from "../../state/session";

export const MARK_URL = "/brand/surfacely-mark.png";

export const RAIL_ROUTES = [
  { id: "WS_OVERVIEW" as const, labelKey: "overview" as const, icon: "overview" as const },
  { id: "WS_FINDINGS" as const, labelKey: "findings" as const, icon: "findings" as const },
  { id: "WS_EVIDENCE" as const, labelKey: "evidence" as const, icon: "evidence" as const },
  { id: "WS_HISTORY" as const, labelKey: "history" as const, icon: "history" as const },
  { id: "WS_DATA" as const, labelKey: "data" as const, icon: "data" as const },
  { id: "WS_AUDITS" as const, labelKey: "audits" as const, icon: "audits" as const },
] as const;

export const NAV_SECTIONS = [
  {
    labelKey: "sectionPerformance" as const,
    routes: ["WS_OVERVIEW", "WS_FINDINGS", "WS_EVIDENCE"] as const,
  },
  {
    labelKey: "sectionMetadata" as const,
    routes: ["WS_AUDITS", "WS_HISTORY", "WS_DATA"] as const,
  },
] as const;

export function RailIcon({ kind }: { kind: (typeof RAIL_ROUTES)[number]["icon"] }) {
  switch (kind) {
    case "overview":
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="3" y="3" width="8" height="8" rx="1.5" stroke="currentColor" strokeWidth="1.75" />
          <rect x="13" y="3" width="8" height="5" rx="1.5" stroke="currentColor" strokeWidth="1.75" />
          <rect x="13" y="10" width="8" height="11" rx="1.5" stroke="currentColor" strokeWidth="1.75" />
          <rect x="3" y="13" width="8" height="8" rx="1.5" stroke="currentColor" strokeWidth="1.75" />
        </svg>
      );
    case "findings":
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
        </svg>
      );
    case "evidence":
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M10 13a5 5 0 0 1 7.07-7.07l1.41 1.41M14 11a5 5 0 0 1-7.07 7.07l-1.41-1.41" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
        </svg>
      );
    case "history":
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.75" />
          <path d="M12 7v5l3 2" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
        </svg>
      );
    case "data":
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <ellipse cx="12" cy="6" rx="8" ry="3" stroke="currentColor" strokeWidth="1.75" />
          <path d="M4 6v6c0 1.66 3.58 3 8 3s8-1.34 8-3V6M4 12v6c0 1.66 3.58 3 8 3s8-1.34 8-3v-6" stroke="currentColor" strokeWidth="1.75" />
        </svg>
      );
    case "audits":
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M9 11l3 3L22 4" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
        </svg>
      );
  }
}

export const DEMO_PROJECTS: readonly DemoProjectId[] = ["speaksprint", "orbitkit", "nimbus"];

export const PROJECT_CHARTS: Record<DemoProjectId, readonly number[]> = {
  speaksprint: [42, 58, 35, 76, 48, 68, 52],
  orbitkit: [18, 28, 45, 38, 82, 55, 70, 40],
  nimbus: [72, 65, 48, 30, 58, 88, 74],
};

export const BOARD_COLUMNS = [
  { id: "todo", key: "boardTodo" as const, match: (d: string | null) => d === null },
  { id: "decided", key: "boardDecided" as const, match: (d: string | null) => d !== null && d !== "defer" },
  { id: "follow", key: "boardFollow" as const, match: (d: string | null) => d === "defer" },
] as const;
