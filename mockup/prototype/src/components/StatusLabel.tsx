import { useI18n } from "../i18n";

// Persistent synthetic-data label. Always visible so the demo can never be
// mistaken for a live product; text comes from the active locale dictionary.
export function StatusLabel() {
  const { t } = useI18n();
  return (
    <div className="status-label" role="status">
      <span className="status-label__dot" aria-hidden="true" />
      <span className="status-label__text clip-2">{t.status.persistent}</span>
    </div>
  );
}
