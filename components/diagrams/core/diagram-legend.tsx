/**
 * components/diagrams/core/diagram-legend.tsx
 *
 * SL-037 — Diagram Language Core
 *
 * Compact SVG legend box explaining diagram symbols, colors, and line styles.
 */

export interface LegendItem {
  color: string;
  label: string;
}

export interface DiagramLegendProps {
  x: number;
  y: number;
  items: LegendItem[];
  title?: string;
}

export function DiagramLegend({
  x,
  y,
  items,
  title = "LEGEND",
}: DiagramLegendProps) {
  const width = 160;
  const height = 24 + items.length * 18;

  return (
    <g transform={`translate(${x}, ${y})`} className="diagram-legend">
      <rect
        x={0}
        y={0}
        width={width}
        height={height}
        rx={6}
        fill="var(--color-card)"
        stroke="var(--color-border)"
        strokeWidth={1}
      />
      <text
        x={12}
        y={16}
        fontFamily="var(--font-mono)"
        fontSize={8}
        fontWeight={700}
        letterSpacing="0.1em"
        fill="var(--color-muted-foreground)"
      >
        {title}
      </text>
      {items.map((item, idx) => (
        <g key={item.label} transform={`translate(12, ${28 + idx * 18})`}>
          <rect x={0} y={-6} width={10} height={10} rx={2} fill={item.color} />
          <text
            x={16}
            y={2}
            fontFamily="var(--font-sans)"
            fontSize={9}
            fill="var(--color-foreground)"
          >
            {item.label}
          </text>
        </g>
      ))}
    </g>
  );
}
