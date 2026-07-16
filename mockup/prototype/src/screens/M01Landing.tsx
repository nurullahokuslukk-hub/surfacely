import { useI18n } from "../i18n";
import type { FlowMode } from "../app/flow";

// M01 — Landing. First value (headline + body + findings promise) is shown
// before any account or email. Published is the primary CTA; pre-launch is the
// visible secondary mode.
export function M01Landing({ onSelectMode }: { onSelectMode: (mode: FlowMode) => void }) {
  const { t } = useI18n();
  return (
    <main className="screen" id="main-content">
      <p className="synthetic-note">{t.m01.syntheticNote}</p>
      <h1 className="screen__title">{t.m01.headline}</h1>
      <p className="screen__lede">{t.m01.body}</p>

      <div className="cta-row">
        <button
          type="button"
          className="btn btn--primary"
          onClick={() => onSelectMode("published")}
        >
          {t.m01.primaryCta}
        </button>
        <button
          type="button"
          className="btn btn--secondary"
          onClick={() => onSelectMode("prelaunch")}
        >
          {t.m01.secondaryCta}
        </button>
      </div>

      <p className="trust-line">{t.m01.trustLine}</p>
    </main>
  );
}
