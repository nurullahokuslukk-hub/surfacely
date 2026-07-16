import { useState } from "react";
import { useV2I18n, type V2Locale } from "../../i18n";
import { useIndiaMarket } from "../../india/IndiaMarketContext";
import { IndiaPriceSection } from "../../india/IndiaPriceSection";
import { useV2Session } from "../../state/V2SessionProvider";
import { enterWorkspace } from "../../utils/enterWorkspace";
import {
  V2Button,
  V2Dialog,
  V2IconButton,
  V2SectionHeading,
} from "../../components/primitives";

const MARK_URL = "/brand/surfacely-mark.png";

const TRUST_LOGO_KEYS = ["l1", "l2", "l3", "l4", "l5", "l6"] as const;
const HOW_KEYS = ["step1", "step2", "step3"] as const;
const TRUST_KEYS = ["point1", "point2", "point3", "point4"] as const;
const FRAME_KPIS = [
  { key: "kpi1" as const, value: "3", delta: "+2%", tone: "up" as const },
  { key: "kpi2" as const, value: "8", delta: "+5%", tone: "up" as const },
  { key: "kpi3" as const, value: "2", delta: "0%", tone: "flat" as const },
  { key: "kpi4" as const, value: "72", delta: "+1%", tone: "up" as const },
  { key: "kpi5" as const, value: "2m", delta: "-2%", tone: "down" as const },
] as const;
const SOURCE_BARS = [
  { key: "source1" as const, fill: "blue" as const, pct: "78%" },
  { key: "source2" as const, fill: "green" as const, pct: "52%" },
  { key: "source3" as const, fill: "orange" as const, pct: "34%" },
] as const;
const SOURCE_CHIPS = [
  { key: "chip1" as const, value: "2.4k", delta: "+16%", tone: "up" as const },
  { key: "chip2" as const, value: "11", delta: "-3%", tone: "down" as const },
  { key: "chip3" as const, value: "4", delta: "+10%", tone: "up" as const },
  { key: "chip4" as const, value: "1", delta: "0%", tone: "flat" as const },
] as const;

/**
 * SITE_HOME — V2.7 MA marketing polish (pure white, navy, orange accent).
 * Synthetic CSS-only product previews; no external MA assets in UI.
 */
