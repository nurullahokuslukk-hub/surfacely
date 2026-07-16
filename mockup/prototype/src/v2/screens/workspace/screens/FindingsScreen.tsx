import { useI18n } from "../../../../i18n";
import type { FindingId } from "../../../../data";
import { useV2I18n } from "../../../i18n";
import { useV2Session } from "../../../state/V2SessionProvider";
import { V2DecisionBadge } from "../../../components/DecisionBadge";
import { V2Button, V2Card, V2DataTable, V2SegmentedControl } from "../../../components/primitives";
import { BOARD_COLUMNS } from "../workspaceConstants";

export function FindingsScreen() {
  const { t } = useV2I18n();
  const { t: v1 } = useI18n();
  const { state, dispatch } = useV2Session();

  const selectFinding = (id: FindingId) => {
    dispatch({ type: "SELECT_FINDING", id });
    dispatch({ type: "SET_ROUTE", route: "WS_FINDING" });
  };

  return (
    <>
      <div className="v2-ws-findings-head">
        <h1 className="v2-ws-title">{t.ws.findings.title}</h1>
        <p className="v2-ws-findings-head__meta">{t.site.preview.findingsHeading}</p>
      </div>
      <V2SegmentedControl
        label={t.aria.segmentedView}
        value={state.findingsView}
        onChange={(view) => dispatch({ type: "SET_FINDINGS_VIEW", view })}
        options={[
          { id: "list" as const, label: t.ws.findings.list },
          { id: "board" as const, label: t.ws.findings.board },
        ]}
      />

      {state.findingsView === "list" ? (
        <V2DataTable
          caption={t.ws.findings.title}
          headers={[t.site.preview.colFinding, t.site.preview.colStatus, ""]}
          rows={state.findings.map((f) => [
            v1.findings[f.id].title,
            <V2DecisionBadge key={f.id} decision={state.decisions[f.id]} />,
            <V2Button key={`btn-${f.id}`} variant="ghost" onClick={() => selectFinding(f.id)}>
              {t.try.results.openFinding}
            </V2Button>,
          ])}
        />
      ) : (
        <div className="v2-board">
          {BOARD_COLUMNS.map((col) => (
            <section key={col.id} className="v2-board__col" aria-label={t.findings[col.key]}>
              <h2>{t.findings[col.key]}</h2>
              {state.findings
                .filter((f) => col.match(state.decisions[f.id]))
                .map((f) => (
                  <V2Card key={f.id} className="v2-board__card">
                    <span lang="en">{f.id}</span>
                    <p>{v1.findings[f.id].title}</p>
                    <V2Button variant="ghost" onClick={() => selectFinding(f.id)}>
                      {t.try.results.openFinding}
                    </V2Button>
                  </V2Card>
                ))}
            </section>
          ))}
        </div>
      )}
    </>
  );
}
