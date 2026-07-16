import { useState, type ReactNode } from "react";
import type { V2Route } from "../../routes/v2Routes";
import { useV2I18n } from "../../i18n";
import { useV2Session } from "../../state/V2SessionProvider";
import { V2WorkspaceInspector } from "../../components/WorkspaceInspector";
import { V2SettingsIconTrigger, V2SettingsPanel } from "../../components/V2SettingsPanel";
import { V2Button, V2SyntheticLabel } from "../../components/primitives";
import { DEMO_WORKSPACE_IDENTITY } from "../../utils/enterWorkspace";
import { DEMO_PROJECTS, MARK_URL, NAV_SECTIONS, RAIL_ROUTES, RailIcon } from "./workspaceConstants";

export function WorkspaceShell({ children }: { children: ReactNode }) {
  const { t, locale } = useV2I18n();
  const { state, dispatch } = useV2Session();
  const [profileOpen, setProfileOpen] = useState(false);

  const activeProject = t.ws.projects[state.activeProjectId];
  const routeLabel = (id: V2Route) =>
    RAIL_ROUTES.find((r) => r.id === id)?.labelKey
      ? t.ws.rail[RAIL_ROUTES.find((r) => r.id === id)!.labelKey]
      : id;

  const selectRoute = (id: V2Route) => dispatch({ type: "SET_ROUTE", route: id });

  const showInspector =
    state.selectedFindingId &&
    (state.route === "WS_FINDINGS" ||
      state.route === "WS_EVIDENCE" ||
      state.route === "WS_FINDING");

  return (
    <div className="v2-theme v2-shell v2-workspace v2-workspace-command v2-ma-workspace" lang={locale}>
      <a className="v2-skip-link" href="#v2-ws-main">
        {t.aria.skipToContent}
      </a>

      <div className="v2-ma-shell">
        <nav className="v2-ma-icon-rail" aria-label={t.aria.rail}>
          <div className="v2-ma-icon-rail__mark" aria-hidden="true">
            <img src={MARK_URL} alt="" width={22} height={22} />
          </div>
          {RAIL_ROUTES.map((item) => (
            <button
              key={item.id}
              type="button"
              className="v2-ma-icon-rail__btn"
              aria-current={
                state.route === item.id || (state.route === "WS_FINDING" && item.id === "WS_FINDINGS")
                  ? "page"
                  : undefined
              }
              aria-label={t.ws.rail[item.labelKey]}
              onClick={() => selectRoute(item.id)}
            >
              <RailIcon kind={item.icon} />
            </button>
          ))}
        </nav>

        <nav className="v2-ma-side-nav" aria-label={t.aria.sideNav}>
          <div className="v2-ma-side-nav__brand">
            <span className="v2-ma-side-nav__brand-name">Surfacely</span>
            <span className="v2-ma-side-nav__brand-meta">{t.ws.header.consoleLabel}</span>
          </div>

          <div className="v2-ma-side-nav__section v2-ma-side-nav__section--projects">
            <p className="v2-ma-side-nav__label v2-ma-side-nav__label--projects">{t.ws.rail.projects}</p>
            <ul className="v2-ma-side-nav__list v2-ma-side-nav__list--projects">
              {DEMO_PROJECTS.map((id) => {
                const project = t.ws.projects[id];
                const active = state.activeProjectId === id;
                const initials = project.name.slice(0, 2).toUpperCase();
                return (
                  <li key={id}>
                    <button
                      type="button"
                      className="v2-ma-side-nav__project v2-ma-side-nav__project--card"
                      data-active={active ? "true" : "false"}
                      aria-current={active ? "true" : undefined}
                      onClick={() => {
                        dispatch({ type: "SET_ACTIVE_PROJECT", id });
                        dispatch({ type: "SET_ROUTE", route: "WS_OVERVIEW" });
                      }}
                    >
                      <span
                        className={`v2-ma-side-nav__project-icon v2-ma-project-icon--${id}`}
                        aria-hidden="true"
                      >
                        {initials}
                      </span>
                      <span className="v2-ma-side-nav__project-copy">
                        <span className="v2-ma-side-nav__project-name">{project.name}</span>
                        <span className="v2-ma-side-nav__project-meta">{project.status}</span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          {NAV_SECTIONS.map((section) => (
            <div key={section.labelKey} className="v2-ma-side-nav__section">
              <p className="v2-ma-side-nav__label">{t.ws.rail[section.labelKey]}</p>
              <ul className="v2-ma-side-nav__list">
                {section.routes.map((routeId) => (
                  <li key={routeId}>
                    <button
                      type="button"
                      className="v2-ma-side-nav__link"
                      aria-current={
                        state.route === routeId ||
                        (state.route === "WS_FINDING" && routeId === "WS_FINDINGS")
                          ? "page"
                          : undefined
                      }
                      onClick={() => selectRoute(routeId)}
                    >
                      {routeLabel(routeId)}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="v2-ma-side-nav__promo">
            <p className="v2-ma-side-nav__promo-title">{t.ws.rail.promoTitle}</p>
            <p className="v2-ma-side-nav__promo-body">{t.ws.rail.promoBody}</p>
          </div>
        </nav>

        <div className="v2-ma-main">
          <header className="v2-ma-topbar" aria-label={t.aria.topbar}>
            <div className="v2-ma-topbar__leading">
              <V2Button
                variant="ghost"
                onClick={() => dispatch({ type: "SET_ROUTE", route: "SITE_HOME" })}
              >
                {t.nav.back}
              </V2Button>
              <p className="v2-ma-topbar__page">{routeLabel(state.route === "WS_FINDING" ? "WS_FINDINGS" : state.route)}</p>
            </div>
            <div className="v2-ma-topbar__search-wrap">
              <input
                type="search"
                className="v2-ma-topbar__search"
                placeholder={t.ws.header.searchPlaceholder}
                aria-label={t.ws.header.searchPlaceholder}
                readOnly
              />
            </div>
            <div className="v2-ma-topbar__actions">
              <V2SyntheticLabel>{t.ws.header.synthetic}</V2SyntheticLabel>
              <V2SettingsPanel renderTrigger={(open) => <V2SettingsIconTrigger onOpen={open} />} />
              <button type="button" className="v2-ma-topbar__icon-btn" aria-label={t.ws.header.notifications}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 0 1-3.46 0"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                  />
                </svg>
              </button>
              <div className="v2-profile-menu">
                <button
                  type="button"
                  className="v2-ma-topbar__avatar"
                  aria-haspopup="menu"
                  aria-expanded={profileOpen}
                  onClick={() => setProfileOpen((v) => !v)}
                >
                  {DEMO_WORKSPACE_IDENTITY.initials}
                </button>
                {profileOpen ? (
                  <div className="v2-profile-menu__panel" role="menu" aria-label={t.ws.header.profileMenu}>
                    <p>{DEMO_WORKSPACE_IDENTITY.displayName}</p>
                    <V2Button
                      variant="ghost"
                      role="menuitem"
                      onClick={() => {
                        setProfileOpen(false);
                        dispatch({ type: "SET_ROUTE", route: "SITE_HOME" });
                      }}
                    >
                      {t.ws.header.returnToSite}
                    </V2Button>
                  </div>
                ) : null}
              </div>
            </div>
          </header>

          <section className="v2-ma-app-header" aria-labelledby="v2-ma-app-header-title">
            <div
              className={`v2-ma-app-header__icon v2-ma-project-icon--${state.activeProjectId}`}
              aria-hidden="true"
            >
              {activeProject.name.slice(0, 2).toUpperCase()}
            </div>
            <div className="v2-ma-app-header__main">
              <p id="v2-ma-app-header-title" className="v2-ma-app-header__title">
                {activeProject.name}
              </p>
              <p className="v2-ma-app-header__meta">{activeProject.meta}</p>
            </div>
            <span className="v2-ma-app-header__pill">
              <span className="v2-ma-app-header__pill-dot" aria-hidden="true" />
              {activeProject.status}
            </span>
            <div className="v2-ma-app-header__chips">
              <span className="v2-ma-app-header__chip">{activeProject.drift}</span>
              <span className="v2-ma-app-header__chip">{activeProject.discover}</span>
            </div>
          </section>

          {state.route === "WS_OVERVIEW" ? (
            <div className="v2-ma-kpi-strip" role="status" data-source="synthetic">
              <div className="v2-ma-kpi">
                <p className="v2-ma-kpi__label">{t.ws.monitor.live}</p>
                <p className="v2-ma-kpi__value">{activeProject.live}</p>
                <p className="v2-ma-kpi__hint">{t.ws.monitor.syntheticNote}</p>
              </div>
              <div className="v2-ma-kpi">
                <p className="v2-ma-kpi__label">{t.ws.monitor.lastScan}</p>
                <p className="v2-ma-kpi__value">{activeProject.scan}</p>
              </div>
              <div className="v2-ma-kpi">
                <p className="v2-ma-kpi__label">{t.ws.monitor.findability}</p>
                <p className="v2-ma-kpi__value">{activeProject.discover}</p>
              </div>
              <div className="v2-ma-kpi">
                <p className="v2-ma-kpi__label">{t.ws.monitor.listingDrift}</p>
                <p className="v2-ma-kpi__value">{activeProject.drift}</p>
              </div>
            </div>
          ) : null}

          <div className="v2-ma-content">
            <main
              id="v2-ws-main"
              className="v2-ma-canvas v2-workspace-canvas"
              data-route={state.route === "WS_FINDING" ? "WS_FINDINGS" : state.route}
            >
              {children}
            </main>
            {showInspector ? <V2WorkspaceInspector /> : null}
          </div>
        </div>
      </div>
    </div>
  );
}
