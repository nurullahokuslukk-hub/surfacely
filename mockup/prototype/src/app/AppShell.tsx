import { Header, StatusLabel } from "../components";
import { useI18n } from "../i18n";
import { DocumentLangSync } from "../v2/components/DocumentLangSync";
import { V2AppShell } from "../v2/app/V2AppShell";
import { readExperience } from "./experience";
import { V1Experience } from "./V1Experience";

/**
 * Aşama 06+: V2 is the default experience. `?experience=v1` preserves full V1.
 * TD-V2-MIG-01 remains open until Aşama 13/14.
 */
export function AppShell() {
  const { demoResetKey } = useI18n();
  const experience = readExperience();

  if (experience === "v2") {
    return (
      <div className="app-shell" key={demoResetKey}>
        <DocumentLangSync />
        <V2AppShell />
      </div>
    );
  }

  return (
    <div className="app-shell">
      <DocumentLangSync />
      <Header />
      <div className="app-shell__body" key={demoResetKey}>
        <V1Experience />
      </div>
      <StatusLabel />
    </div>
  );
}
