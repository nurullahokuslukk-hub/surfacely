import type { ReactNode } from "react";

type BadgeTone = "default" | "success" | "warning" | "info" | "violet";

export function V2Badge({
  children,
  tone = "default",
  icon,
}: {
  children: ReactNode;
  tone?: BadgeTone;
  icon?: ReactNode;
}) {
  return (
    <span className={`v2-badge${tone !== "default" ? ` v2-badge--${tone}` : ""}`}>
      {icon}
      {children}
    </span>
  );
}
