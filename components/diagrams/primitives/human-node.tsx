/**
 * components/diagrams/primitives/human-node.tsx
 *
 * SL-037 — Diagram Primitives
 *
 * Human Node — Person/operator node representing manual CAD review, operator audit queues, or human-in-the-loop steps.
 */

export interface HumanNodeProps {
  x: number;
  y: number;
  width?: number;
  height?: number;
  title: string;
  subtitle?: string;
}

export function HumanNode({
  x,
  y,
  width = 160,
  height = 48,
  title,
  subtitle,
}: HumanNodeProps) {
  return (
    <g transform={`translate(${x}, ${y})`} className="diagram-node node-human">
      <rect
        x={0}
        y={0}
        width={width}
        height={height}
        rx={6}
        fill="var(--color-card)"
        stroke="var(--color-stage-experiment)"
        strokeWidth={1.5}
        strokeDasharray="4 2"
      />
      {/* Person Icon */}
      <circle
        cx={18}
        cy={height / 2 - 4}
        r={4}
        fill="var(--color-stage-experiment)"
      />
      <path
        d={`M 10 ${height / 2 + 10} A 8 8 0 0 1 26 ${height / 2 + 10}`}
        fill="none"
        stroke="var(--color-stage-experiment)"
        strokeWidth={2}
        strokeLinecap="round"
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
