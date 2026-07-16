import { useState } from "react";
import { useI18n } from "../i18n";
import { demoExport } from "../data";
import { FlowNav, SyntheticMetaLine, Dialog } from "../components";
import { DEEP_STEP_OF, DEEP_TOTAL } from "../app/flow";

type Confirm = "remove" | "delete" | null;

// M11 — Data & connection controls (Journey E). See the export scope, remove the
// export, request deletion, and a closed/future read-only connection. Every
// action changes local UI state only; no retention SLA is presented as a
// legal/production commitment. Both confirmations use the shared keyboard-
// accessible Dialog (Escape closes, focus trapped and restored).
export function M11DataControls({
  onBack,
  onHistory,
}: {
  onBack: () => void;
  onHistory: () => void;
}) {
  const { t } = useI18n();
  const [exportRemoved, setExportRemoved] = useState(false);
  const [deleteRequested, setDeleteRequested] = useState(false);
  const [confirm, setConfirm] = useState<Confirm>(null);

  return (
    <main className="screen" id="main-content">
      <FlowNav
        step={DEEP_STEP_OF.M11}
        total={DEEP_TOTAL}
        label={t.nav.deepTrack}
        onBack={onBack}
      />
      <h1 className="screen__title">{t.m11.title}</h1>
      <p className="screen__lede">{t.m11.lede}</p>

      <section className="evidence-card">
        <p className="evidence-card__label">{t.m11.connectedLabel}</p>
        <p className="export-file">
          <code className="export-file__name">{demoExport.fileName}</code>
        </p>
        <dl className="scope-list">
          <div className="scope-list__row">
            <dt className="scope-list__term">{t.m11.exportScopeLabel}</dt>
            <dd className="scope-list__desc">{t.m11.derivedNote}</dd>
          </div>
          <div className="scope-list__row">
            <dt className="scope-list__term">{t.m11.lastSyncLabel}</dt>
            <dd className="scope-list__desc">{t.m11.lastSyncValue}</dd>
          </div>
        </dl>
        <SyntheticMetaLine meta={demoExport} />
      </section>

      <div className="control-list">
        <div className="control-row">
          <button
            type="button"
            className="btn btn--secondary"
            onClick={() => setConfirm("remove")}
            disabled={exportRemoved}
          >
            {t.m11.removeExport}
          </button>
          {exportRemoved && (
            <span className="control-status" role="status">
              {t.m11.removeExportDone}
            </span>
          )}
        </div>

        <div className="control-row">
          <button
            type="button"
            className="btn btn--secondary"
            onClick={() => setConfirm("delete")}
            disabled={deleteRequested}
          >
            {t.m11.deleteRequest}
          </button>
          {deleteRequested && (
            <span className="control-status" role="status">
              {t.m11.deleteRequestDone}
            </span>
          )}
        </div>

        <p className="field__note">{t.m11.deleteNote}</p>
      </div>

      <section className="scope-block">
        <p className="detail-section__label">{t.m11.futureConnectionLabel}</p>
        <button type="button" className="btn btn--secondary" disabled>
          {t.m11.futureConnectionNote}
        </button>
      </section>

      <div className="cta-row">
        <button type="button" className="btn btn--primary" onClick={onHistory}>
          {t.m11.historyCta}
        </button>
      </div>

      <Dialog
        open={confirm === "remove"}
        onClose={() => setConfirm(null)}
        label={t.m11.confirmRemoveTitle}
      >
        <ConfirmBody
          title={t.m11.confirmRemoveTitle}
          body={t.m11.confirmRemoveBody}
          confirm={t.m11.confirm}
          cancel={t.m11.cancel}
          onConfirm={() => {
            setExportRemoved(true);
            setConfirm(null);
          }}
          onCancel={() => setConfirm(null)}
        />
      </Dialog>

      <Dialog
        open={confirm === "delete"}
        onClose={() => setConfirm(null)}
        label={t.m11.confirmDeleteTitle}
      >
        <ConfirmBody
          title={t.m11.confirmDeleteTitle}
          body={t.m11.confirmDeleteBody}
          confirm={t.m11.confirm}
          cancel={t.m11.cancel}
          onConfirm={() => {
            setDeleteRequested(true);
            setConfirm(null);
          }}
          onCancel={() => setConfirm(null)}
        />
      </Dialog>
    </main>
  );
}

function ConfirmBody({
  title,
  body,
  confirm,
  cancel,
  onConfirm,
  onCancel,
}: {
  title: string;
  body: string;
  confirm: string;
  cancel: string;
  onConfirm: () => void;
  onCancel: () => void;
}) {
  return (
    <div className="confirm">
      <h2 className="settings__title">{title}</h2>
      <p className="confirm__body">{body}</p>
      <div className="cta-row">
        <button type="button" className="btn btn--primary" onClick={onConfirm}>
          {confirm}
        </button>
        <button type="button" className="btn btn--ghost" onClick={onCancel}>
          {cancel}
        </button>
      </div>
    </div>
  );
}
