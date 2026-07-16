import { useState } from "react";
import { useIndiaMarket } from "./IndiaMarketContext";
import { resolvePriceCell } from "./priceCells";
import { useV2I18n } from "../i18n";
import { V2Button } from "../components/primitives";

type BillingPref = "oneTime" | "perRelease" | "monthly";

export function IndiaPriceSection() {
  const { priceCell } = useIndiaMarket();
  const { t } = useV2I18n();
  const row = resolvePriceCell(priceCell);
  const [pref, setPref] = useState<BillingPref>("oneTime");
  const [pilotAck, setPilotAck] = useState(false);

  if (!row) return null;

  return (
    <section
      className="v2-mkt-section v2-india-price"
      aria-labelledby="v2-india-price-title"
      data-source="synthetic_india_validation"
      data-testid="v2-india-price"
    >
      <p className="v2-india-validation-banner" role="status">
        {t.india.validationLabel}
      </p>
      <p className="v2-india-price__research">{t.india.price.researchLabel}</p>
      <h2 id="v2-india-price-title" className="v2-mkt-product__title">
        {t.india.price.title}
      </h2>
      <p className="v2-mkt-product__body">{t.india.price.subtitle}</p>
      <p className="v2-india-price__cell" aria-live="polite">
        <span className="v2-sr-only">price cell</span>
        <span lang="en">{priceCell?.toUpperCase()}</span>
      </p>

      <div className="v2-india-price__grid" role="group" aria-label={t.india.price.title}>
        <article className="v2-india-price__card">
          <h3>{t.india.price.oneTime}</h3>
          <p className="v2-india-price__amount">{row.oneTime}</p>
        </article>
        <article className="v2-india-price__card">
          <h3>{t.india.price.builder}</h3>
          <p className="v2-india-price__amount">{row.builder}</p>
        </article>
        <article className="v2-india-price__card">
          <h3>{t.india.price.studio}</h3>
          <p className="v2-india-price__amount">{row.studio}</p>
        </article>
      </div>

      <fieldset className="v2-india-price__pref">
        <legend>{t.india.price.preferenceLabel}</legend>
        {(
          [
            ["oneTime", t.india.price.oneTimePref],
            ["perRelease", t.india.price.perRelease],
            ["monthly", t.india.price.monthly],
          ] as const
        ).map(([id, label]) => (
          <label key={id} className="v2-india-price__pref-option">
            <input
              type="radio"
              name="billing-pref"
              checked={pref === id}
              onChange={() => setPref(id)}
            />
            {label}
          </label>
        ))}
      </fieldset>

      <p className="v2-india-price__no-checkout">{t.india.price.noCheckout}</p>
      <V2Button variant="primary" className="v2-mkt-btn-navy" onClick={() => setPilotAck(true)}>
        {t.india.price.ctaPilot}
      </V2Button>
      {pilotAck ? (
        <p className="v2-field__hint" role="status">
          {t.india.price.ctaNote}
        </p>
      ) : null}
    </section>
  );
}
