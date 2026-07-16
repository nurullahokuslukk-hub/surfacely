import type { ReactNode } from "react";

export function V2DataTable({
  caption,
  headers,
  rows,
}: {
  caption: string;
  headers: readonly ReactNode[];
  rows: readonly (readonly ReactNode[])[];
}) {
  return (
    <div className="v2-data-table-wrap" role="region" aria-label={caption}>
      <table className="v2-data-table">
        <caption className="v2-sr-only">{caption}</caption>
        <thead>
          <tr>
            {headers.map((header, index) => (
              <th key={index} scope="col">
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, ri) => (
            <tr key={ri}>
              {row.map((cell, ci) => (
                <td key={ci}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function V2DataListRow({
  primary,
  meta,
}: {
  primary: ReactNode;
  meta: ReactNode;
}) {
  return (
    <div className="v2-data-row">
      <span>{primary}</span>
      <span className="v2-metric__hint">{meta}</span>
    </div>
  );
}
