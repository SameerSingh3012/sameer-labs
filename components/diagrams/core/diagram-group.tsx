/**
 * components/diagrams/core/diagram-group.tsx
 *
 * SL-037 — Diagram Language Core
 *
 * Visual group container for clustering nodes into logical subsystems,
 * architectural layers, or boundary domains.
 */

export interface DiagramGroupProps {
  x: number;
  y: number;
  width: number;
  height: number;
  label: string;
  sublabel?: string;
  variant?: "dashed" | "solid" | "muted";
}

export function DiagramGroup({
  x,
  y,
  width,
  height,
  label,
  sublabel,
  variant = "dashed",
}: DiagramGroupProps) {
  const dashArray = variant === "dashed" ? "4 4" : undefined;
  const stroke =
    variant === "muted"
      ? "var(--color-border)"
      : "var(--color-muted-foreground)";

  return (
    <g className="diagram-group">
      {/* Background fill & boundary border */}
      <rect
        x={x}
        y={y}
        width={width}
        height={height}
        rx={8}
        fill="var(--color-muted)"
        fillOpacity={0.25}
        stroke={stroke}
        strokeWidth={1}
        strokeDasharray={dashArray}
      />

      {/* Label tab header */}
      <rect
        x={x + 12}
        y={y - 10}
        width={label.length * 7 + (sublabel ? sublabel.length * 5.5 + 20 : 16)}
        height={18}
        rx={4}
        fill="var(--color-card)"
        stroke="var(--color-border)"
        strokeWidth={1}
      />

      <text
        x={x + 18}
        y={y + 2}
        fontFamily="var(--font-mono)"
        fontSize={9}
        fontWeight={600}
        letterSpacing="0.05em"
        fill="var(--color-foreground)"
      >
        {label.toUpperCase()}
        {sublabel && (
          <tspan fill="var(--color-muted-foreground)" fontWeight={400}>
            {" · "}
            {sublabel}
          </tspan>
        )}
      </text>
    </g>
  );
}
