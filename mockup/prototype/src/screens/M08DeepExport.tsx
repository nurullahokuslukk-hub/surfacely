import { useId, useState } from "react";
import { useI18n } from "../i18n";
import { demoExport, optionalExportDataTypes } from "../data";
import { FlowNav, SyntheticMetaLine } from "../components";
import {
  DEEP_STEP_OF,
  DEEP_TOTAL,
  type ExportScenario,
  type ExportSelection,
} from "../app/flow";

// M08 — Export-first deep audit entry. Everything here is a *local synthetic
// selection*: no real file read, no network, no OAuth/API-key/account. The user
// can decline the export and safely return to the summary. A read-error preview
// is simulated and never fabricates a result.
export function M08DeepExport({
  onBack,
  selection,
  onToggle,
  scenario,
  onScenarioChange,
  onImport,
  onReject,
}: {
  onBack: () => void;
  selection: ExportSelection;
  onToggle: (id: keyof ExportSelection) => void;
  scenario: ExportScenario;
  onScenarioChange: (scenario: ExportScenario) => void;
  onImport: () => void;
  onReject: () => void;
}) {
  const { t } = useI18n();
  const [errored, setErrored] = useState(false);
  const scenarioGroupId = useId();

  const handleImport = () => {
    if (scenario === "read_error") {
      setErrored(true);
      return;
    }
    onImport();
  };

  const excluded = [
    t.m08.excludedAccount,
    t.m08.excludedOtherProjects,
    t.m08.excludedRawChats,
    t.m08.excludedSecrets,
  ];

  return (
    <main className="screen" id="main-content">
      <FlowNav
        step={DEEP_STEP_OF.M08}
        total={DEEP_TOTAL}
        label={t.nav.deepTrack}
        onBack={onBack}
      />
      <h1 className="screen__title">{t.m08.title}</h1>
      <p className="screen__lede">{t.m08.lede}</p>

      <section className="evidence-card">
        <p className="evidence-card__label">{t.m08.fileLabel}</p>
        <p className="export-file">
          <code className="export-file__name">{demoExport.fileName}</code>
        </p>
        <p className="field__note">{t.m08.fileNote}</p>
        <SyntheticMetaLine meta={demoExport} />
      </section>

      <fieldset className="scenario">
        <legend className="detail-section__label">{t.m08.scenarioLabel}</legend>
        <label className="scenario__option">
          <input
            type="radio"
            name={scenarioGroupId}
            checked={scenario === "normal"}
            onChange={() => {
              onScenarioChange("normal");
              setErrored(false);
            }}
          />
          <span>{t.m08.scenarioNormal}</span>
        </label>
        <label className="scenario__option">
          <input
            type="radio"
            name={scenarioGroupId}
            checked={scenario === "read_error"}
            onChange={() => onScenarioChange("read_error")}
          />
          <span>{t.m08.scenarioReadError}</span>
        </label>
      </fieldset>

      {errored ? (
        <section className="detail-section detail-section--missing" role="alert">
          <p className="detail-section__label">{t.m08.readErrorTitle}</p>
          <p className="detail-section__value">{t.m08.readErrorBody}</p>
          <div className="cta-row">
            <button
              type="button"
              className="btn btn--secondary"
              onClick={() => {
                onScenarioChange("normal");
                setErrored(false);
              }}
            >
              {t.m08.retryCta}
            </button>
            <button type="button" className="btn btn--ghost" onClick={onReject}>
              {t.m08.rejectCta}
            </button>
          </div>
        </section>
      ) : (
        <>
          <section className="scope-block">
            <p className="detail-section__label">{t.m08.includedLabel}</p>
            <dl className="scope-list">
              <div className="scope-list__row scope-list__row--required">
                <dt className="scope-list__term">{t.m08.mandatoryItem}</dt>
                <dd className="scope-list__desc">{t.m08.mandatoryHint}</dd>
              </div>
            </dl>

            <p className="detail-section__label optional-label">{t.m08.optionalLabel}</p>
            <div className="toggle-list">
              {optionalExportDataTypes.map((id) => {
                const copy = t.m08.dataTypes[id];
                return (
                  <label key={id} className="toggle-row">
                    <span className="toggle-row__text">
                      <span className="settings__label">{copy.label}</span>
                      <span className="settings__hint">{copy.hint}</span>
                    </span>
                    <input
                      type="checkbox"
                      className="switch"
                      checked={selection[id]}
                      onChange={() => onToggle(id)}
                    />
                  </label>
                );
              })}
            </div>
          </section>

          <section className="scope-block">
            <p className="detail-section__label">{t.m08.excludedLabel}</p>
            <ul className="excluded-list">
              {excluded.map((item) => (
                <li key={item} className="excluded-list__item">
                  {item}
                </li>
              ))}
            </ul>
            <p className="field__note">{t.m08.minimizationNote}</p>
          </section>

          <section className="scope-block">
            <p className="detail-section__label">{t.m08.connectionLabel}</p>
            <button type="button" className="btn btn--secondary" disabled>
              {t.m08.connectionFuture}
            </button>
          </section>

          <div className="cta-row">
            <button type="button" className="btn btn--primary" onClick={handleImport}>
              {t.m08.importCta}
            </button>
            <button type="button" className="btn btn--ghost" onClick={onReject}>
              {t.m08.rejectCta}
            </button>
          </div>
        </>
      )}
    </main>
  );
}
