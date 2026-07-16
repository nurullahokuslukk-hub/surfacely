/** Qualitative synthetic mini chart — not a real metric guarantee. */
export function V2MiniChart({
  summary,
  titleId,
}: {
  summary: string;
  titleId: string;
}) {
  const bars = [0.45, 0.72, 0.55, 0.88, 0.62];
  return (
    <figure className="v2-mini-chart" aria-labelledby={titleId}>
      <svg
        className="v2-mini-chart__svg"
        viewBox="0 0 240 80"
        role="img"
        aria-labelledby={titleId}
      >
        <title id={titleId}>{summary}</title>
        {bars.map((h, i) => (
          <rect
            key={i}
            x={12 + i * 44}
            y={80 - h * 70}
            width={28}
            height={h * 70}
            rx={4}
            fill="currentColor"
            style={{ color: i % 2 === 0 ? "var(--v2-accent-cyan)" : "var(--v2-accent-violet)" }}
          />
        ))}
      </svg>
      <figcaption className="v2-mini-chart__summary">{summary}</figcaption>
    </figure>
  );
}
