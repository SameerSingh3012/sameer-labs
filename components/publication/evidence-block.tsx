/**
 * components/publication/evidence-block.tsx
 *
 * SL-035 — Publication primitives.
 *
 * Displays a structured evidence record for engineering publications.
 * Distinguishes evidence classification per the SL-032 specification:
 *
 *   measured   — observed from a real system at production or benchmark scale
 *   prototype  — gathered from a controlled prototype or staging environment
 *   simulation — estimated or modelled; not yet empirically validated
 *
 * RSC-compatible — no client-side logic.
 */

import { cn } from "@/lib/utils";
import { Badge } from "@/components/core/badge";

// ─── Types ────────────────────────────────────────────────────────────────────

export type EvidenceClassification = "measured" | "prototype" | "simulation";
export type EvidenceType =
  "empirical" | "experimental" | "observational" | "analytical" | "anecdotal";

export interface EvidenceBlockProps {
  /** The type of evidence e.g. "empirical", "experimental". */
  type: EvidenceType;
  /** Confidence level expressed as a label e.g. "High", "Medium". */
  confidence: "High" | "Medium" | "Low" | "Unverified";
  /** Whether this evidence is measured, prototype-sourced, or simulated. */
  classification: EvidenceClassification;
  /** Human-readable description of the evidence. */
  description: string;
  /** Optional source label e.g. "Astra v0.3 · Production benchmark". */
  source?: string;
  /** Additional class names. */
  className?: string;
}

// ─── Classification styles ────────────────────────────────────────────────────

const CLASSIFICATION_STYLES: Record<
  EvidenceClassification,
  { border: string; label: string }
> = {
  measured: {
    border: "border-l-[var(--color-stage-discover)]",
    label: "Measured",
  },
  prototype: {
    border: "border-l-[var(--color-stage-experiment)]",
    label: "Prototype",
  },
  simulation: {
    border: "border-l-[var(--color-stage-question)]",
    label: "Simulation",
  },
};

const CONFIDENCE_COLORS: Record<EvidenceBlockProps["confidence"], string> = {
  High: "border-[var(--color-stage-discover)] text-[var(--color-stage-discover)]",
  Medium:
    "border-[var(--color-stage-experiment)] text-[var(--color-stage-experiment)]",
  Low: "border-[var(--color-border)] text-[var(--color-muted-foreground)]",
  Unverified:
    "border-[var(--color-border)] text-[var(--color-muted-foreground)]",
};

// ─── Component ────────────────────────────────────────────────────────────────

/**
 * Structured evidence record for engineering publications.
 *
 * @example
 * `	sx
 * <EvidenceBlock
 *   type="empirical"
 *   confidence="High"
 *   classification="measured"
 *   description="OCR pipeline processes 847 lines in 2.3s on a standard benchmark dataset."
 *   source="EDI v1.2 · Benchmark run 2025-11"
 * />
 * `
 */
export function EvidenceBlock({
  type,
  confidence,
  classification,
  description,
  source,
  className,
}: EvidenceBlockProps) {
  const cls = CLASSIFICATION_STYLES[classification];

  return (
    <div
      className={cn(
        "my-5 border-l-4 rounded-r-[var(--radius)]",
        cls.border,
        "bg-[var(--color-muted)] px-5 py-4",
        className,
      )}
      role="note"
      aria-label={`Evidence: ${type}`}
    >
      {/* Header row */}
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <Badge variant="outline" className="capitalize">
          {type}
        </Badge>
        <Badge
          variant="outline"
          className={cn("capitalize", CONFIDENCE_COLORS[confidence])}
        >
          {confidence} confidence
        </Badge>
        <Badge
          variant="outline"
          className="font-mono text-[9px] uppercase tracking-widest"
        >
          {cls.label}
        </Badge>
      </div>

      {/* Description */}
      <p className="text-sm leading-relaxed text-[var(--color-foreground)]">
        {description}
      </p>

      {/* Source attribution */}
      {source && (
        <p className="mt-2 font-mono text-[10px] text-[var(--color-muted-foreground)]">
          Source: {source}
        </p>
      )}
    </div>
  );
}
