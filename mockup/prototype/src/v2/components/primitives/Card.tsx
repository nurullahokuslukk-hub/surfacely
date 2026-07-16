import { createElement, type ReactNode } from "react";

type HeadingLevel = 1 | 2 | 3 | 4 | 5 | 6;

export function V2Card({
  children,
  elevated = false,
  className = "",
}: {
  children: ReactNode;
  elevated?: boolean;
  className?: string;
}) {
  return (
    <div className={`v2-card${elevated ? " v2-card--elevated" : ""} ${className}`.trim()}>{children}</div>
  );
}

export function V2SectionHeading({
  title,
  subtitle,
  level = 2,
}: {
  title: ReactNode;
  subtitle?: ReactNode;
  level?: HeadingLevel;
}) {
  const headingId = level === 1 ? "v2-section-heading__title" : undefined;
  return (
    <header className="v2-section-heading">
      {createElement(
        `h${level}`,
        { className: "v2-section-heading__title", id: headingId },
        title,
      )}
      {subtitle ? <p className="v2-section-heading__subtitle">{subtitle}</p> : null}
    </header>
  );
}

export function V2MetricCard({
  label,
  value,
  hint,
}: {
  label: ReactNode;
  value: ReactNode;
  hint: ReactNode;
}) {
  return (
    <article className="v2-metric">
      <p className="v2-metric__label">{label}</p>
      <p className="v2-metric__value">{value}</p>
      <p className="v2-metric__hint">{hint}</p>
    </article>
  );
}
