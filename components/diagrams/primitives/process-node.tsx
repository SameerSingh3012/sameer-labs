/**
 * components/diagrams/primitives/process-node.tsx
 *
 * SL-037 — Diagram Primitives
 *
 * Process Node — Represents a pipeline step, computation, or image/data transformation.
 */

export interface ProcessNodeProps {
  x: number;
  y: number;
  width?: number;
  height?: number;
  title: string;
  subtitle?: string;
  badge?: string;
}

export function ProcessNode({
  x,
  y,
  width = 160,
  height = 48,
  title,
  subtitle,
  badge,
}: ProcessNodeProps) {
  return (
    <g
      transform={`translate(${x}, ${y})`}
      className="diagram-node node-process"
    >
      <rect
        x={0}
        y={0}
        width={width}
        height={height}
        rx={12}
        fill="var(--color-muted)"
        stroke="var(--color-border)"
        strokeWidth={1}
      />
      <text
        x={width / 2}
        y={subtitle ? height / 2 - 6 : height / 2}
        textAnchor="middle"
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
          x={width / 2}
          y={height / 2 + 10}
          textAnchor="middle"
          dominantBaseline="middle"
          fontFamily="var(--font-mono)"
          fontSize={9}
          fill="var(--color-muted-foreground)"
        >
          {subtitle}
        </text>
      )}
      {badge && (
        <g transform={`translate(${width - 12}, -6)`}>
          <rect
            x={-20}
            y={0}
            width={28}
            height={14}
            rx={3}
            fill="var(--color-foreground)"
          />
          <text
            x={-6}
            y={9}
            textAnchor="middle"
            fontFamily="var(--font-mono)"
            fontSize={8}
            fill="var(--color-background)"
            fontWeight={700}
          >
            {badge}
          </text>
        </g>
      )}
    </g>
  );
}
