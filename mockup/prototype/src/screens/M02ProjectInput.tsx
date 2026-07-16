import { useId, useState } from "react";
import { useI18n } from "../i18n";
import { demoProject } from "../data";
import { FlowNav } from "../components";
import type { FlowMode } from "../app/flow";

// M02 — Project input. Published mode pre-fills a clearly synthetic demo link;
// pre-launch mode pre-fills a localized synthetic project description. The
// pre-launch text follows the active locale until the user edits it.
export function M02ProjectInput({
  mode,
  onModeChange,
  step,
  onBack,
  onContinue,
}: {
  mode: FlowMode;
  onModeChange: (mode: FlowMode) => void;
  step: number;
  onBack: () => void;
  onContinue: () => void;
}) {
  const { t } = useI18n();
  const [url, setUrl] = useState(demoProject.demoUrl);
  const [descOverride, setDescOverride] = useState<string | null>(null);
  const urlId = useId();
  const descId = useId();

  const modes: FlowMode[] = ["published", "prelaunch"];
  const modeLabel: Record<FlowMode, string> = {
    published: t.m02.publishedTab,
    prelaunch: t.m02.prelaunchTab,
  };

  return (
    <main className="screen" id="main-content">
      <FlowNav step={step} onBack={onBack} />
      <h1 className="screen__title">{t.m02.title}</h1>

      <div className="segmented" role="group" aria-label={t.m02.title}>
        {modes.map((code) => (
          <button
            key={code}
            type="button"
            className="segmented__option"
            aria-pressed={mode === code}
            onClick={() => onModeChange(code)}
          >
            {modeLabel[code]}
          </button>
        ))}
      </div>

      <p className="demo-chip">{t.m02.demoValue}</p>

      {mode === "published" ? (
        <div className="field">
          <label className="field__label" htmlFor={urlId}>
            {t.m02.urlFieldLabel}
          </label>
          <p className="field__hint">{t.m02.publishedLabel}</p>
          <input
            id={urlId}
            className="field__input"
            type="text"
            inputMode="url"
            value={url}
            onChange={(event) => setUrl(event.target.value)}
          />
          <p className="field__note">{t.m02.demoUrlNote}</p>
        </div>
      ) : (
        <div className="field">
          <label className="field__label" htmlFor={descId}>
            {t.m02.prelaunchFieldLabel}
          </label>
          <p className="field__hint">{t.m02.prelaunchLabel}</p>
          <textarea
            id={descId}
            className="field__input field__textarea"
            rows={4}
            value={descOverride ?? t.m02.prelaunchDemoText}
            onChange={(event) => setDescOverride(event.target.value)}
          />
        </div>
      )}

      <div className="cta-row">
        <button type="button" className="btn btn--primary" onClick={onContinue}>
          {t.m02.cta}
        </button>
      </div>
    </main>
  );
}
