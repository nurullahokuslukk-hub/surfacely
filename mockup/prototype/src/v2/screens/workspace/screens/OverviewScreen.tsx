import { useV2I18n } from "../../../i18n";
import { useV2Session } from "../../../state/V2SessionProvider";
import { V2Button } from "../../../components/primitives";
import { PROJECT_CHARTS } from "../workspaceConstants";
import { ReAuditPanel } from "./ReAuditPanel";

export function OverviewScreen() {
  const { t } = useV2I18n();
  const { state, dispatch } = useV2Session();
  const project = t.ws.projects[state.activeProjectId];
  const bars = PROJECT_CHARTS[state.activeProjectId];

  return (
    <>
      <div className="v2-ws-overview-head">
        <div>
          <p className="v2-ws-kicker">{project.meta}</p>
          <h1 className="v2-ws-title">{t.ws.overview.commandTitle}</h1>
        </div>
        <span className="v2-ws-atlas-badge">{t.ws.overview.atlasBadge}</span>
      </div>
      <p className="v2-ws-lede">{project.note}</p>

      <div className="v2-ws-overview-chart" aria-hidden="true" data-source="synthetic">
        <div className="v2-ws-overview-chart__bars">
          {bars.map((h, i) => (
            <span key={`${state.activeProjectId}-${i}`} style={{ height: `${h}%` }} />
          ))}
        </div>
        <div className="v2-ws-overview-chart__line" />
      </div>

      <div className="v2-metric-row v2-metric-row--command v2-metric-row--dash">
        <article className="v2-dash-card">
          <p className="v2-dash-card__label">{t.ws.overview.decisionMix}</p>
          <p className="v2-dash-card__value">{project.mix}</p>
          <div className="v2-dash-card__foot">
            <span className="v2-dash-card__delta">{project.d1}</span>
            <span className="v2-dash-card__hint">{project.h1}</span>
          </div>
        </article>
        <article className="v2-dash-card">
          <p className="v2-dash-card__label">{t.ws.overview.recent}</p>
          <p className="v2-dash-card__value">{project.open}</p>
          <div className="v2-dash-card__foot">
            <span className="v2-dash-card__delta">{project.d2}</span>
            <span className="v2-dash-card__hint">{project.h2}</span>
          </div>
        </article>
        <article className="v2-dash-card v2-dash-card--warn">
          <p className="v2-dash-card__label">{t.ws.monitor.clarity}</p>
          <p className="v2-dash-card__value">{project.clarity}</p>
          <div className="v2-dash-card__foot">
            <span className="v2-dash-card__delta">{project.d3}</span>
            <span className="v2-dash-card__hint">{project.h3}</span>
          </div>
        </article>
        <article className="v2-dash-card v2-dash-card--info">
          <p className="v2-dash-card__label">{t.ws.monitor.findability}</p>
          <p className="v2-dash-card__value">{project.find}</p>
          <div className="v2-dash-card__foot">
            <span className="v2-dash-card__delta">{project.d4}</span>
            <span className="v2-dash-card__hint">{project.h4}</span>
          </div>
        </article>
      </div>
      <div className="v2-ws-command-grid">
        <section className="v2-ws-panel" aria-labelledby="v2-ws-track-title">
          <h2 id="v2-ws-track-title" className="v2-ws-panel-title">
            {t.ws.overview.trackingBoard}
          </h2>
          <ol className="v2-ws-feed">
            <li>{project.f1}</li>
            <li>{project.f2}</li>
            <li>{project.f3}</li>
          </ol>
        </section>
        <section className="v2-ws-panel" aria-labelledby="v2-ws-pipeline-title">
          <h2 id="v2-ws-pipeline-title" className="v2-ws-panel-title">
            {t.ws.overview.pipelineTitle}
          </h2>
          <ol className="v2-ws-pipeline__steps v2-ws-pipeline__steps--stack">
            <li className="v2-ws-pipeline__step v2-ws-pipeline__step--done">
              <span className="v2-ws-pipeline__node" aria-hidden="true" />
              {t.ws.overview.pipelineStep1}
            </li>
            <li className="v2-ws-pipeline__step v2-ws-pipeline__step--active">
              <span className="v2-ws-pipeline__node" aria-hidden="true" />
              {t.ws.overview.pipelineStep2}
            </li>
            <li className="v2-ws-pipeline__step">
              <span className="v2-ws-pipeline__node" aria-hidden="true" />
              {t.ws.overview.pipelineStep3}
            </li>
          </ol>
        </section>
      </div>
      <div className="v2-action-row">
        <V2Button variant="primary" onClick={() => dispatch({ type: "SET_ROUTE", route: "WS_FINDINGS" })}>
          {t.ws.overview.nextFindings}
        </V2Button>
        <V2Button variant="secondary" onClick={() => dispatch({ type: "SET_ROUTE", route: "WS_AUDITS" })}>
          {t.ws.overview.openAudits}
        </V2Button>
        <V2Button variant="ghost" onClick={() => dispatch({ type: "SET_ROUTE", route: "WS_HISTORY" })}>
          {t.ws.rail.history}
        </V2Button>
      </div>
      <ReAuditPanel />
    </>
  );
}
