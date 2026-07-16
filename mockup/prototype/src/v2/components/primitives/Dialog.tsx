import { useEffect, type ReactNode } from "react";
import { Dialog } from "../../../components/Dialog";
import type { V2Locale } from "../../i18n";

function htmlLang(locale: V2Locale): string {
  if (locale === "enIn") return "en-IN";
  return locale;
}

export function V2Dialog({
  open,
  onClose,
  label,
  children,
  locale,
  themeClassName,
}: {
  open: boolean;
  onClose: () => void;
  label: string;
  children: ReactNode;
  locale: V2Locale;
  /** Additive portal theme scope (e.g. site light). Omit to keep workspace dark tokens. */
  themeClassName?: string;
}) {
  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  const backdropClassName = ["v2-dialog-backdrop", themeClassName].filter(Boolean).join(" ");

  return (
    <Dialog
      open={open}
      onClose={onClose}
      label={label}
      lang={htmlLang(locale)}
      panelClassName="v2-dialog-panel"
      backdropClassName={backdropClassName}
    >
      {children}
    </Dialog>
  );
}

export function V2InlineNotice({
  children,
  tone = "info",
}: {
  children: ReactNode;
  tone?: "info" | "success";
}) {
  return (
    <div className={`v2-notice${tone === "success" ? " v2-notice--success" : ""}`} role="status">
      {children}
    </div>
  );
}
