import { useState } from "react";
import { useV2I18n, type Locale } from "../i18n";
import { useV2Session } from "../state/V2SessionProvider";
import { V2_ROUTES, routeFamily, type V2Route } from "../routes/v2Routes";
import {
  V2Badge,
  V2Button,
  V2Card,
  V2DataListRow,
  V2DataTable,
  V2Dialog,
  V2Disclosure,
  V2EmptyState,
  V2ErrorState,
  V2FilterChip,
  V2IconButton,
  V2InlineNotice,
  V2InspectorShell,
  V2Link,
  V2LoadingState,
  V2MetricCard,
  V2MiniChart,
  V2ProductPreviewFrame,
  V2SectionHeading,
  V2SegmentedControl,
  V2Skeleton,
  V2SyntheticLabel,
  V2Tabs,
  V2WorkspaceRail,
  V2WorkspaceTopbar,
} from "./primitives";

const MARK_URL = "/brand/surfacely-mark.png";

/**
 * Phase 05 internal component showcase (debug).
 * Default V2 surface is SITE_HOME (Aşama 06). Reachable via `?v2debug=showcase`.
 * Visible copy from approved V2 keys only.
 */
export function ComponentShowcase() {
  const { t, locale, setLocale, reduceMotion, setReduceMotion, resetDemo } = useV2I18n();
  const { state, dispatch } = useV2Session();

  const [segment, setSegment] = useState<"list" | "board">("list");
  const [tab, setTab] = useState("evidence");
  const [chipOn, setChipOn] = useState(false);
  const [disclosureOpen, setDisclosureOpen] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [railItem, setRailItem] = useState("overview");
  const [showLoading, setShowLoading] = useState(false);
  const [showError, setShowError] = useState(false);
  const [showEmpty, setShowEmpty] = useState(false);
  const [showSkeleton, setShowSkeleton] = useState(false);
  const chartSummaryId = "v2-chart-summary";

  const setRoute = (route: V2Route) => dispatch({ type: "SET_ROUTE", route });

  const tabEvidencePanel = (
    <V2DataListRow
      primary={<span lang="en">F-001</span>}
      meta={t.common.exampleOnly}
    />
  );

  return (
    <div className="v2-theme v2-grid-bg v2-shell" lang={locale === "enIn" ? "en-IN" : locale}>
      <div className="v2-persistent-banner" role="status">
        {t.status.persistent}
      </div>
      <a className="v2-skip-link" href="#v2-showcase-main">
        {t.aria.skipToContent}
      </a>

      <V2WorkspaceTopbar
        brand={
          <>
            <img className="v2-topbar__logo" src={MARK_URL} alt={t.brand.logoAlt} width={32} height={32} />
            <span className="v2-topbar__name">Surfacely</span>
            <V2SyntheticLabel>{t.status.persistent}</V2SyntheticLabel>
          </>
        }
        actions={
          <>
            <V2Button variant="ghost" onClick={() => setSettingsOpen(true)} aria-haspopup="dialog" aria-label={t.aria.openSettings}>
              {t.settings.title}
            </V2Button>
            <V2IconButton label={t.nav.back} onClick={() => setRoute("SITE_HOME")}>
              ←
            </V2IconButton>
          </>
        }
      />

      <div className="v2-workspace-layout">
        <V2WorkspaceRail
          current={railItem}
          onSelect={setRailItem}
          label={t.common.thisSession}
          items={[
            { id: "overview", label: t.common.thisSession },
            { id: "primitives", label: t.common.demoData },
          ]}
          disclosure={
            <V2Disclosure
              summary={t.common.simulated}
              expanded={disclosureOpen}
              onToggle={() => setDisclosureOpen((v) => !v)}
            >
              <p>{t.common.noNetwork}</p>
            </V2Disclosure>
          }
        />

        <main id="v2-showcase-main" className="v2-main">
          <V2SectionHeading
            level={1}
            title={t.settings.title}
            subtitle={t.common.notRealUserData}
          />

          <div className="v2-showcase-grid">
            <V2InlineNotice>{t.tooltip.synthetic}</V2InlineNotice>

            <V2Card elevated>
              <V2SectionHeading title={t.common.demoData} subtitle={t.common.mock} />
              <div className="v2-showcase-row">
                <V2Button variant="primary">{t.success.generic}</V2Button>
                <V2Button variant="secondary">{t.settings.language}</V2Button>
                <V2Button variant="ghost">{t.nav.back}</V2Button>
                <V2Button variant="danger">{t.error.generic}</V2Button>
                <V2Button variant="primary" loading>
                  {t.loading.generic}
                </V2Button>
                <V2Link href="#v2-showcase-main">{t.aria.skipToContent}</V2Link>
              </div>
              <div className="v2-showcase-row">
                <V2Badge tone="info">{t.common.synthetic}</V2Badge>
                <V2Badge tone="success">{t.success.generic}</V2Badge>
                <V2Badge tone="warning">{t.common.notMeasured}</V2Badge>
                <V2Badge tone="violet">{t.common.simulated}</V2Badge>
              </div>
            </V2Card>

            <V2Card>
              <V2SectionHeading title={t.common.exampleOnly} subtitle={t.common.notMeasured} />
              <div className="v2-metric-grid">
                <V2MetricCard label={t.common.demoData} value="3" hint={t.common.notMeasured} />
                <V2MetricCard label={t.common.thisSession} value="—" hint={t.common.exampleOnly} />
              </div>
              <V2MiniChart summary={`${t.common.notMeasured} — ${t.common.exampleOnly}`} titleId={chartSummaryId} />
            </V2Card>

            <V2Card>
              <V2SegmentedControl
                label={t.settings.language}
                options={[
                  { id: "list" as const, label: t.nav.step },
                  { id: "board" as const, label: t.common.mock },
                ]}
                value={segment}
                onChange={setSegment}
              />
              <div style={{ marginTop: "var(--v2-space-4)" }}>
                <V2Tabs
                  label={t.common.demoData}
                  activeId={tab}
                  onChange={setTab}
                  tabs={[
                    { id: "evidence", label: t.common.synthetic, panel: tabEvidencePanel },
                    { id: "decision", label: t.common.mock, panel: <p>{t.common.thisSession}</p> },
                  ]}
                />
              </div>
              <div className="v2-showcase-row" style={{ marginTop: "var(--v2-space-4)" }}>
                <V2FilterChip label={t.common.synthetic} pressed={chipOn} onToggle={() => setChipOn((v) => !v)} />
              </div>
            </V2Card>

            <V2Card>
              <V2DataTable
                caption={t.common.demoData}
                headers={[
                  <span lang="en" key="id">
                    id
                  </span>,
                  <span lang="en" key="source_type">
                    source_type
                  </span>,
                ]}
                rows={state.findings.map((f) => [
                  <span lang="en" key={`${f.id}-id`}>
                    {f.id}
                  </span>,
                  <span lang="en" key={`${f.id}-source`}>
                    {f.source_type}
                  </span>,
                ])}
              />
            </V2Card>

            <V2ProductPreviewFrame label={t.common.demoData}>
              <p>{t.common.notRealUserData}</p>
              <p>{t.common.noNetwork}</p>
            </V2ProductPreviewFrame>

            <V2Card>
              <V2SectionHeading title={t.loading.generic} />
              <div className="v2-showcase-row">
                <V2Button variant="secondary" onClick={() => setShowLoading((v) => !v)}>
                  {t.loading.generic}
                </V2Button>
                <V2Button variant="secondary" onClick={() => setShowError((v) => !v)}>
                  {t.error.generic}
                </V2Button>
                <V2Button variant="secondary" onClick={() => setShowEmpty((v) => !v)}>
                  {t.empty.generic}
                </V2Button>
                <V2Button variant="secondary" onClick={() => setShowSkeleton((v) => !v)}>
                  <span lang="en">skeleton</span>
                </V2Button>
                <V2Button variant="primary" onClick={() => setDialogOpen(true)}>
                  {t.settings.dialogLabel}
                </V2Button>
              </div>
              {showLoading ? <V2LoadingState message={t.loading.generic} /> : null}
              {showError ? <V2ErrorState message={t.error.generic} /> : null}
              {showEmpty ? <V2EmptyState message={t.empty.generic} /> : null}
              {showSkeleton ? (
                <div style={{ display: "grid", gap: "var(--v2-space-2)", marginTop: "var(--v2-space-4)" }}>
                  <V2Skeleton height="2rem" />
                  <V2Skeleton height="1rem" />
                </div>
              ) : null}
            </V2Card>

            <section aria-label={t.status.persistent}>
              <p className="v2-route-meta">
                <span lang="en">{state.route}</span>
                {" · "}
                <span lang="en">{routeFamily(state.route)}</span>
                {" · "}
                <span lang="en">{segment}</span>
                {" · "}
                <span lang="en">{String(state.hasSeenFirstValue)}</span>
              </p>
              <div className="v2-route-debug" role="group" aria-label={t.common.mock}>
                {V2_ROUTES.map((route) => (
                  <V2Button
                    key={route}
                    variant={state.route === route ? "primary" : "ghost"}
                    className="v2-route-debug__btn"
                    aria-current={state.route === route ? "page" : undefined}
                    onClick={() => setRoute(route)}
                  >
                    <span lang="en">{route}</span>
                  </V2Button>
                ))}
              </div>
            </section>
          </div>
        </main>

        <V2InspectorShell label={t.common.demoData}>
          <V2SectionHeading title={t.common.thisSession} subtitle={t.common.exampleOnly} />
          <V2InlineNotice tone="success">{t.success.generic}</V2InlineNotice>
        </V2InspectorShell>
      </div>

      <V2Dialog open={dialogOpen} onClose={() => setDialogOpen(false)} label={t.settings.dialogLabel} locale={locale}>
        <V2SectionHeading title={t.settings.title} subtitle={t.settings.reduceMotionHint} />
        <div className="v2-showcase-row">
          <V2Button variant="primary" onClick={() => setDialogOpen(false)} aria-label={t.aria.closeDialog}>
            {t.settings.close}
          </V2Button>
        </div>
      </V2Dialog>

      <V2Dialog open={settingsOpen} onClose={() => setSettingsOpen(false)} label={t.settings.dialogLabel} locale={locale}>
        <h2 className="v2-section-heading__title">{t.settings.title}</h2>
        <div className="v2-settings-panel__row">
          <span>{t.settings.language}</span>
          <div className="v2-settings-panel__actions">
            {(["tr", "hi"] as const satisfies readonly Locale[]).map((loc) => (
              <V2Button
                key={loc}
                variant={locale === loc ? "primary" : "secondary"}
                aria-pressed={locale === loc}
                onClick={() => setLocale(loc)}
              >
                {loc === "tr" ? t.meta.nameTr : t.meta.nameHi}
              </V2Button>
            ))}
          </div>
        </div>
        <label className="v2-settings-panel__row">
          <input
            type="checkbox"
            checked={reduceMotion}
            onChange={(e) => setReduceMotion(e.target.checked)}
          />
          <span>{t.settings.reduceMotion}</span>
          <span className="v2-settings-panel__hint">{t.settings.reduceMotionHint}</span>
        </label>
        <V2Button variant="secondary" onClick={resetDemo}>
          {t.settings.resetDemo}
        </V2Button>
        <p className="v2-settings-panel__hint">{t.settings.resetDemoHint}</p>
        <V2Button variant="ghost" onClick={() => setSettingsOpen(false)}>
          {t.settings.close}
        </V2Button>
      </V2Dialog>
    </div>
  );
}

/** @deprecated Phase 04 name — routes still import PrepSurface alias. */
export const PrepSurface = ComponentShowcase;
