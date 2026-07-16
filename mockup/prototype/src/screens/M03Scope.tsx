import { useI18n } from "../i18n";
import { demoProject } from "../data";
import { FlowNav, SyntheticMetaLine } from "../components";

// M03 — Scope. Shows the evidence that will be reviewed before the audit runs.
// The listing snapshot is the original English source evidence (kept verbatim,
// marked lang="en"); everything requested / optional / excluded is localized.
export function M03Scope({
  step,
  onBack,
  onRun,
}: {
  step: number;
  onBack: () => void;
  onRun: () => void;
}) {
  const { t } = useI18n();
  const { listing } = demoProject;

  return (
    <main className="screen" id="main-content">
      <FlowNav step={step} onBack={onBack} />
      <h1 className="screen__title">{t.m03.title}</h1>

      <section className="evidence-card">
        <p className="evidence-card__label">{t.m03.listingSourceLabel}</p>
        <div className="listing" lang="en">
          <p className="listing__name">{listing.name}</p>
          <p className="listing__subtitle">{listing.subtitle}</p>
          <p className="listing__desc">{listing.shortDescription}</p>
        </div>
        <SyntheticMetaLine meta={listing} />
      </section>

      <dl className="scope-list">
        <div className="scope-list__row scope-list__row--required">
          <dt className="scope-list__term">{t.m03.requiredLabel}</dt>
          <dd className="scope-list__desc">{t.m03.requiredItem}</dd>
        </div>
        <div className="scope-list__row scope-list__row--optional">
          <dt className="scope-list__term">{t.m03.optionalLabel}</dt>
          <dd className="scope-list__desc">{t.m03.optionalItem}</dd>
        </div>
        <div className="scope-list__row scope-list__row--excluded">
          <dt className="scope-list__term">{t.m03.notRequestedLabel}</dt>
          <dd className="scope-list__desc">{t.m03.notRequestedItem}</dd>
        </div>
      </dl>

      <div className="cta-row">
        <button type="button" className="btn btn--primary" onClick={onRun}>
          {t.m03.cta}
        </button>
      </div>
    </main>
  );
}
