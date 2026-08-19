/**
 * components/diagrams/primitives/decision-node.tsx
 *
 * SL-037 — Diagram Primitives
 *
 * Decision Node — Diamond node representing a decision gate, confidence evaluation, or conditional logic branch.
 */

export interface DecisionNodeProps {
  x: number;
  y: number;
  width?: number;
  height?: number;
  title: string;
  subtitle?: string;
}

export function DecisionNode({
  x,
  y,
  width = 160,
  height = 64,
  title,
  subtitle,
}: DecisionNodeProps) {
  const halfW = width / 2;
  const halfH = height / 2;
  const pathD = `M ${halfW} 0 L ${width} ${halfH} L ${halfW} ${height} L 0 ${halfH} Z`;

  return (
    <g
      transform={`translate(${x}, ${y})`}
      className="diagram-node node-decision"
    >
      <path
        d={pathD}
        fill="var(--color-card)"
        stroke="var(--color-stage-question)"
        strokeWidth={1.5}
      />
      <text
        x={halfW}
        y={subtitle ? halfH - 6 : halfH}
        textAnchor="middle"
        dominantBaseline="middle"
        fontFamily="var(--font-sans)"
        fontSize={10}
        fontWeight={600}
        fill="var(--color-foreground)"
      >
        {title}
      </text>
      {subtitle && (
        <text
          x={halfW}
          y={halfH + 10}
          textAnchor="middle"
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
