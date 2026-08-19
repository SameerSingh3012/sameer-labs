/**
 * components/diagrams/primitives/storage-node.tsx
 *
 * SL-037 — Diagram Primitives
 *
 * Storage Node — Cylinder node representing databases, cache stores (Redis), or audit logs (PostgreSQL).
 */

export interface StorageNodeProps {
  x: number;
  y: number;
  width?: number;
  height?: number;
  title: string;
  subtitle?: string;
}

export function StorageNode({
  x,
  y,
  width = 140,
  height = 56,
  title,
  subtitle,
}: StorageNodeProps) {
  const ry = 8;
  return (
    <g
      transform={`translate(${x}, ${y})`}
      className="diagram-node node-storage"
    >
      {/* Cylinder body */}
      <path
        d={`M 0 ${ry} A ${width / 2} ${ry} 0 0 0 ${width} ${ry} L ${width} ${height - ry} A ${width / 2} ${ry} 0 0 1 0 ${height - ry} Z`}
        fill="var(--color-card)"
        stroke="var(--color-border)"
        strokeWidth={1}
      />
      {/* Cylinder top ellipse */}
      <ellipse
        cx={width / 2}
        cy={ry}
        rx={width / 2}
        ry={ry}
        fill="var(--color-muted)"
        stroke="var(--color-border)"
        strokeWidth={1}
      />
      {/* Label text */}
      <text
        x={width / 2}
        y={subtitle ? height / 2 + 2 : height / 2 + 4}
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
          y={height / 2 + 16}
          textAnchor="middle"
          dominantBaseline="middle"
          fontFamily="var(--font-mono)"
          fontSize={8}
          fill="var(--color-muted-foreground)"
        >
          {subtitle}
        </text>
      )}
    </g>
  );
}
