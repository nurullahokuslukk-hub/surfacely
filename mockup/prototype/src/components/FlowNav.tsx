import { useI18n } from "../i18n";
import { TOTAL_STEPS } from "../app/flow";

// Reusable top-of-screen navigation: a visible Back control plus an optional
// track indicator. The core M02–M07 screens keep the default "Adım X/7" track;
// the deep M08–M11 screens pass their own 4-step track label, and M12/ALT pass
// a label with no fraction.
export function FlowNav({
  onBack,
  step,
  total = TOTAL_STEPS,
  label,
}: {
  onBack: () => void;
  step?: number;
  total?: number;
  label?: string;
}) {
  const { t } = useI18n();
  const trackLabel = label ?? t.nav.stepWord;
  return (
    <div className="flow-nav">
      <button type="button" className="btn btn--ghost flow-nav__back" onClick={onBack}>
        <span aria-hidden="true">←</span> {t.nav.back}
      </button>
      {step != null ? (
        <span className="flow-nav__step">
          {trackLabel} {step}/{total}
        </span>
      ) : (
        label && <span className="flow-nav__step">{label}</span>
      )}
    </div>
  );
}
