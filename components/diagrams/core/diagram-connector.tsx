/**
 * components/diagrams/core/diagram-connector.tsx
 *
 * SL-037 — Diagram Language Core
 *
 * Vector path connector for connecting diagram nodes.
 * Supports orthogonal elbow paths, straight lines, dashed/dotted paths,
 * and inline text labels along the connector path.
 */

export interface Point {
  x: number;
  y: number;
}

export interface DiagramConnectorProps {
  /** Starting coordinate {x, y} */
  from: Point;
  /** Ending coordinate {x, y} */
  to: Point;
  /** Routing style: 'orthogonal' (default, right-angle elbows) or 'straight' */
  variant?: "orthogonal" | "straight";
  /** Stroke treatment: 'solid' (default), 'dashed' (conditional/fallback), 'dotted' (data/telemetry) */
  lineStyle?: "solid" | "dashed" | "dotted";
  /** Marker type: 'arrow-default', 'arrow-muted', 'arrow-discover', etc. Defaults to 'arrow-default' */
  markerEnd?: string;
  /** Custom stroke color (CSS variable or hex). Defaults to 'var(--color-border)' or 'var(--color-foreground)' */
  stroke?: string;
  /** Stroke width in px. Defaults to 1.5 */
  strokeWidth?: number;
  /** Optional label text to render along the path */
  label?: string;
  /** Sub-label or telemetry tag (e.g. "(35% cost saved)") */
  sublabel?: string;
  /** Offset for label placement along path (percentage e.g. 0.5 for midpoint) */
  labelOffset?: number;
  /** Intermediate turn point for orthogonal routing (optional X or Y coordinate) */
  midPoint?: number;
  /** Routing orientation for orthogonal elbows: 'horizontal-first' | 'vertical-first' */
  orientation?: "horizontal-first" | "vertical-first";
}

export function DiagramConnector({
  from,
  to,
  variant = "orthogonal",
  lineStyle = "solid",
  markerEnd = "arrow-default",
  stroke = "var(--color-muted-foreground)",
  strokeWidth = 1.5,
  label,
  sublabel,
  midPoint,
  orientation = "horizontal-first",
}: DiagramConnectorProps) {
  let pathD = "";
  let midX = (from.x + to.x) / 2;
  let midY = (from.y + to.y) / 2;

  if (variant === "straight") {
    pathD = `M ${from.x} ${from.y} L ${to.x} ${to.y}`;
  } else {
    // Orthogonal elbow routing
    if (orientation === "horizontal-first") {
      const turnX = midPoint ?? midX;
      pathD = `M ${from.x} ${from.y} L ${turnX} ${from.y} L ${turnX} ${to.y} L ${to.x} ${to.y}`;
      midX = turnX;
      midY = (from.y + to.y) / 2;
    } else {
      const turnY = midPoint ?? midY;
      pathD = `M ${from.x} ${from.y} L ${from.x} ${turnY} L ${to.x} ${turnY} L ${to.x} ${to.y}`;
      midX = (from.x + to.x) / 2;
      midY = turnY;
    }
  }

  const dashArray =
    lineStyle === "dashed" ? "6 4" : lineStyle === "dotted" ? "2 3" : undefined;

  return (
    <g className="diagram-connector">
      {/* Path line */}
      <path
        d={pathD}
        fill="none"
        stroke={stroke}
        strokeWidth={strokeWidth}
        strokeDasharray={dashArray}
        markerEnd={markerEnd ? `url(#${markerEnd})` : undefined}
      />

      {/* Label backdrop and text */}
      {label && (
        <g transform={`translate(${midX}, ${midY})`}>
          <rect
            x={-(label.length * 3.5 + 8)}
            y={sublabel ? -14 : -10}
            width={label.length * 7 + 16}
            height={sublabel ? 26 : 18}
            rx={4}
            fill="var(--color-card)"
            stroke="var(--color-border)"
            strokeWidth={1}
          />
          <text
            x={0}
            y={sublabel ? -2 : 2}
            textAnchor="middle"
            dominantBaseline="middle"
            fill="var(--color-foreground)"
            fontSize={10}
            fontWeight={500}
            fontFamily="var(--font-mono)"
          >
            {label}
          </text>
          {sublabel && (
            <text
              x={0}
              y={10}
              textAnchor="middle"
              dominantBaseline="middle"
              fill="var(--color-muted-foreground)"
              fontSize={8}
              fontFamily="var(--font-mono)"
            >
              {sublabel}
            </text>
          )}
        </g>
      )}
    </g>
  );
}
