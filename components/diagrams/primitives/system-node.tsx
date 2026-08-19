/**
 * components/diagrams/primitives/system-node.tsx
 *
 * SL-037 — Diagram Primitives
 *
 * System / Component Node — Rectangular card representing a primary service or component.
 */

export interface SystemNodeProps {
  x: number;
  y: number;
  width?: number;
  height?: number;
  title: string;
  subtitle?: string;
  stage?:
    "observe" | "question" | "experiment" | "discover" | "engineer" | "evolve";
}

const STAGE_COLORS: Record<NonNullable<SystemNodeProps["stage"]>, string> = {
  observe: "var(--color-stage-observe)",
  question: "var(--color-stage-question)",
  experiment: "var(--color-stage-experiment)",
  discover: "var(--color-stage-discover)",
  engineer: "var(--color-stage-engineer)",
  evolve: "var(--color-stage-evolve)",
};

export function SystemNode({
  x,
  y,
  width = 160,
  height = 48,
  title,
  subtitle,
  stage,
}: SystemNodeProps) {
  const accentColor = stage ? STAGE_COLORS[stage] : "var(--color-border)";

  return (
    <g transform={`translate(${x}, ${y})`} className="diagram-node node-system">
      <rect
        x={0}
        y={0}
        width={width}
        height={height}
        rx={6}
        fill="var(--color-card)"
        stroke={accentColor}
        strokeWidth={stage ? 2 : 1}
      />
      {stage && (
        <rect x={0} y={0} width={4} height={height} rx={2} fill={accentColor} />
      )}
      <text
        x={stage ? 12 : width / 2}
        y={subtitle ? height / 2 - 6 : height / 2}
        textAnchor={stage ? "start" : "middle"}
        dominantBaseline="middle"
        fontFamily="var(--font-sans)"
        fontSize={11}
        fontWeight={600}
        fill="var(--color-foreground)"
      >
        {title}
      </text>
      {subtitle && (
        <text
          x={stage ? 12 : width / 2}
          y={height / 2 + 10}
          textAnchor={stage ? "start" : "middle"}
          dominantBaseline="middle"
          fontFamily="var(--font-mono)"
          fontSize={9}
          fill="var(--color-muted-foreground)"
        >
          {subtitle}
        </text>
      )}
    </g>
  );
}
