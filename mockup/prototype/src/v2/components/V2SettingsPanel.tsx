import { useState, type ReactNode } from "react";
import { useV2I18n, type Locale } from "../i18n";
import { useV2Session } from "../state/V2SessionProvider";
import { V2Button, V2Dialog } from "./primitives";

const MARK_URL = "/brand/surfacely-mark.png";

interface V2SettingsPanelProps {
  themeClassName?: string;
  /** Render trigger; receives open handler. */
  renderTrigger: (open: () => void) => ReactNode;
}

/**
 * Shared settings dialog — locale, product purpose, demo reset.
 * Used on site, try, auth, gate, and workspace surfaces.
 */
export function V2SettingsPanel({ themeClassName, renderTrigger }: V2SettingsPanelProps) {
  const { t, locale, setLocale, resetDemo } = useV2I18n();
  const { dispatch } = useV2Session();
  const [open, setOpen] = useState(false);

  const handleReset = () => {
    resetDemo();
    dispatch({ type: "RESET_DEMO" });
    setOpen(false);
  };

  return (
    <>
      {renderTrigger(() => setOpen(true))}
      <V2Dialog
        open={open}
        onClose={() => setOpen(false)}
        label={t.settings.dialogLabel}
        locale={locale}
        themeClassName={themeClassName}
      >
        <h2 className="v2-section-heading__title">{t.settings.title}</h2>
        <div className="v2-settings-panel__row">
          <span>{t.settings.language}</span>
          <div className="v2-settings-panel__actions">
            {(["hi", "tr"] as const satisfies readonly Locale[]).map((loc) => (
              <V2Button
                key={loc}
                variant={locale === loc ? "primary" : "secondary"}
                aria-pressed={locale === loc}
                onClick={() => setLocale(loc)}
              >
                {loc === "tr" ? t.meta.nameTr : t.meta.nameHi}
              </V2Button>
            ))}
          </div>
        </div>
        <section className="v2-settings-purpose" aria-labelledby="v2-settings-purpose-title">
          <h3 id="v2-settings-purpose-title" className="v2-settings-purpose__title">
            {t.settings.purposeTitle}
          </h3>
          <p className="v2-settings-purpose__body">{t.settings.purposeBody}</p>
          <ul className="v2-settings-purpose__list">
            <li>{t.settings.purposeP1}</li>
            <li>{t.settings.purposeP2}</li>
            <li>{t.settings.purposeP3}</li>
          </ul>
        </section>
        <V2Button variant="secondary" onClick={handleReset}>
          {t.settings.resetDemo}
        </V2Button>
        <p className="v2-settings-panel__hint">{t.settings.resetDemoHint}</p>
        <V2Button variant="ghost" onClick={() => setOpen(false)}>
          {t.settings.close}
        </V2Button>
      </V2Dialog>
    </>
  );
}

export function V2SettingsIconTrigger({ onOpen }: { onOpen: () => void }) {
  const { t } = useV2I18n();
  return (
    <V2Button variant="ghost" aria-label={t.aria.openSettings} aria-haspopup="dialog" onClick={onOpen}>
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Z"
          stroke="currentColor"
          strokeWidth="1.75"
        />
        <path
          d="M19.4 13a7.8 7.8 0 0 0 .1-2l2-1.2-2-3.4-2.3.6a7.7 7.7 0 0 0-1.7-1L15 3h-6l-.5 2.9a7.7 7.7 0 0 0-1.7 1L4.5 6.4l-2 3.4 2 1.2a7.8 7.8 0 0 0 0 2l-2 1.2 2 3.4 2.3-.6a7.7 7.7 0 0 0 1.7 1L9 21h6l.5-2.9a7.7 7.7 0 0 0 1.7-1l2.3.6 2-3.4-2-1.2Z"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinejoin="round"
        />
      </svg>
    </V2Button>
  );
}

export function V2BrandMark() {
  const { t } = useV2I18n();
  return (
    <span className="v2-product-brand">
      <img className="v2-topbar__logo" src={MARK_URL} alt={t.brand.logoAlt} width={32} height={32} />
      <span className="v2-topbar__name">Surfacely</span>
    </span>
  );
}
