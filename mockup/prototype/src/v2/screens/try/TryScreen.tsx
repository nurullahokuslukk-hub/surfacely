import { useEffect, useId, useState, type ReactNode } from "react";
import { useI18n } from "../../../i18n";
import { demoProject } from "../../../data";
import { useV2I18n } from "../../i18n";
import { useIndiaMarket } from "../../india/IndiaMarketContext";
import { useV2Session } from "../../state/V2SessionProvider";
import type { IndiaPlatform, IndiaStage, IndiaSurface } from "../../state/session";
import { enterWorkspace } from "../../utils/enterWorkspace";
import type { FindingId } from "../../data/v1Adapter";
import { V2ProductChrome } from "../../components/ProductChrome";
import { V2FindingDetailSections } from "../../components/FindingDetail";
import { V2DecisionBadge } from "../../components/DecisionBadge";
import {
  V2Button,
  V2Card,
  V2SegmentedControl,
} from "../../components/primitives";

const ANALYSIS_LAYERS = [
  { key: "layer1" as const, log: "log1" as const },
  { key: "layer2" as const, log: "log2" as const },
  { key: "layer3" as const, log: "log3" as const },
  { key: "layer4" as const, log: "log4" as const },
] as const;

type TryStep = "TRY_INPUT" | "TRY_SCOPE" | "TRY_ANALYSIS" | "TRY_RESULTS" | "TRY_FINDING";

const TRY_STEPS: readonly { route: TryStep; labelKey: "stepInput" | "stepScope" | "stepAnalysis" | "stepResults" }[] = [
  { route: "TRY_INPUT", labelKey: "stepInput" },
  { route: "TRY_SCOPE", labelKey: "stepScope" },
  { route: "TRY_ANALYSIS", labelKey: "stepAnalysis" },
  { route: "TRY_RESULTS", labelKey: "stepResults" },
];

function TryShell({ step, children }: { step: TryStep; children: ReactNode }) {
  const { t } = useV2I18n();
  const stepIndex = TRY_STEPS.findIndex((s) => s.route === step);

  return (
    <div className="v2-try-shell">
      <ol className="v2-try-shell__pills" aria-label={t.try.analysis.label}>
        {TRY_STEPS.map((item, index) => {
          const stateAttr =
            index < stepIndex || (step === "TRY_FINDING" && item.route === "TRY_RESULTS")
              ? "done"
              : index === stepIndex
                ? "active"
                : "idle";
          return (
            <li key={item.route} className="v2-try-shell__pill" data-state={stateAttr}>
              {t.try.shell[item.labelKey]}
            </li>
          );
        })}
      </ol>
      <div className="v2-try-shell__stage">{children}</div>
    </div>
  );
}

function TryAnalysis() {
  const { t } = useV2I18n();
  const { state, dispatch } = useV2Session();
  const [stepIndex, setStepIndex] = useState(0);
  const delay = state.reduceMotion ? 0 : 950;

  useEffect(() => {
    if (stepIndex >= ANALYSIS_LAYERS.length) {
      dispatch({ type: "SET_ANALYSIS_COMPLETE", complete: true });
      const doneDelay = delay === 0 ? 0 : 600;
      const finish = window.setTimeout(() => {
        dispatch({ type: "SET_ROUTE", route: "TRY_RESULTS" });
      }, doneDelay);
      return () => window.clearTimeout(finish);
    }
    if (delay === 0) {
      setStepIndex(ANALYSIS_LAYERS.length);
      return;
    }
    const timer = window.setTimeout(() => setStepIndex((i) => i + 1), delay);
    return () => window.clearTimeout(timer);
  }, [stepIndex, delay, dispatch]);

  const progress = Math.min(100, Math.round((stepIndex / ANALYSIS_LAYERS.length) * 100));

  return (
    <V2ProductChrome onBack={() => dispatch({ type: "SET_ROUTE", route: "TRY_SCOPE" })}>
      <TryShell step="TRY_ANALYSIS">
        <h1 className="v2-product-title">{t.try.analysis.title}</h1>
        <p className="v2-product-lede">{t.try.analysis.label}</p>

        <div className="v2-analysis-stage v2-analysis-stage--framed" aria-busy={stepIndex < ANALYSIS_LAYERS.length}>
        <div className="v2-analysis-stage__orbit" aria-hidden="true" />
        <span className="v2-sr-only">{t.try.analysis.orbitAria}</span>
        <div className="v2-analysis-stage__content">
          <div
            className="v2-analysis-beam"
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={progress}
            aria-label={t.try.analysis.progressAria}
          >
            <div className="v2-analysis-beam__fill" style={{ width: `${progress}%` }} />
          </div>

          <ol className="v2-analysis-pipeline">
            {ANALYSIS_LAYERS.map((layer, i) => {
              const stateAttr =
                i < stepIndex ? "done" : i === stepIndex ? "active" : "idle";
              const titleKey = `${layer.key}Title` as "layer1Title" | "layer2Title" | "layer3Title" | "layer4Title";
              const bodyKey = `${layer.key}Body` as "layer1Body" | "layer2Body" | "layer3Body" | "layer4Body";
              return (
                <li key={layer.key} className="v2-analysis-pipeline__stage" data-state={stateAttr}>
                  <span className="v2-analysis-pipeline__index">0{i + 1}</span>
                  <p className="v2-analysis-pipeline__title">{t.try.analysis[titleKey]}</p>
                  <p className="v2-analysis-pipeline__body">{t.try.analysis[bodyKey]}</p>
                </li>
              );
            })}
          </ol>

          <ul className="v2-analysis-log" aria-live="polite">
            {ANALYSIS_LAYERS.map((layer, i) => (
              <li
                key={layer.log}
                className="v2-analysis-log__item"
                data-visible={i < stepIndex ? "true" : "false"}
              >
                {t.try.analysis[layer.log]}
              </li>
            ))}
          </ul>
        </div>
        </div>
      </TryShell>
    </V2ProductChrome>
  );
}

