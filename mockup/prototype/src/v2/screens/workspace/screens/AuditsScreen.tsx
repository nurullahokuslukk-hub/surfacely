import { demoExport, demoProject, exportSignals } from "../../../../data";
import { useV2I18n } from "../../../i18n";
import { useV2Session } from "../../../state/V2SessionProvider";
import { V2Button, V2Card, V2EmptyState, V2InlineNotice } from "../../../components/primitives";

export function AuditsScreen() {
  const { t } = useV2I18n();
  const { state, dispatch } = useV2Session();

  return (
    <>
      <h1 className="v2-ws-title">{t.ws.audits.title}</h1>
      <V2Card>
        <h2>{t.ws.audits.active}</h2>
        <p>{t.ws.audits.detailScope}</p>
        <ul>
          <li>{t.try.scope.requiredItem}</li>
          {state.auditScope.audience_promise ? <li>{t.try.scope.optionalItem}</li> : null}
        </ul>
        <p>{t.ws.audits.detailFindings}: 3</p>
        <p>{t.ws.audits.detailDecisions}</p>
      </V2Card>

      <V2Card elevated>
        <h2>{t.ws.audits.deepTitle}</h2>
        <p>{t.ws.audits.deepExplore}</p>
        <ul className="v2-scope-list">
          <li>{t.ws.audits.deepMandatory}</li>
          <li>{t.ws.audits.deepOptionalChat}</li>
          <li>{t.ws.audits.deepOptionalOutcome}</li>
          <li className="v2-scope-list__item--excluded">{t.ws.audits.deepExcluded}</li>
        </ul>
        <p className="v2-field__hint">{demoExport.fileName}</p>
        <div className="v2-compare v2-diff">
          <div className="v2-diff__pane">
            <h3>{t.ws.audits.compareBefore}</h3>
            <p lang="en">{demoProject.listing.shortDescription}</p>
          </div>
          <div className="v2-diff__pane v2-diff__pane--after">
            <h3>{t.ws.audits.compareAfter}</h3>
            <p className="v2-field__hint">{t.ws.audits.diffBody}</p>
            <span className="v2-diff__chip v2-diff__chip--added">{t.ws.audits.diffAdded}</span>
            <span className="v2-diff__chip v2-diff__chip--changed">{t.ws.audits.diffChanged}</span>
            <ul>
              {exportSignals.map((s) => (
                <li key={s.id} lang="en">
                  {s.id}: {s.theme}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <h3 className="v2-ws-panel-title">{t.ws.audits.diffTitle}</h3>
        <p className="v2-field__hint">{t.ws.audits.compareNote}</p>
        <div className="v2-action-row">
          <V2Button
            variant="primary"
            onClick={() => dispatch({ type: "SET_EXPORT_SCENARIO", scenario: "normal" })}
          >
            {t.ws.audits.importNormal}
          </V2Button>
          <V2Button
            variant="secondary"
            onClick={() => dispatch({ type: "SET_EXPORT_SCENARIO", scenario: "read_error" })}
          >
            {t.ws.audits.readError}
          </V2Button>
        </div>
        {state.exportScenario === "read_error" ? (
          <V2InlineNotice>{t.alt.read_error.body}</V2InlineNotice>
        ) : null}
        <p className="v2-field__hint">{t.ws.audits.connectionFuture}</p>
      </V2Card>

      <h2>{t.ws.audits.historyList}</h2>
      <V2EmptyState message={t.ws.audits.empty} />
    </>
  );
}
