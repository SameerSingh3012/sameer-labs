/**
 * components/diagrams/primitives/validation-node.tsx
 *
 * SL-037 — Diagram Primitives
 *
 * Validation Node — Shield/badge node representing schema validation, mathematical consistency checks, or audit rules.
 */

export interface ValidationNodeProps {
  x: number;
  y: number;
  width?: number;
  height?: number;
  title: string;
  subtitle?: string;
  status?: "valid" | "flag" | "pending";
}

export function ValidationNode({
  x,
  y,
  width = 160,
  height = 48,
  title,
  subtitle,
  status = "valid",
}: ValidationNodeProps) {
  const badgeColor =
    status === "valid"
      ? "var(--color-stage-discover)"
      : status === "flag"
        ? "var(--color-stage-experiment)"
        : "var(--color-muted-foreground)";

  return (
    <g
      transform={`translate(${x}, ${y})`}
      className="diagram-node node-validation"
    >
      <rect
        x={0}
        y={0}
        width={width}
        height={height}
        rx={6}
        fill="var(--color-card)"
        stroke={badgeColor}
        strokeWidth={1.5}
      />
      {/* Checkmark or Shield Icon Badge */}
      <circle cx={18} cy={height / 2} r={9} fill={badgeColor} />
      <path
        d="M 14 24 L 17 27 L 22 21"
        fill="none"
        stroke="var(--color-card)"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <text
        x={34}
        y={subtitle ? height / 2 - 6 : height / 2}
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
          x={34}
          y={height / 2 + 10}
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
