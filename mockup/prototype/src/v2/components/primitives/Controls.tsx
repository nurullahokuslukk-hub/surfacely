import { useCallback, useId, useRef, type KeyboardEvent, type ReactNode } from "react";

export function V2SegmentedControl<T extends string>({
  options,
  value,
  onChange,
  label,
}: {
  options: readonly { id: T; label: ReactNode }[];
  value: T;
  onChange: (next: T) => void;
  label: string;
}) {
  return (
    <div className="v2-segmented" role="group" aria-label={label}>
      {options.map((opt) => (
        <button
          key={opt.id}
          type="button"
          className="v2-segmented__btn"
          aria-pressed={value === opt.id}
          onClick={() => onChange(opt.id)}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}

export function V2Tabs({
  tabs,
  activeId,
  onChange,
  label,
}: {
  tabs: readonly { id: string; label: ReactNode; panel: ReactNode }[];
  activeId: string;
  onChange: (id: string) => void;
  label: string;
}) {
  const baseId = useId();
  const listRef = useRef<HTMLDivElement>(null);
  const tabDomId = (id: string) => `${baseId}-tab-${id}`;
  const panelDomId = (id: string) => `${baseId}-panel-${id}`;

  const onKeyDown = useCallback(
    (event: KeyboardEvent) => {
      const idx = tabs.findIndex((t) => t.id === activeId);
      if (idx < 0) return;
      let next = idx;
      if (event.key === "ArrowRight") next = (idx + 1) % tabs.length;
      else if (event.key === "ArrowLeft") next = (idx - 1 + tabs.length) % tabs.length;
      else if (event.key === "Home") next = 0;
      else if (event.key === "End") next = tabs.length - 1;
      else return;
      event.preventDefault();
      onChange(tabs[next].id);
      const buttons = listRef.current?.querySelectorAll<HTMLButtonElement>('[role="tab"]');
      buttons?.[next]?.focus();
    },
    [activeId, onChange, tabs],
  );

  const active = tabs.find((t) => t.id === activeId) ?? tabs[0];

  return (
    <div className="v2-tabs">
      <div
        ref={listRef}
        role="tablist"
        aria-label={label}
        className="v2-tabs__list"
        onKeyDown={onKeyDown}
      >
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            id={tabDomId(tab.id)}
            aria-selected={tab.id === activeId}
            aria-controls={panelDomId(tab.id)}
            tabIndex={tab.id === activeId ? 0 : -1}
            className="v2-tabs__tab"
            onClick={() => onChange(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div
        role="tabpanel"
        id={panelDomId(active.id)}
        aria-labelledby={tabDomId(active.id)}
        className="v2-tabs__panel"
        tabIndex={0}
      >
        {active.panel}
      </div>
    </div>
  );
}

export function V2FilterChip({
  label,
  pressed,
  onToggle,
}: {
  label: ReactNode;
  pressed: boolean;
  onToggle: () => void;
}) {
  return (
    <button type="button" className="v2-chip" aria-pressed={pressed} onClick={onToggle}>
      {label}
    </button>
  );
}

export function V2Disclosure({
  summary,
  children,
  expanded,
  onToggle,
}: {
  summary: ReactNode;
  children: ReactNode;
  expanded: boolean;
  onToggle: () => void;
}) {
  const panelId = useId();
  return (
    <div className="v2-disclosure">
      <button
        type="button"
        className="v2-disclosure__trigger"
        aria-expanded={expanded}
        aria-controls={panelId}
        onClick={onToggle}
      >
        <span>{summary}</span>
        <span aria-hidden="true">{expanded ? "−" : "+"}</span>
      </button>
      {expanded ? (
        <div id={panelId} className="v2-disclosure__panel">
          {children}
        </div>
      ) : null}
    </div>
  );
}
