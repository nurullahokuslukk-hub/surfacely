import type { Dispatch } from "react";
import type { V2Route } from "../routes/v2Routes";
import type { V2SessionAction } from "../state/session";

/** Open workspace — no auth/session semantics. */
export function enterWorkspace(
  dispatch: Dispatch<V2SessionAction>,
  route: V2Route = "WS_OVERVIEW",
): void {
  dispatch({ type: "SET_ROUTE", route });
}

/** Fixed synthetic demo identity for workspace chrome (not an auth profile). */
export const DEMO_WORKSPACE_IDENTITY = {
  displayName: "Demo Builder",
  initials: "DB",
} as const;
