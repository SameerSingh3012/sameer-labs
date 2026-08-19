/**
 * components/diagrams/core/diagram-canvas.tsx
 *
 * SL-037 — Diagram Language Core
 *
 * Root SVG canvas for all Sameer Labs engineering diagrams.
 *
 * Features:
 *   - Snapped to 16px spatial grid system
 *   - Built-in SVG marker definitions (<defs>) for unified arrows & indicators
 *   - Accessible via role="img", <title>, and <desc>
 *   - Pure Server Component (SVG-only, zero client JS)
 *   - Theme-aware via CSS custom properties
 */

import type { SVGProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface DiagramCanvasProps extends SVGProps<SVGSVGElement> {
  /** Width of the SVG canvas in 16px grid units (e.g. 800) */
  width?: number;
  /** Height of the SVG canvas in 16px grid units (e.g. 400) */
  height?: number;
  /** Accessible title for screen readers */
  title: string;
  /** Accessible description detailing the diagram contents */
  description?: string;
  /** Whether to show a faint 16px background grid */
  showGrid?: boolean;
  /** Canvas contents (nodes, connectors, groups) */
  children: ReactNode;
}

export function DiagramCanvas({
  width = 800,
  height = 400,
  title,
  description,
  showGrid = false,
  className,
  children,
  ...props
}: DiagramCanvasProps) {
  const titleId = `diagram-title-${title.toLowerCase().replace(/[^a-z0-9]/g, "-")}`;
  const descId = description ? `${titleId}-desc` : undefined;

  return (
    <div
      className={cn(
        "my-8 w-full overflow-x-auto rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-card)] p-4 sm:p-6",
        className,
      )}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox={`0 0 ${width} ${height}`}
        width="100%"
        height="100%"
        role="img"
        aria-labelledby={descId ? `${titleId} ${descId}` : titleId}
        className="h-auto w-full max-w-full overflow-visible font-mono text-xs select-none"
        {...props}
      >
        <title id={titleId}>{title}</title>
        {description && <desc id={descId}>{description}</desc>}

        <defs>
          {/* Faint 16px grid pattern */}
          {showGrid && (
            <pattern
              id="diagram-grid-16"
              width="16"
              height="16"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 16 0 L 0 0 0 16"
                fill="none"
                stroke="var(--color-border)"
                strokeWidth="0.5"
                opacity="0.3"
              />
            </pattern>
          )}

          {/* Unified Arrow Markers */}
          <marker
            id="arrow-default"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="var(--color-foreground)" />
          </marker>

          <marker
            id="arrow-muted"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path
              d="M 0 1.5 L 8 5 L 0 8.5 z"
              fill="var(--color-muted-foreground)"
            />
          </marker>

          {/* Lifecycle-tinted arrow markers */}
          <marker
            id="arrow-observe"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path
              d="M 0 1.5 L 8 5 L 0 8.5 z"
              fill="var(--color-stage-observe)"
            />
          </marker>
          <marker
            id="arrow-question"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path
              d="M 0 1.5 L 8 5 L 0 8.5 z"
              fill="var(--color-stage-question)"
            />
          </marker>
          <marker
            id="arrow-experiment"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path
              d="M 0 1.5 L 8 5 L 0 8.5 z"
              fill="var(--color-stage-experiment)"
            />
          </marker>
          <marker
            id="arrow-discover"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path
              d="M 0 1.5 L 8 5 L 0 8.5 z"
              fill="var(--color-stage-discover)"
            />
          </marker>
          <marker
            id="arrow-engineer"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path
              d="M 0 1.5 L 8 5 L 0 8.5 z"
              fill="var(--color-stage-engineer)"
            />
          </marker>
          <marker
            id="arrow-evolve"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path
              d="M 0 1.5 L 8 5 L 0 8.5 z"
              fill="var(--color-stage-evolve)"
            />
          </marker>
        </defs>

        {showGrid && (
          <rect width={width} height={height} fill="url(#diagram-grid-16)" />
        )}

        {children}
      </svg>
    </div>
  );
}
