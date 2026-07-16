/**
 * Typed V2 route model — 14 identities from V2_SCREEN_MAP / 92_ROUTE_AND_STATE_CONTRACT.
 * Meanings are fixed; no router dependency.
 */
export type V2Route =
  | "SITE_HOME"
  | "TRY_INPUT"
  | "TRY_SCOPE"
  | "TRY_ANALYSIS"
  | "TRY_RESULTS"
  | "TRY_FINDING"
  | "WS_OVERVIEW"
  | "WS_AUDITS"
  | "WS_FINDINGS"
  | "WS_FINDING"
  | "WS_EVIDENCE"
  | "WS_HISTORY"
  | "WS_DATA"
  | "ALT_STATES";

export const V2_ROUTES: readonly V2Route[] = [
  "SITE_HOME",
  "TRY_INPUT",
  "TRY_SCOPE",
  "TRY_ANALYSIS",
  "TRY_RESULTS",
  "TRY_FINDING",
  "WS_OVERVIEW",
  "WS_AUDITS",
  "WS_FINDINGS",
  "WS_FINDING",
  "WS_EVIDENCE",
  "WS_HISTORY",
  "WS_DATA",
  "ALT_STATES",
] as const;

export type V2RouteFamily = "site" | "try" | "workspace" | "alt";

export function routeFamily(route: V2Route): V2RouteFamily {
  if (route === "SITE_HOME") return "site";
  if (route.startsWith("TRY_")) return "try";
  if (route.startsWith("WS_")) return "workspace";
  return "alt";
}