function TryInput() {
  const { t, indiaActive } = useV2I18n();
  const { active: indiaMarket } = useIndiaMarket();
  const india = indiaActive || indiaMarket;
  const { t: v1 } = useI18n();
  const { state, dispatch } = useV2Session();
  const urlId = useId();
  const descId = useId();
  const [url, setUrl] = useState(state.projectInput || demoProject.demoUrl);
  const [desc, setDesc] = useState(state.projectInput || v1.m02.prelaunchDemoText);
  const [urlErr, setUrlErr] = useState("");
  const [descErr, setDescErr] = useState("");
  const [indiaErr, setIndiaErr] = useState("");

  const continueFlow = () => {
    if (india) {
      if (!state.indiaStage) {
        setIndiaErr(t.india.try.errStage);
        return;
      }
      if (!state.indiaPlatform) {
        setIndiaErr(t.india.try.errPlatform);
        return;
      }
      if (state.indiaSurfaces.length === 0) {
        setIndiaErr(t.india.try.errSurfaces);
        return;
      }
      setIndiaErr("");
      dispatch({ type: "SET_PROJECT_INPUT", value: "synthetic_india_validation" });
      dispatch({ type: "SET_ROUTE", route: "TRY_SCOPE" });
      return;
    }

    if (state.projectMode === "published") {
      if (!url.trim() || !url.includes(".")) {
        setUrlErr(t.try.input.errUrl);
        return;
      }
      setUrlErr("");
      dispatch({ type: "SET_PROJECT_INPUT", value: url.trim() });
    } else {
      if (desc.trim().length < 20) {
        setDescErr(t.try.input.errShort);
        return;
      }
      setDescErr("");
      dispatch({ type: "SET_PROJECT_INPUT", value: desc.trim() });
    }
    dispatch({ type: "SET_ROUTE", route: "TRY_SCOPE" });
  };

  return (
    <V2ProductChrome onBack={() => dispatch({ type: "SET_ROUTE", route: "SITE_HOME" })}>
      <TryShell step="TRY_INPUT">
        <h1 className="v2-product-title">{t.try.input.title}</h1>

      {india ? (
        <>
          <p className="v2-india-validation-banner" data-source="synthetic_india_validation">
            {t.india.validationLabel}
          </p>
          <fieldset className="v2-india-fieldset">
            <legend>{t.india.try.stageTitle}</legend>
            {(
              [
                ["prelaunch", t.india.try.prelaunch],
                ["beta", t.india.try.beta],
                ["published", t.india.try.published],
              ] as const
            ).map(([id, label]) => (
              <label key={id} className="v2-india-option">
                <input
                  type="radio"
                  name="india-stage"
                  checked={state.indiaStage === id}
                  onChange={() => dispatch({ type: "SET_INDIA_STAGE", stage: id as IndiaStage })}
                />
                {label}
              </label>
            ))}
          </fieldset>
          <fieldset className="v2-india-fieldset">
            <legend>{t.india.try.platformTitle}</legend>
            {(
              [
                ["android", t.india.try.android],
                ["web", t.india.try.web],
                ["ios", t.india.try.ios],
                ["other", t.india.try.other],
              ] as const
            ).map(([id, label]) => (
              <label key={id} className="v2-india-option">
                <input
                  type="radio"
                  name="india-platform"
                  checked={state.indiaPlatform === id}
                  onChange={() =>
                    dispatch({ type: "SET_INDIA_PLATFORM", platform: id as IndiaPlatform })
                  }
                />
                {label}
              </label>
            ))}
          </fieldset>
          <fieldset className="v2-india-fieldset">
            <legend>{t.india.try.surfacesTitle}</legend>
            <p className="v2-field__hint">{t.india.try.surfacesExplain}</p>
            <p className="v2-field__hint">{t.india.try.surfacesMax}</p>
            {(
              [
                ["landing", t.india.try.surfaceLanding],
                ["play", t.india.try.surfacePlay],
                ["screenshot", t.india.try.surfaceScreenshot],
                ["readme", t.india.try.surfaceReadme],
              ] as const
            ).map(([id, label]) => (
              <label key={id} className="v2-india-option">
                <input
                  type="checkbox"
                  checked={state.indiaSurfaces.includes(id as IndiaSurface)}
                  onChange={() =>
                    dispatch({ type: "TOGGLE_INDIA_SURFACE", surface: id as IndiaSurface })
                  }
                />
                {label}
              </label>
            ))}
          </fieldset>
          <p className="v2-field__hint">{t.india.try.privacyHint}</p>
          <p className="v2-field__hint">{t.india.try.redactionHint}</p>
          {indiaErr ? (
            <p className="v2-field__error" role="alert">
              {indiaErr}
            </p>
          ) : null}
        </>
      ) : (
        <>
      <V2SegmentedControl
        label={t.try.input.title}
        value={state.projectMode}
        onChange={(mode) => dispatch({ type: "SET_PROJECT_MODE", mode })}
        options={[
          { id: "published" as const, label: t.try.input.published },
          { id: "prelaunch" as const, label: t.try.input.prelaunch },
        ]}
      />
      <p className="v2-demo-chip">{t.try.input.demoValue}</p>

      {state.projectMode === "published" ? (
        <div className="v2-field">
          <label className="v2-field__label" htmlFor={urlId}>
            {t.try.input.urlLabel}
          </label>
          <p className="v2-field__hint">{t.try.input.urlHelp}</p>
          <input
            id={urlId}
            className="v2-field__input"
            type="text"
            inputMode="url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            aria-invalid={urlErr ? true : undefined}
            aria-describedby={urlErr ? `${urlId}-err` : undefined}
          />
          {urlErr ? (
            <p id={`${urlId}-err`} className="v2-field__error" role="alert">
              {urlErr}
            </p>
          ) : null}
        </div>
      ) : (
        <div className="v2-field">
          <label className="v2-field__label" htmlFor={descId}>
            {t.try.input.descLabel}
          </label>
          <p className="v2-field__hint">{t.try.input.descHelp}</p>
          <textarea
            id={descId}
            className="v2-field__input v2-field__textarea"
            rows={4}
            value={desc}
            onChange={(e) => setDesc(e.target.value)}
            aria-invalid={descErr ? true : undefined}
            aria-describedby={descErr ? `${descId}-err` : undefined}
          />
          {descErr ? (
            <p id={`${descId}-err`} className="v2-field__error" role="alert">
              {descErr}
            </p>
          ) : null}
        </div>
      )}

      </>
      )}

      <V2Button variant="primary" onClick={continueFlow} data-testid="v2-try-continue">
        {t.try.input.continue}
      </V2Button>
      </TryShell>
    </V2ProductChrome>
  );
}

