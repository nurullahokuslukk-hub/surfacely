import { useI18n } from "../../../../i18n";
import { exportSignals } from "../../../../data";
import { useV2I18n } from "../../../i18n";
import { useV2Session } from "../../../state/V2SessionProvider";
import { V2Button, V2DataTable, V2EmptyState } from "../../../components/primitives";

export function EvidenceScreen() {
  const { t } = useV2I18n();
  const { t: v1 } = useI18n();
  const { dispatch } = useV2Session();

  const rows = exportSignals.map((signal) => [
    <span key={signal.id} lang="en">
      {signal.id}
    </span>,
    t.evidence.sourceTheme,
    <span lang="en">{signal.theme}</span>,
    v1.findings["F-003"].title,
    <V2Button
      key={`sel-${signal.id}`}
      variant="ghost"
      onClick={() => {
        dispatch({ type: "SELECT_FINDING", id: "F-003" });
      }}
    >
      {t.try.results.openFinding}
    </V2Button>,
  ]);

  return (
    <>
      <div className="v2-ws-evidence-head">
        <h1 className="v2-ws-title">{t.ws.evidence.title}</h1>
        <p className="v2-field__hint">{t.evidence.sourceThemeNote}</p>
      </div>

      <div className="v2-ws-evidence-bars" aria-hidden="true" data-source="synthetic">
        <div className="v2-ws-evidence-bar">
          <span>{t.site.integration.source1}</span>
          <div className="v2-ws-evidence-bar__track">
            <div className="v2-ws-evidence-bar__fill v2-ws-evidence-bar__fill--blue" />
          </div>
        </div>
        <div className="v2-ws-evidence-bar">
          <span>{t.site.integration.source2}</span>
          <div className="v2-ws-evidence-bar__track">
            <div className="v2-ws-evidence-bar__fill v2-ws-evidence-bar__fill--green" />
          </div>
        </div>
        <div className="v2-ws-evidence-bar">
          <span>{t.site.integration.source3}</span>
          <div className="v2-ws-evidence-bar__track">
            <div className="v2-ws-evidence-bar__fill v2-ws-evidence-bar__fill--orange" />
          </div>
        </div>
      </div>

      {rows.length === 0 ? (
        <V2EmptyState message={t.ws.evidence.empty} />
      ) : (
        <V2DataTable
          caption={t.ws.evidence.title}
          headers={[
            "ID",
            t.ws.evidence.sourceType,
            t.evidence.sourceTheme,
            t.ws.evidence.relatedFinding,
            "",
          ]}
          rows={rows}
        />
      )}
    </>
  );
}
