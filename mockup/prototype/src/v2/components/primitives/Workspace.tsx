import type { ReactNode } from "react";

export function V2WorkspaceRail({
  items,
  current,
  onSelect,
  disclosure,
  leading,
  label,
}: {
  items: readonly { id: string; label: ReactNode }[];
  current: string;
  onSelect: (id: string) => void;
  disclosure?: ReactNode;
  leading?: ReactNode;
  label: string;
}) {
  return (
    <nav className="v2-rail" aria-label={label}>
      {leading}
      <ul className="v2-rail__nav">
        {items.map((item) => (
          <li key={item.id}>
            <button
              type="button"
              className="v2-rail__link"
              aria-current={current === item.id ? "page" : undefined}
              onClick={() => onSelect(item.id)}
            >
              {item.label}
            </button>
          </li>
        ))}
      </ul>
      {disclosure}
    </nav>
  );
}

export function V2WorkspaceTopbar({
  brand,
  actions,
}: {
  brand: ReactNode;
  actions: ReactNode;
}) {
  return (
    <header className="v2-topbar">
      <div className="v2-topbar__brand">{brand}</div>
      <div className="v2-topbar__actions">{actions}</div>
    </header>
  );
}

export function V2InspectorShell({
  children,
  label,
}: {
  children: ReactNode;
  label: string;
}) {
  return (
    <aside className="v2-inspector-shell" aria-label={label}>
      {children}
    </aside>
  );
}
