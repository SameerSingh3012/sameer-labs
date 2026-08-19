/**
 * components/project/project-metrics.tsx
 *
 * Renders a grid of key project metrics — quantitative outcomes that
 * demonstrate the impact of the engineering work.
 *
 * Metrics are sourced from `ProjectFrontmatter.metrics[]` and passed in
 * as a typed array so any project can supply its own values.
 *
 * Server Component — no client JS required.
 */

import type { ProjectMetricEntry } from "@/types";
import { cn } from "@/lib/utils";

// ─── Types ────────────────────────────────────────────────────────────────────

/**
 * Re-exported alias for backward compatibility with any existing imports
 * of `ProjectMetric` from this module.
 * The canonical type is `ProjectMetricEntry` in `@/types`.
 */
export type { ProjectMetricEntry as ProjectMetric };

interface ProjectMetricsProps {
  /** Metrics to display. Empty arrays render nothing. */
  metrics: ProjectMetricEntry[];
  /** Optional section heading. Defaults to "Results". */
  heading?: string;
  /** Additional class names for the section wrapper. */
  className?: string;
}

// ─── Component ────────────────────────────────────────────────────────────────

/**
 * Displays a labelled grid of quantitative project outcomes.
 *
 * Each metric shows a prominent `value` (e.g. "80%") with a descriptive
 * `label` below it. An optional `description` can add further context.
 *
 * The grid adapts: 2 columns on mobile, 4 columns from `md` upward.
 * When fewer than 4 metrics are provided the grid auto-fills from the left.
 *
 * @param props.metrics   - Array of metrics to render.
 * @param props.heading   - Optional custom section heading.
 * @param props.className - Additional wrapper class names.
 */
export function ProjectMetrics({
  metrics,
  heading = "Results",
  className,
}: ProjectMetricsProps) {
  if (metrics.length === 0) return null;

  return (
    <section
      aria-label={heading}
      className={cn(
        "rounded-[var(--radius-lg)] border border-[var(--color-border)] p-6",
        className,
      )}
    >
      <h2 className="mb-6 text-xs font-mono font-medium uppercase tracking-widest text-[var(--color-muted-foreground)]">
        {heading}
      </h2>
      <dl className="grid grid-cols-2 gap-6 md:grid-cols-4">
        {metrics.map((metric) => (
          <div key={metric.label} className="flex flex-col gap-1">
            <dt className="text-sm text-[var(--color-muted-foreground)]">
              {metric.label}
            </dt>
            <dd className="text-2xl font-semibold tracking-tight text-[var(--color-foreground)]">
              {metric.value}
            </dd>
            {metric.description && (
              <dd className="text-xs text-[var(--color-muted-foreground)]">
                {metric.description}
              </dd>
            )}
          </div>
        ))}
      </dl>{" "}
    </section>
  );
}
