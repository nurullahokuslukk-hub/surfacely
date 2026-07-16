import type { ReactNode } from "react";

export function V2ProductPreviewFrame({
  label,
  children,
}: {
  label: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="v2-preview-frame">
      <div className="v2-preview-frame__chrome">
        <span className="v2-preview-frame__dot" aria-hidden="true" />
        <span>{label}</span>
      </div>
      <div className="v2-preview-frame__body">{children}</div>
    </div>
  );
}

export function V2SyntheticLabel({ children }: { children: ReactNode }) {
  return (
    <div className="v2-synthetic-label" role="status">
      <span className="v2-synthetic-label__dot" aria-hidden="true" />
      <span>{children}</span>
    </div>
  );
}