function TryScope() {
  const { t, indiaActive } = useV2I18n();
  const { active: indiaMarket } = useIndiaMarket();
  const india = indiaActive || indiaMarket;
  const { state, dispatch } = useV2Session();
  const [err, setErr] = useState("");

  const toggle = (key: string, value: boolean) => {
    if (key === "listing_snapshot" && !value) return;
    dispatch({
      type: "SET_AUDIT_SCOPE",
      scope: { ...state.auditScope, [key]: value },
    });
  };

  const run = () => {
    if (!india && !state.auditScope.listing_snapshot) {
      setErr(t.try.scope.errRequired);
      return;
    }
    setErr("");
    dispatch({ type: "SET_ANALYSIS_COMPLETE", complete: false });
    dispatch({ type: "SET_ROUTE", route: "TRY_ANALYSIS" });
  };

  return (
    <V2ProductChrome onBack={() => dispatch({ type: "SET_ROUTE", route: "TRY_INPUT" })}>
      <TryShell step="TRY_SCOPE">
        <h1 className="v2-product-title">{t.try.scope.title}</h1>
      {india ? (
        <p className="v2-field__hint">{t.india.try.surfacesExplain}</p>
      ) : (
      <ul className="v2-scope-list">
        <li className="v2-scope-list__item">
          <span className="v2-scope-list__tag v2-scope-list__tag--required">{t.try.scope.required}</span>
          <span>{t.try.scope.requiredItem}</span>
          <input
            type="checkbox"
            checked={state.auditScope.listing_snapshot ?? true}
            disabled
            aria-label={t.try.scope.requiredItem}
          />
        </li>
        <li className="v2-scope-list__item">
          <span className="v2-scope-list__tag">{t.try.scope.optional}</span>
          <span>{t.try.scope.optionalItem}</span>
          <input
            type="checkbox"
            checked={state.auditScope.audience_promise ?? false}
            onChange={(e) => toggle("audience_promise", e.target.checked)}
            aria-label={t.try.scope.optionalItem}
          />
        </li>
        <li className="v2-scope-list__item v2-scope-list__item--excluded">
          <span className="v2-scope-list__tag">{t.try.scope.notRequested}</span>
          <span>{t.try.scope.excluded}</span>
        </li>
      </ul>
      )}
      {err ? (
        <p className="v2-field__error" role="alert">
          {err}
        </p>
      ) : null}
      <V2Button variant="primary" onClick={run} data-testid="v2-try-run">
        {t.try.scope.run}
      </V2Button>
      </TryShell>
    </V2ProductChrome>
  );
}

