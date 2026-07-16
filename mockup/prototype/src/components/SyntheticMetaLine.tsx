import { useI18n } from "../i18n";
import type { SyntheticMeta } from "../data";

// Surfaces the three honesty markers every fixture object carries
// (`synthetic`, `source_type`, `not_real_user_data`) so no screen can be
// mistaken for live data. `source_type` is a raw fixture token, shown verbatim.
export function SyntheticMetaLine({ meta }: { meta: SyntheticMeta }) {
  const { t } = useI18n();
  return (
    <p className="meta-line">
      <span className="meta-line__tag">{t.common.syntheticTag}</span>
      <span className="meta-line__sep" aria-hidden="true">·</span>
      <span>
        {t.common.sourceLabel}: <code className="meta-line__source">{meta.source_type}</code>
      </span>
      <span className="meta-line__sep" aria-hidden="true">·</span>
      <span>{t.common.notRealUserData}</span>
    </p>
  );
}