export function SiteHomeScreen() {
  const { t, locale, setLocale, reduceMotion, resetDemo, indiaActive } = useV2I18n();
  const { active: indiaMarket } = useIndiaMarket();
  const { dispatch } = useV2Session();
  const [settingsOpen, setSettingsOpen] = useState(false);

  const india = indiaActive || indiaMarket;

  const goTry = () => dispatch({ type: "SET_ROUTE", route: "TRY_INPUT" });
  const goConsole = () => enterWorkspace(dispatch);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
  };

  return (
    <div className="v2-theme v2-site-theme v2-shell v2-site v2-mkt-site" lang={locale === "enIn" ? "en-IN" : locale}>
      <a className="v2-skip-link" href="#v2-site-main">
        {t.aria.skipToContent}
      </a>

      <div className="v2-mkt-mockup-banner" role="status">
        {india ? t.india.validationLabel : t.status.persistent}
      </div>

      <header className="v2-mkt-header" data-testid="v2-mkt-header">
        <div className="v2-mkt-header__brand">
          <V2Button
            variant="ghost"
            className="v2-mkt-header__back"
            onClick={() => {
              window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
            }}
          >
            {t.nav.back}
          </V2Button>
          <img className="v2-topbar__logo" src={MARK_URL} alt={t.brand.logoAlt} width={32} height={32} />
          <span className="v2-mkt-header__brand-name">Surfacely</span>
        </div>
        <nav className="v2-mkt-header__nav" aria-label={t.site.nav.product}>
          <button type="button" className="v2-mkt-header__link" onClick={() => scrollTo("site-product")}>
            {t.site.nav.product}
          </button>
          <button type="button" className="v2-mkt-header__link" onClick={() => scrollTo("site-integration")}>
            {t.site.integration.title}
          </button>
          <button type="button" className="v2-mkt-header__link" onClick={() => scrollTo("site-how")}>
            {t.site.nav.how}
          </button>
          <button type="button" className="v2-mkt-header__link" onClick={() => scrollTo("site-limits")}>
            {t.site.nav.limits}
          </button>
        </nav>
        <div className="v2-mkt-header__actions">
          <V2IconButton
            label={t.aria.openSettings}
            aria-haspopup="dialog"
            onClick={() => setSettingsOpen(true)}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Z"
                stroke="currentColor"
                strokeWidth="1.75"
              />
              <path
                d="M19.4 13a7.8 7.8 0 0 0 .1-2l2-1.2-2-3.4-2.3.6a7.7 7.7 0 0 0-1.7-1L15 3h-6l-.5 2.9a7.7 7.7 0 0 0-1.7 1L4.5 6.4l-2 3.4 2 1.2a7.8 7.8 0 0 0 0 2l-2 1.2 2 3.4 2.3-.6a7.7 7.7 0 0 0 1.7 1L9 21h6l.5-2.9a7.7 7.7 0 0 0 1.7-1l2.3.6 2-3.4-2-1.2Z"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinejoin="round"
              />
            </svg>
          </V2IconButton>
          <V2Button variant="secondary" className="v2-mkt-header__login" onClick={goConsole}>
            {t.site.ctaLogin}
          </V2Button>
          <V2Button
            variant="primary"
            className="v2-mkt-btn-navy"
            data-testid="v2-site-cta-try"
            onClick={goTry}
          >
            {india ? t.india.site.heroCta : t.site.ctaTry}
          </V2Button>
        </div>
      </header>

      <main id="v2-site-main" className="v2-mkt-main">
        <section className="v2-mkt-hero" aria-labelledby="v2-site-hero-title">
          <div className="v2-mkt-hero__copy">
            <p className="v2-mkt-hero__eyebrow">
              {india ? t.india.site.heroEyebrow : t.site.hero.eyebrow}
            </p>
            <h1 id="v2-site-hero-title" className="v2-mkt-hero__headline">
              {india ? (
                t.india.site.heroHeadline
              ) : (
                <>
                  {t.site.hero.headlineBefore}
                  <span className="v2-mkt-hero__accent">{t.site.hero.accent}</span>
                  {t.site.hero.headlineAfter}
                </>
              )}
            </h1>
            <p className="v2-mkt-hero__body">{india ? t.india.site.heroBody : t.site.hero.body}</p>
            <div className="v2-mkt-hero__cta">
              <V2Button variant="secondary" onClick={goConsole}>
                {t.site.ctaLogin}
              </V2Button>
              <V2Button variant="primary" className="v2-mkt-btn-navy" onClick={goTry}>
                {india ? t.india.site.heroCta : t.site.ctaTry}
              </V2Button>
            </div>
            <p className="v2-mkt-hero__note">{india ? t.india.site.heroTrust : t.site.noAccountNeeded}</p>
            {india ? (
              <p className="v2-mkt-hero__evidence-promise">{t.india.site.evidencePromise}</p>
            ) : null}
          </div>

          <div className="v2-mkt-collage" aria-label={t.site.hero.previewBadge} data-source="synthetic_marketing_preview">
            <article className="v2-mkt-collage__card v2-mkt-collage__card--1">
              <div className="v2-mkt-collage__card-head">
                <span className="v2-mkt-collage__icon v2-mkt-collage__icon--clarity" aria-hidden="true">
                  SP
                </span>
                <div>
                  <h2 className="v2-mkt-collage__card-title">{t.site.collage.c1t}</h2>
                  <p className="v2-mkt-collage__card-meta">{t.site.collage.c1b}</p>
                </div>
              </div>
              <div className="v2-mkt-collage__rows">
                <div className="v2-mkt-collage__row">
                  <span>{t.site.collage.c1r1}</span>
                  <span className="v2-mkt-collage__chip v2-mkt-collage__chip--warn">{t.site.collage.c1r2}</span>
                </div>
              </div>
            </article>

            <article className="v2-mkt-collage__card v2-mkt-collage__card--2">
              <div className="v2-mkt-collage__card-head">
                <span className="v2-mkt-collage__icon v2-mkt-collage__icon--findings" aria-hidden="true">
                  OK
                </span>
                <div>
                  <h2 className="v2-mkt-collage__card-title">{t.site.collage.c2t}</h2>
                  <p className="v2-mkt-collage__card-meta">{t.site.collage.c2b}</p>
                </div>
              </div>
              <div className="v2-mkt-collage__rows">
                <div className="v2-mkt-collage__row">
                  <span>{t.site.collage.c2r1}</span>
                  <span className="v2-mkt-collage__chip">{t.site.collage.c2r2}</span>
                </div>
              </div>
            </article>

            <article className="v2-mkt-collage__card v2-mkt-collage__card--3">
              <div className="v2-mkt-collage__card-head">
                <span className="v2-mkt-collage__icon v2-mkt-collage__icon--evidence" aria-hidden="true">
                  NN
                </span>
                <div>
                  <h2 className="v2-mkt-collage__card-title">{t.site.collage.c3t}</h2>
                  <p className="v2-mkt-collage__card-meta">{t.site.collage.c3b}</p>
                </div>
              </div>
              <div className="v2-mkt-collage__rows">
                <div className="v2-mkt-collage__row">
                  <span>{t.site.collage.c3r1}</span>
                  <span className="v2-mkt-collage__chip v2-mkt-collage__chip--info">{t.site.collage.c3r2}</span>
                </div>
              </div>
            </article>
          </div>
        </section>

        <section className="v2-mkt-trust" aria-labelledby="site-trust-logos">
          <p id="site-trust-logos" className="v2-mkt-trust__line">
            {india ? t.india.site.evidencePromise : t.site.trust.line}
          </p>
          <div className="v2-mkt-trust__logos" aria-hidden={india ? undefined : true}>
            {india ? (
              <span className="v2-mkt-trust__logo v2-mkt-trust__logo--example">{t.india.site.exampleLabel}</span>
            ) : (
              TRUST_LOGO_KEYS.map((key) => (
                <span key={key} className="v2-mkt-trust__logo">
                  {t.site.trust[key]}
                </span>
              ))
            )}
          </div>
        </section>

        <section id="site-product" className="v2-mkt-product" aria-labelledby="site-product-title">
          <div className="v2-mkt-product__top">
            <div>
              <h2 id="site-product-title" className="v2-mkt-product__title">
                {t.site.product.title}
              </h2>
              <p className="v2-mkt-product__body">{t.site.product.body}</p>
              <V2Button variant="secondary" onClick={goConsole}>
                {t.site.product.cta}
              </V2Button>
            </div>
            <div className="v2-mkt-product__features">
              <article className="v2-mkt-product__feature">
                <span className="v2-mkt-product__feature-icon" aria-hidden="true">
                  ◔
                </span>
                <div>
                  <h3 className="v2-mkt-product__feature-title">{t.site.product.f1title}</h3>
                  <p className="v2-mkt-product__feature-body">{t.site.product.f1body}</p>
                </div>
              </article>
              <article className="v2-mkt-product__feature">
                <span className="v2-mkt-product__feature-icon" aria-hidden="true">
                  ⚙
                </span>
                <div>
                  <h3 className="v2-mkt-product__feature-title">{t.site.product.f2title}</h3>
                  <p className="v2-mkt-product__feature-body">{t.site.product.f2body}</p>
                </div>
              </article>
            </div>
          </div>

          <div className="v2-mkt-frame" data-source="synthetic_marketing_preview">
            <div className="v2-mkt-frame__head">
              <h3 className="v2-mkt-frame__title">{t.site.frame.title}</h3>
              <span className="v2-mkt-frame__live">
                <span className="v2-mkt-frame__live-dot" aria-hidden="true" />
                {t.site.frame.live}
              </span>
            </div>
            <div className="v2-mkt-frame__kpis" role="group" aria-label={t.site.frame.title}>
              {FRAME_KPIS.map((kpi) => (
                <div key={kpi.key} className="v2-mkt-frame__kpi">
                  <p className="v2-mkt-frame__kpi-label">{t.site.frame[kpi.key]}</p>
                  <p className="v2-mkt-frame__kpi-value">{kpi.value}</p>
                  <span className={`v2-mkt-frame__kpi-delta v2-mkt-frame__kpi-delta--${kpi.tone}`}>
                    {kpi.delta}
                  </span>
                </div>
              ))}
            </div>
            <div className="v2-mkt-frame__chart" aria-hidden="true">
              <div className="v2-mkt-frame__chart-lines" />
              <div className="v2-mkt-frame__chart-curve" />
            </div>
          </div>
        </section>

        <section
          id="site-integration"
          className="v2-mkt-integration"
          aria-labelledby="site-integration-title"
        >
          <h2 id="site-integration-title" className="v2-mkt-integration__title">
            {t.site.integration.title}
          </h2>
          <div className="v2-mkt-source-card" data-source="synthetic_marketing_preview">
            <div className="v2-mkt-source-card__head">
              <h3>{t.site.integration.title}</h3>
            </div>
            <div className="v2-mkt-source-card__tabs" aria-hidden="true">
              <span className="v2-mkt-source-card__tab v2-mkt-source-card__tab--active">
                {t.site.integration.tab1}
              </span>
              <span className="v2-mkt-source-card__tab">
                {t.site.integration.tab2}
              </span>
            </div>
            <div className="v2-mkt-source-card__body">
              <div className="v2-mkt-bars">
                {SOURCE_BARS.map((bar) => (
                  <div key={bar.key} className="v2-mkt-bar-row">
                    <span>{t.site.integration[bar.key]}</span>
                    <div className="v2-mkt-bar-row__track">
                      <div className={`v2-mkt-bar-row__fill v2-mkt-bar-row__fill--${bar.fill}`} />
                    </div>
                    <span>{bar.pct}</span>
                  </div>
                ))}
              </div>
              <div className="v2-mkt-source-table" aria-hidden="true">
                {SOURCE_BARS.map((bar) => (
                  <div key={`row-${bar.key}`} className="v2-mkt-source-table__row">
                    <span>{t.site.integration[bar.key]}</span>
                    <span>{bar.pct}</span>
                    <span className="v2-mkt-frame__kpi-delta v2-mkt-frame__kpi-delta--up">+2%</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="v2-mkt-source-chips">
              {SOURCE_CHIPS.map((chip) => (
                <div key={chip.key} className="v2-mkt-source-chip">
                  <p className="v2-mkt-source-chip__label">{t.site.integration[chip.key]}</p>
                  <p className="v2-mkt-source-chip__value">{chip.value}</p>
                  <span className={`v2-mkt-source-chip__delta v2-mkt-frame__kpi-delta--${chip.tone}`}>
                    {chip.delta}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {india ? <IndiaPriceSection /> : null}

        <section id="site-how" className="v2-mkt-section" aria-labelledby="site-how-title">
          <V2SectionHeading level={2} title={<span id="site-how-title">{t.site.how.title}</span>} />
          <ol className="v2-site-how">
            {HOW_KEYS.map((key, index) => (
              <li key={key} className="v2-site-how__step">
                <span className="v2-site-how__index" aria-hidden="true">
                  {index + 1}
                </span>
                <h3 className="v2-site-how__title">{t.site.how[key].title}</h3>
                <p className="v2-site-how__body">{t.site.how[key].body}</p>
              </li>
            ))}
          </ol>
          <V2Button variant="primary" className="v2-mkt-btn-navy" onClick={goTry}>
            {india ? t.india.site.heroCta : t.site.ctaTry}
          </V2Button>
        </section>

        <section id="site-limits" className="v2-mkt-section v2-mkt-section--soft" aria-labelledby="site-trust-title">
          <V2SectionHeading level={2} title={<span id="site-trust-title">{t.site.trust.title}</span>} />
          <div className="v2-site-trust">
            {TRUST_KEYS.map((key) => (
              <p key={key} className="v2-site-trust__item">
                {t.site.trust[key]}
              </p>
            ))}
          </div>
        </section>

        <section className="v2-mkt-section v2-site-final" aria-labelledby="site-final-title">
          <V2SectionHeading
            level={2}
            title={<span id="site-final-title">{t.site.final.title}</span>}
            subtitle={t.site.final.body}
          />
          <V2Button variant="primary" className="v2-mkt-btn-navy" onClick={goTry}>
            {india ? t.india.site.heroCta : t.site.final.cta}
          </V2Button>
        </section>
      </main>

      <footer className="v2-mkt-footer">
        <p className="v2-mkt-footer__note">{t.site.footer.note}</p>
        <nav className="v2-mkt-footer__nav" aria-label={t.aria.footerNav}>
          <button type="button" className="v2-mkt-header__link" onClick={() => scrollTo("site-product")}>
            {t.site.nav.product}
          </button>
          <button type="button" className="v2-mkt-header__link" onClick={() => scrollTo("site-how")}>
            {t.site.nav.how}
          </button>
          <button type="button" className="v2-mkt-header__link" onClick={() => scrollTo("site-limits")}>
            {t.site.nav.limits}
          </button>
        </nav>
      </footer>

      <V2Dialog
        open={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        label={t.settings.dialogLabel}
        locale={locale}
        themeClassName="v2-site-theme"
      >
        <h2 className="v2-section-heading__title">{t.settings.title}</h2>
        <div className="v2-settings-panel__row">
          <span>{t.settings.language}</span>
          <div className="v2-settings-panel__actions">
            {(india ? (["enIn", "hi"] as const) : (["hi", "tr"] as const)).map((loc) => (
              <V2Button
                key={loc}
                variant={locale === loc ? "primary" : "secondary"}
                aria-pressed={locale === loc}
                onClick={() => setLocale(loc as V2Locale)}
              >
                {loc === "tr"
                  ? t.meta.nameTr
                  : loc === "enIn"
                    ? t.meta.nameEnIn
                    : t.meta.nameHi}
              </V2Button>
            ))}
          </div>
        </div>
        <section className="v2-settings-purpose" aria-labelledby="v2-site-purpose-title">
          <h3 id="v2-site-purpose-title" className="v2-settings-purpose__title">
            {t.settings.purposeTitle}
          </h3>
          <p className="v2-settings-purpose__body">{t.settings.purposeBody}</p>
          <ul className="v2-settings-purpose__list">
            <li>{t.settings.purposeP1}</li>
            <li>{t.settings.purposeP2}</li>
            <li>{t.settings.purposeP3}</li>
          </ul>
        </section>
        <V2Button
          variant="secondary"
          onClick={() => {
            resetDemo();
            dispatch({ type: "RESET_DEMO" });
            setSettingsOpen(false);
          }}
        >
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
