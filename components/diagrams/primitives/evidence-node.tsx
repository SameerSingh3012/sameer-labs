/**
 * components/diagrams/primitives/evidence-node.tsx
 *
 * SL-037 — Diagram Primitives
 *
 * Evidence Node — Document/telemetry node representing benchmark evidence, PDF files, or dataset inputs.
 */

export interface EvidenceNodeProps {
  x: number;
  y: number;
  width?: number;
  height?: number;
  title: string;
  subtitle?: string;
  classification?: "measured" | "prototype" | "simulation";
}

const CLASS_COLORS: Record<
  NonNullable<EvidenceNodeProps["classification"]>,
  string
> = {
  measured: "var(--color-stage-discover)",
  prototype: "var(--color-stage-experiment)",
  simulation: "var(--color-stage-question)",
};

export function EvidenceNode({
  x,
  y,
  width = 160,
  height = 48,
  title,
  subtitle,
  classification = "measured",
}: EvidenceNodeProps) {
  const accentColor = CLASS_COLORS[classification];

  return (
    <g
      transform={`translate(${x}, ${y})`}
      className="diagram-node node-evidence"
    >
      {/* Document fold shape */}
      <rect
        x={0}
        y={0}
        width={width}
        height={height}
        rx={6}
        fill="var(--color-card)"
        stroke={accentColor}
        strokeWidth={1.5}
      />
      {/* Top right corner fold accent */}
      <path
        d={`M ${width - 12} 0 L ${width} 12 L ${width - 12} 12 Z`}
        fill={accentColor}
      />
      <text
        x={12}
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
          x={12}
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
