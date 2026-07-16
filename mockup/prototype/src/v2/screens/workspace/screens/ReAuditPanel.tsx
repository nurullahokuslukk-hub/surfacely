import { useEffect, useState } from "react";
import { useV2I18n } from "../../../i18n";
import { useV2Session } from "../../../state/V2SessionProvider";
import { V2Button } from "../../../components/primitives";

export function ReAuditPanel() {
  const { t } = useV2I18n();
  const { state } = useV2Session();
  const [phase, setPhase] = useState<"idle" | "running" | "done">("idle");

  useEffect(() => {
    if (phase !== "running") return;
    const delay = state.reduceMotion ? 0 : 2200;
    const tmr = window.setTimeout(() => setPhase("done"), delay || 50);
    return () => window.clearTimeout(tmr);
  }, [phase, state.reduceMotion]);

  return (
    <section
      className="v2-reaudit"
      data-running={phase === "running" ? "true" : "false"}
      aria-labelledby="v2-reaudit-title"
    >
      <h2 id="v2-reaudit-title" className="v2-ws-panel-title">
        {t.ws.overview.reAuditTitle}
      </h2>
      <p className="v2-field__hint">{t.ws.overview.reAuditBody}</p>
      <div className="v2-reaudit__bar" aria-hidden="true" />
      {phase === "idle" ? (
        <V2Button variant="secondary" onClick={() => setPhase("running")}>
          {t.ws.overview.reAuditCta}
        </V2Button>
      ) : null}
      {phase === "running" ? (
        <p role="status">{t.ws.overview.reAuditRunning}</p>
      ) : null}
      {phase === "done" ? (
        <p role="status">{t.ws.overview.reAuditDone}</p>
      ) : null}
    </section>
  );
}
