/**
 * components/publication/benchmark-card.tsx
 *
 * SL-035 — Publication primitives.
 *
 * Performance benchmark metric card for engineering publications.
 * Renders a single metric with its measured value and classification.
 *
 * Classifications per SL-032:
 *   measured   — observed from a real system (green discover accent)
 *   prototype  — gathered in a controlled environment (amber experiment accent)
 *   simulation — estimated or modelled (violet question accent)
 *
 * Designed to be composed into a grid:
 *   <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
 *     <BenchmarkCard metric="Throughput" value="847 lines/s" classification="measured" />
 *     ...
 *   </div>
 *
 * RSC-compatible — no client-side logic.
 */

import { cn } from "@/lib/utils";

// ─── Types ────────────────────────────────────────────────────────────────────

export type BenchmarkClassification = "measured" | "prototype" | "simulation";

export interface BenchmarkCardProps {
  /** The metric name e.g. "OCR Throughput". */
  metric: string;
  /** The value string e.g. "847 lines/s" or "94.3%". */
  value: string;
  /** Evidence classification — controls accent color. */
  classification: BenchmarkClassification;
  /** Optional clarifying note e.g. "Tesseract 4 · 300 DPI · benchmark set". */
  note?: string;
  /** Additional class names. */
  className?: string;
}

// ─── Classification config ────────────────────────────────────────────────────

const CLASSIFICATION_CONFIG: Record<
  BenchmarkClassification,
  { accent: string; label: string; valueCls: string }
> = {
  measured: {
    accent: "border-t-[var(--color-stage-discover)]",
    label: "Measured",
    valueCls: "text-[var(--color-stage-discover)]",
  },
  prototype: {
    accent: "border-t-[var(--color-stage-experiment)]",
    label: "Prototype",
    valueCls: "text-[var(--color-stage-experiment)]",
  },
  simulation: {
    accent: "border-t-[var(--color-stage-question)]",
    label: "Simulation",
    valueCls: "text-[var(--color-stage-question)]",
  },
};

// ─── Component ────────────────────────────────────────────────────────────────

/**
 * Single benchmark metric card.
 *
 * @example
 * `	sx
 * <BenchmarkCard
 *   metric="OCR Throughput"
 *   value="847 lines/s"
 *   classification="measured"
 *   note="Tesseract 4 · 300 DPI · benchmark set"
 * />
 * `
 */
export function BenchmarkCard({
  metric,
  value,
  classification,
  note,
  className,
}: BenchmarkCardProps) {
  const config = CLASSIFICATION_CONFIG[classification];

  return (
    <div
      className={cn(
        // Top border accent (3px — thinner than left-border callouts)
        "border-t-2",
        config.accent,
        // Card surface
        "rounded-[var(--radius)] border border-[var(--color-border)]",
        "bg-[var(--color-card)] px-4 py-4",
        className,
      )}
      role="figure"
      aria-label={`${metric}: ${value}`}
    >
      {/* Classification badge */}
      <span className="font-mono text-[9px] uppercase tracking-widest text-[var(--color-muted-foreground)]">
        {config.label}
      </span>

      {/* Value — large, high-contrast */}
      <p
        className={cn(
          "my-1 text-2xl font-semibold leading-none tracking-tight",
          config.valueCls,
        )}
      >
        {value}
      </p>

      {/* Metric name */}
      <p className="text-xs font-medium text-[var(--color-foreground)]">
        {metric}
      </p>

      {/* Optional note */}
      {note && (
        <p className="mt-1.5 font-mono text-[9px] leading-snug text-[var(--color-muted-foreground)]">
          {note}
        </p>
      )}
    </div>
  );
}
