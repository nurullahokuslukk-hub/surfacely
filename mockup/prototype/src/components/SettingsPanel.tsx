import { useId, useState } from "react";
import { SUPPORTED_LOCALES, useI18n, type Locale } from "../i18n";
import { Dialog } from "./Dialog";

interface SettingsPanelProps {
  open: boolean;
  onClose: () => void;
}

export function SettingsPanel({ open, onClose }: SettingsPanelProps) {
  const { t, locale, setLocale, reduceMotion, setReduceMotion, resetDemo } = useI18n();
  const [aboutOpen, setAboutOpen] = useState(false);
  const motionId = useId();

  const localeName: Record<Locale, string> = {
    tr: t.meta.nameTr,
    hi: t.meta.nameHi,
  };

  return (
    <>
      <Dialog open={open} onClose={onClose} label={t.settings.dialogLabel}>
        <div className="settings">
          <div className="settings__head">
            <h2 className="settings__title">{t.settings.title}</h2>
            <button type="button" className="btn btn--ghost" onClick={onClose}>
              {t.settings.close}
            </button>
          </div>

          <section className="settings__section" aria-label={t.settings.languageLabel}>
            <span className="settings__label">{t.settings.languageLabel}</span>
            <div className="segmented" role="group" aria-label={t.settings.languageLabel}>
              {SUPPORTED_LOCALES.map((code) => (
                <button
                  key={code}
                  type="button"
                  className="segmented__option"
                  aria-pressed={locale === code}
                  lang={code}
                  onClick={() => setLocale(code)}
                >
                  {localeName[code]}
                </button>
              ))}
            </div>
          </section>

          <section className="settings__section">
            <label className="settings__row" htmlFor={motionId}>
              <span>
                <span className="settings__label">{t.settings.reduceMotion}</span>
                <span className="settings__hint clip-2">{t.settings.reduceMotionHint}</span>
              </span>
              <input
                id={motionId}
                type="checkbox"
                className="switch"
                checked={reduceMotion}
                onChange={(event) => setReduceMotion(event.target.checked)}
              />
            </label>
          </section>

          <section className="settings__section settings__section--actions">
            <button
              type="button"
              className="btn btn--secondary"
              onClick={() => {
                resetDemo();
                onClose();
              }}
            >
              {t.settings.resetDemo}
            </button>
            <span className="settings__hint clip-2">{t.settings.resetDemoHint}</span>
            <button
              type="button"
              className="btn btn--secondary"
              onClick={() => setAboutOpen(true)}
            >
              {t.settings.about}
            </button>
          </section>
        </div>
      </Dialog>

      <Dialog open={aboutOpen} onClose={() => setAboutOpen(false)} label={t.about.dialogLabel}>
        <div className="about">
          <div className="settings__head">
            <h2 className="settings__title">{t.about.title}</h2>
            <button
              type="button"
              className="btn btn--ghost"
              onClick={() => setAboutOpen(false)}
            >
              {t.about.close}
            </button>
          </div>
          <div className="about__body">
            {t.about.body.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </div>
      </Dialog>
    </>
  );
}
