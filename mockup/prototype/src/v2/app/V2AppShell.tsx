import { useMinWidth } from "../hooks/useMinWidth";
import { useIndiaMarket } from "../india/IndiaMarketContext";
import { assertAllRoutesRegistered, resolveV2Screen } from "../routes/screenMap";
import { V2SessionProvider, useV2Session } from "../state/V2SessionProvider";
import { ComponentShowcase } from "../components/ComponentShowcase";
import { DesktopRequiredGate } from "../components/DesktopRequiredGate";
import { readV2DebugShowcase } from "../../app/experience";
import type { V2Route } from "../routes/v2Routes";

assertAllRoutesRegistered();

const INDIA_MOBILE_TRY_ROUTES: readonly V2Route[] = [
  "TRY_INPUT",
  "TRY_SCOPE",
  "TRY_ANALYSIS",
  "TRY_RESULTS",
  "TRY_FINDING",
];

function V2RoutedSurface() {
  const { state } = useV2Session();
  const { active: india } = useIndiaMarket();
  const isDesktop = useMinWidth(1024);
  const indiaTryMobile = india && INDIA_MOBILE_TRY_ROUTES.includes(state.route);
  const needsGate = !isDesktop && state.route !== "SITE_HOME" && !indiaTryMobile;

  if (needsGate) {
    return <DesktopRequiredGate />;
  }
  if (readV2DebugShowcase()) {
    return <ComponentShowcase />;
  }
  const Screen = resolveV2Screen(state.route);
  return <Screen />;
}

/**
 * V2 application shell.
 * Desktop gate: non-SITE_HOME routes require ≥1024px viewport (93_DESKTOP_SCOPE_AMENDMENT).
 */
export function V2AppShell() {
  return (
    <V2SessionProvider>
      <V2RoutedSurface />
    </V2SessionProvider>
  );
}