function TryResults() {
  const { t, indiaActive } = useV2I18n();
  const { active: indiaMarket } = useIndiaMarket();
  const india = indiaActive || indiaMarket;
  const { t: v1 } = useI18n();
  const { state, dispatch } = useV2Session();

  const openFinding = (id: FindingId) => {
    dispatch({ type: "SELECT_FINDING", id });
    dispatch({ type: "SET_ROUTE", route: "TRY_FINDING" });
  };

  const saveContinue = () => {
    enterWorkspace(dispatch);
  };

  return (
    <V2ProductChrome onBack={() => dispatch({ type: "SET_ROUTE", route: "TRY_SCOPE" })}>
      <TryShell step="TRY_RESULTS">
        <h1 className="v2-product-title">{t.try.results.title}</h1>
      <p className="v2-product-lede">{t.try.results.subtitle}</p>
      {india ? (
        <section className="v2-india-primary-finding" data-source="synthetic_india_validation" data-testid="v2-india-primary-finding">
          <p className="v2-india-validation-banner">{t.india.result.syntheticLabel}</p>
          <h2 className="v2-ws-panel-title">{t.india.result.primaryTitle}</h2>
          <p className="v2-field__hint">{t.india.result.primaryBody}</p>
          <dl className="v2-india-evidence-chain">
            <div><dt>{t.india.result.sourceEvidence}</dt><dd>Demo landing hero line 1 · synthetic</dd></div>
            <div><dt>{t.india.result.observation}</dt><dd>First-screen copy names invoice workflow only</dd></div>
            <div><dt>{t.india.result.inference}</dt><dd>Promise breadth differs between surfaces</dd></div>
            <div><dt>{t.india.result.finding}</dt><dd>{t.india.result.primaryTitle}</dd></div>
            <div><dt>{t.india.result.recommendation}</dt><dd>Align hero and first-screen to one user job</dd></div>
            <div><dt>{t.india.result.userDecision}</dt><dd>{t.ai.userDecisionRequired}</dd></div>
          </dl>
          <V2Button variant="secondary" onClick={() => openFinding(state.findings[0].id)}>
            {t.india.result.evidenceLink}
          </V2Button>
        </section>
      ) : null}
      <p className="v2-score-note">{t.try.results.noScore}</p>

      <section className="v2-conflict" aria-labelledby="v2-conflict-title">
        <h2 id="v2-conflict-title" className="v2-sr-only">
          {t.try.results.conflictTitle}
        </h2>
        <article className="v2-conflict__col">
          <p className="v2-conflict__label">{t.try.results.conflictLeftLabel}</p>
          <p className="v2-conflict__text">{t.try.results.conflictLeft}</p>
        </article>
        <span className="v2-conflict__vs" aria-hidden="true">
          {t.try.results.vs}
        </span>
        <article className="v2-conflict__col v2-conflict__col--right">
          <p className="v2-conflict__label">{t.try.results.conflictRightLabel}</p>
          <p className="v2-conflict__text">{t.try.results.conflictRight}</p>
        </article>
      </section>
      <p className="v2-field__hint">{t.try.results.conflictNote}</p>

      <section className="v2-scope-map" aria-labelledby="v2-scope-map-title">
        <h2 id="v2-scope-map-title" className="v2-ws-panel-title">
          {t.try.results.scopeMapTitle}
        </h2>
        <p className="v2-field__hint">{t.try.results.scopeMapBody}</p>
        <ul className="v2-scope-map__rows">
          <li className="v2-scope-map__row">
            <span>{t.try.results.scopeRow1In}</span>
            <span>{t.try.results.scopeRow1Out}</span>
          </li>
          <li
            className="v2-scope-map__row"
            data-dimmed={state.auditScope.audience_promise ? "false" : "true"}
          >
            <span>{t.try.results.scopeRow2In}</span>
            <span>{t.try.results.scopeRow2Out}</span>
          </li>
          <li className="v2-scope-map__row" data-dimmed="true">
            <span>{t.try.results.scopeRow3In}</span>
            <span>{t.try.results.scopeRow3Out}</span>
          </li>
        </ul>
      </section>

      <div className="v2-finding-grid v2-finding-grid--collage">
        {state.findings.map((finding) => (
          <V2Card key={finding.id} className="v2-finding-card">
            <div className="v2-finding-card__head">
              <span lang="en">{finding.id}</span>
              <V2DecisionBadge decision={state.decisions[finding.id]} />
            </div>
            <h2 className="v2-finding-card__title">{v1.findings[finding.id].title}</h2>
            <p className="v2-finding-card__meta">{v1.findings[finding.id].observation}</p>
            <V2Button variant="secondary" onClick={() => openFinding(finding.id)}>
              {t.try.results.openFinding}
            </V2Button>
          </V2Card>
        ))}
      </div>

      <section className="v2-save-section" aria-labelledby="v2-save-heading">
        <h2 id="v2-save-heading" className="v2-sr-only">
          {t.try.results.saveContinue}
        </h2>
        <p className="v2-field__hint">{t.try.results.saveWhy}</p>
        <div className="v2-action-row">
          <V2Button
            variant="primary"
            disabled={!state.hasSeenFirstValue}
            aria-describedby={!state.hasSeenFirstValue ? "save-hint" : undefined}
            onClick={saveContinue}
          >
            {t.try.results.saveContinue}
          </V2Button>
          <V2Button variant="ghost" onClick={() => dispatch({ type: "SET_ROUTE", route: "ALT_STATES" })}>
            {t.try.results.openAlt}
          </V2Button>
        </div>
        {!state.hasSeenFirstValue ? (
          <p id="save-hint" className="v2-field__hint" role="status">
            {t.try.results.saveContinueDisabledHint}
          </p>
        ) : null}
        <p className="v2-field__hint">{t.try.results.skipSaveHint}</p>
      </section>
      </TryShell>
    </V2ProductChrome>
  );
}

