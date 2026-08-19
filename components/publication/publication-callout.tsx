/**
 * components/publication/publication-callout.tsx
 *
 * SL-035 — Publication primitives.
 *
 * A semantically-typed callout block for engineering publications.
 * Six variants map directly to the Sameer Labs research lifecycle:
 *
 *   observation — something noticed in the system
 *   question    — an open research inquiry
 *   hypothesis  — a proposed explanation or prediction
 *   evidence    — measured or observed data supporting a claim
 *   decision    — an architecture or engineering decision record
 *   warning     — a known limitation, failure scenario, or caution
 *
 * Visual treatment:
 *   - 4px left-border accent using the lifecycle stage color tokens (SL-033)
 *   - Muted background tint at /8 opacity via g-[color]/8 syntax
 *   - Label chip in font-mono uppercase at the top
 *
 * RSC-compatible — no client-side logic.
 */

import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils";

// ─── Types ────────────────────────────────────────────────────────────────────

export type CalloutVariant =
  | "observation"
  | "question"
  | "hypothesis"
  | "evidence"
  | "decision"
  | "warning";

export interface PublicationCalloutProps extends ComponentPropsWithoutRef<"aside"> {
  /** Semantic type of the callout — controls border colour and label. */
  variant?: CalloutVariant;
  /** Override the auto-generated label with a custom string. */
  label?: string;
}

// ─── Variant config ───────────────────────────────────────────────────────────

/**
 * Maps each callout variant to:
 *   - order — left-border CSS class using a lifecycle stage token
 *   - g     — faint background tint using the same token
 *   - label  — default mono label text
 *   - dot    — indicator dot color class
 */
const VARIANT_CONFIG: Record<
  CalloutVariant,
  { border: string; bg: string; label: string; dot: string }
> = {
  observation: {
    border: "border-l-[var(--color-stage-observe)]",
    bg: "bg-[var(--color-stage-observe)]/[0.06]",
    dot: "bg-[var(--color-stage-observe)]",
    label: "Observation",
  },
  question: {
    border: "border-l-[var(--color-stage-question)]",
    bg: "bg-[var(--color-stage-question)]/[0.06]",
    dot: "bg-[var(--color-stage-question)]",
    label: "Research Question",
  },
  hypothesis: {
    border: "border-l-[var(--color-stage-experiment)]",
    bg: "bg-[var(--color-stage-experiment)]/[0.06]",
    dot: "bg-[var(--color-stage-experiment)]",
    label: "Hypothesis",
  },
  evidence: {
    border: "border-l-[var(--color-stage-discover)]",
    bg: "bg-[var(--color-stage-discover)]/[0.06]",
    dot: "bg-[var(--color-stage-discover)]",
    label: "Evidence",
  },
  decision: {
    border: "border-l-[var(--color-stage-engineer)]",
    bg: "bg-[var(--color-stage-engineer)]/[0.06]",
    dot: "bg-[var(--color-stage-engineer)]",
    label: "Engineering Decision",
  },
  warning: {
    border: "border-l-[var(--color-stage-evolve)]",
    bg: "bg-[var(--color-stage-evolve)]/[0.06]",
    dot: "bg-[var(--color-stage-evolve)]",
    label: "Warning",
  },
};

// ─── Component ────────────────────────────────────────────────────────────────

/**
 * Semantically-typed callout block for engineering publications.
 *
 * @param variant - Semantic type (defaults to "observation").
 * @param label   - Override the auto-generated label.
 *
 * @example
 * `	sx
 * <PublicationCallout variant="hypothesis">
 *   Batching OCR calls in groups of 8 will reduce API latency by 40%.
 * </PublicationCallout>
 * `
 */
export function PublicationCallout({
  variant = "observation",
  label,
  className,
  children,
  ...props
}: PublicationCalloutProps) {
  const config = VARIANT_CONFIG[variant];
  const displayLabel = label ?? config.label;

  return (
    <aside
      className={cn(
        // Left border accent (4px lifecycle color)
        "border-l-4",
        config.border,
        // Faint tinted background
        config.bg,
        // Shape & padding
        "rounded-r-[var(--radius)] px-5 py-4",
        // Vertical rhythm
        "my-6",
        className,
      )}
      aria-label={displayLabel}
      {...props}
    >
      {/* Label chip */}
      <div className="mb-2 flex items-center gap-2">
        <span
          className={cn("inline-block h-1.5 w-1.5 rounded-full", config.dot)}
          aria-hidden="true"
        />
        <span className="font-mono text-[10px] font-medium uppercase tracking-widest text-[var(--color-muted-foreground)]">
          {displayLabel}
        </span>
      </div>

      {/* Body */}
      <div className="text-sm leading-relaxed text-[var(--color-foreground)]">
        {children}
      </div>
    </aside>
  );
}
