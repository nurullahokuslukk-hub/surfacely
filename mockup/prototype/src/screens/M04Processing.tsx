import { useEffect, useState } from "react";
import { useI18n } from "../i18n";
import { FlowNav } from "../components";

// M04 — Processing. Explicitly a *simulated* analysis: progress is driven by
// local timers only (no network request of any kind), then it advances to M05.
// Timing collapses to near-instant when reduce-motion is on, and all timers are
// cleared on unmount (e.g. Back or demo reset).
export function M04Processing({
  step,
  onBack,
  onDone,
}: {
  step: number;
  onBack: () => void;
  onDone: () => void;
}) {
  const { t, reduceMotion } = useI18n();
  const stepCount = t.m04.steps.length;
  const [active, setActive] = useState(0);

  useEffect(() => {
    const per = reduceMotion ? 120 : 650;
    const timers: number[] = [];
    for (let i = 1; i <= stepCount; i += 1) {
      timers.push(window.setTimeout(() => setActive(i), per * i));
    }
    timers.push(window.setTimeout(onDone, per * (stepCount + 1)));
    return () => timers.forEach((id) => window.clearTimeout(id));
  }, [reduceMotion, stepCount, onDone]);

  return (
    <main className="screen" id="main-content">
      <FlowNav step={step} onBack={onBack} />
      <div className="processing">
        <span
          className={`processing__spinner${reduceMotion ? " processing__spinner--static" : ""}`}
          aria-hidden="true"
        />
        <h1 className="screen__title">{t.m04.title}</h1>
        <ol className="processing__steps" aria-live="polite">
          {t.m04.steps.map((label, index) => {
            const state = index < active ? "done" : index === active ? "active" : "pending";
            return (
              <li key={label} className={`processing__step processing__step--${state}`}>
                {label}
              </li>
            );
          })}
        </ol>
        <p className="synthetic-note processing__label">{t.m04.label}</p>
      </div>
    </main>
  );
}