function TryFinding() {
  const { t } = useV2I18n();
  const { t: v1 } = useI18n();
  const { state, dispatch } = useV2Session();
  const findingId = state.selectedFindingId ?? state.findings[0].id;

  return (
    <V2ProductChrome onBack={() => dispatch({ type: "SET_ROUTE", route: "TRY_RESULTS" })}>
      <TryShell step="TRY_FINDING">
        <h1 className="v2-product-title">{v1.findings[findingId].title}</h1>
      <V2FindingDetailSections
        findingId={findingId}
        decision={state.decisions[findingId]}
        onDecision={(kind) => dispatch({ type: "SET_DECISION", id: findingId, decision: kind })}
      />
      <V2Button variant="ghost" onClick={() => dispatch({ type: "SET_ROUTE", route: "TRY_RESULTS" })}>
        {t.try.finding.back}
      </V2Button>
      </TryShell>
    </V2ProductChrome>
  );
}

export function TryScreen() {
  const { state } = useV2Session();
  switch (state.route) {
    case "TRY_INPUT":
      return <TryInput />;
    case "TRY_SCOPE":
      return <TryScope />;
    case "TRY_ANALYSIS":
      return <TryAnalysis />;
    case "TRY_RESULTS":
      return <TryResults />;
    case "TRY_FINDING":
      return <TryFinding />;
    default:
      return <TryInput />;
  }
}
