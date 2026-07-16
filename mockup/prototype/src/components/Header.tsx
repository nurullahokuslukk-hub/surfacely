import { useState } from "react";
import { useI18n } from "../i18n";
import { SettingsPanel } from "./SettingsPanel";

// Processed transparent mark lives in public/brand/, referenced by root URL.
const MARK_URL = "/brand/surfacely-mark.png";

export function Header() {
  const { t } = useI18n();
  const [settingsOpen, setSettingsOpen] = useState(false);

  return (
    <header className="header">
      <div className="header__brand">
        <img className="header__logo" src={MARK_URL} alt={t.header.logoAlt} width={36} height={36} />
        <span className="header__brand-text">
          <span className="header__brand-name">Surfacely</span>
          <span className="header__tagline clip-1">{t.header.tagline}</span>
        </span>
      </div>

      <button
        type="button"
        className="btn btn--secondary header__settings"
        aria-haspopup="dialog"
        aria-expanded={settingsOpen}
        onClick={() => setSettingsOpen(true)}
      >
        {t.header.openSettings}
      </button>

      <SettingsPanel open={settingsOpen} onClose={() => setSettingsOpen(false)} />
    </header>
  );
}
