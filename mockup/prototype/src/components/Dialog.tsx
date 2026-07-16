import { useCallback, useEffect, useRef, type ReactNode } from "react";
import { createPortal } from "react-dom";

interface DialogProps {
  open: boolean;
  onClose: () => void;
  label: string;
  children: ReactNode;
  /** Optional additive class for V2 theming; V1 default unchanged when omitted. */
  panelClassName?: string;
  backdropClassName?: string;
  /** Optional BCP47 lang for portaled V2 dialogs; V1 default unchanged when omitted. */
  lang?: string;
}

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

// Minimal accessible modal dialog: Escape to close, backdrop click to close,
// focus moved in on open and returned to the trigger on close, and Tab is trapped
// within the panel. No external dependency.
export function Dialog({
  open,
  onClose,
  label,
  children,
  panelClassName,
  backdropClassName,
  lang,
}: DialogProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<Element | null>(null);

  useEffect(() => {
    if (!open) return;
    triggerRef.current = document.activeElement;
    const panel = panelRef.current;
    const first = panel?.querySelector<HTMLElement>(FOCUSABLE);
    (first ?? panel)?.focus();
    return () => {
      if (triggerRef.current instanceof HTMLElement) {
        triggerRef.current.focus();
      }
    };
  }, [open]);

  const onKeyDown = useCallback(
    (event: React.KeyboardEvent) => {
      if (event.key === "Escape") {
        event.stopPropagation();
        onClose();
        return;
      }
      if (event.key !== "Tab") return;
      const panel = panelRef.current;
      if (!panel) return;
      const focusable = Array.from(panel.querySelectorAll<HTMLElement>(FOCUSABLE));
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;
      if (event.shiftKey && active === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    },
    [onClose],
  );

  if (!open) return null;

  const backdropClasses = [
    "dialog-backdrop",
    backdropClassName,
    lang ? "v2-theme" : "",
  ]
    .filter(Boolean)
    .join(" ");

  // Portal to <body> so the fixed backdrop is not confined by an ancestor that
  // establishes a containing block (e.g. the header's backdrop-filter).
  return createPortal(
    <div
      className={backdropClasses}
      lang={lang}
      onMouseDown={onClose}
    >
      <div
        ref={panelRef}
        className={panelClassName ? `dialog-panel ${panelClassName}` : "dialog-panel"}
        role="dialog"
        aria-modal="true"
        aria-label={label}
        tabIndex={-1}
        onKeyDown={onKeyDown}
        onMouseDown={(event) => event.stopPropagation()}
      >
        {children}
      </div>
    </div>,
    document.body,
  );
}
