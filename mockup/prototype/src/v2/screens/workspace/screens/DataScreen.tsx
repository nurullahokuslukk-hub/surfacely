import { useState } from "react";
import { useV2I18n } from "../../../i18n";
import { useV2Session } from "../../../state/V2SessionProvider";
import {
  V2Button,
  V2Card,
  V2Dialog,
  V2InlineNotice,
  V2SyntheticLabel,
} from "../../../components/primitives";

export function DataScreen() {
  const { t } = useV2I18n();
  const { state, dispatch } = useV2Session();
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const panel = state.dataPanel;

  const removeExport = () => {
    if (!state.exportSelection.builder_chat_summary && !state.exportSelection.store_outcome_notes) {
      setNotice(t.ws.data.exportEmpty);
      return;
    }
    dispatch({
      type: "SET_EXPORT_SELECTION",
      selection: { builder_chat_summary: false, store_outcome_notes: false },
    });
    setNotice(t.ws.data.exportRemoved);
  };

  const confirmDelete = () => {
    dispatch({ type: "RESET_DEMO" });
    setDeleteOpen(false);
    setNotice(t.ws.data.deleteSuccess);
  };

  const simulateApi = () => {
    setNotice(t.ws.api.tryResult);
  };

  return (
    <>
      <h1 className="v2-ws-title">{t.ws.data.title}</h1>
      <div className="v2-data-tabs" role="tablist" aria-label={t.ws.data.title}>
        <button
          type="button"
          role="tab"
          className="v2-segmented__btn"
          aria-selected={panel === "controls"}
          onClick={() => dispatch({ type: "SET_DATA_PANEL", panel: "controls" })}
        >
          {t.ws.data.tabControls}
        </button>
        <button
          type="button"
          role="tab"
          className="v2-segmented__btn"
          aria-selected={panel === "api"}
          onClick={() => dispatch({ type: "SET_DATA_PANEL", panel: "api" })}
        >
          {t.ws.data.tabApi}
        </button>
      </div>

      {panel === "api" ? (
        <section className="v2-api-panel" aria-labelledby="ws-api-title">
          <V2SyntheticLabel>{t.ws.api.syntheticBadge}</V2SyntheticLabel>
          <h2 id="ws-api-title">{t.ws.api.title}</h2>
          <p className="v2-field__hint">{t.ws.api.body}</p>
          <p className="v2-field__hint">{t.ws.api.noNetwork}</p>
          <p className="v2-field__hint">{t.ws.api.noKey}</p>
          <h3>{t.ws.api.endpointsHeading}</h3>
          <ul className="v2-api-panel__endpoints">
            <li lang="en">{t.ws.api.getAudits}</li>
            <li lang="en">{t.ws.api.postExports}</li>
            <li>{t.ws.api.webhookNote}</li>
          </ul>
          <h3>{t.ws.api.sampleHeading}</h3>
          <pre className="v2-api-panel__sample" lang="en">
            {t.ws.api.sampleBody}
          </pre>
          <V2Button variant="primary" onClick={simulateApi}>
            {t.ws.api.tryMock}
          </V2Button>
          {notice ? <V2InlineNotice tone="success">{notice}</V2InlineNotice> : null}
        </section>
      ) : (
        <>
          <p className="v2-field__hint">{t.ws.data.rawVsDerived}</p>
          <V2Card>
            <h2>{t.ws.data.viewScope}</h2>
            <ul>
              <li>{t.try.scope.requiredItem}</li>
              <li>{t.try.scope.excluded}</li>
            </ul>
          </V2Card>
          <div className="v2-action-row">
            <V2Button variant="secondary" onClick={removeExport}>
              {t.ws.data.removeExport}
            </V2Button>
            <V2Button variant="danger" onClick={() => setDeleteOpen(true)}>
              {t.ws.data.requestDelete}
            </V2Button>
          </div>
          <p className="v2-field__hint">{t.ws.data.connectionClosed}</p>
          {notice ? <V2InlineNotice tone="success">{notice}</V2InlineNotice> : null}

          <V2Dialog open={deleteOpen} onClose={() => setDeleteOpen(false)} label={t.aria.confirmDialog} locale={state.locale}>
            <h2>{t.ws.data.deleteConfirmTitle}</h2>
            <p>{t.ws.data.deleteConfirmBody}</p>
            <div className="v2-action-row">
              <V2Button variant="danger" onClick={confirmDelete}>
                {t.ws.data.confirm}
              </V2Button>
              <V2Button variant="ghost" onClick={() => setDeleteOpen(false)}>
                {t.ws.data.cancel}
              </V2Button>
            </div>
          </V2Dialog>
        </>
      )}
    </>
  );
}
