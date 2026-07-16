import type { ComponentType } from "react";
import { SiteHomeScreen } from "../screens/site";
import { TryScreen } from "../screens/try";
import { WorkspaceScreen } from "../screens/workspace";
import { V2_ROUTES, routeFamily, type V2Route } from "./v2Routes";

/**
 * Route → screen resolution.
 * SITE_HOME = marketing (Aşama 06). Try/Workspace/ALT implemented phases 07–11.
 */
export function resolveV2Screen(route: V2Route): ComponentType {
  switch (routeFamily(route)) {
    case "site":
      return SiteHomeScreen;
    case "try":
      return TryScreen;
    case "workspace":
    case "alt":
      return WorkspaceScreen;
  }
}

/** @deprecated Alias kept for Aşama 04 call sites — use resolveV2Screen. */
export const resolvePhase04Screen = resolveV2Screen;

export function assertAllRoutesRegistered(): readonly V2Route[] {
  if (V2_ROUTES.length !== 14) {
    throw new Error(`Expected 14 V2 routes, found ${V2_ROUTES.length}`);
  }
  return V2_ROUTES;
}
