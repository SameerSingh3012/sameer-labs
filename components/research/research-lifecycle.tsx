/**
 * components/research/research-lifecycle.tsx
 *
 * ResearchLifecycleStepper — Visual 6-stage evolution sequence for Research entries.
 *
 * Sequence: observe → question → experiment → discover → engineer → evolve
 *
 * Server Component — no client JS required.
 * Uses semantic design tokens and badge primitive.
 */

import type { ResearchLifecycleStage } from "@/types";
import { cn } from "@/lib/utils";

// ─── Stage Display Metadata ───────────────────────────────────────────────────

export const LIFECYCLE_STAGES: readonly ResearchLifecycleStage[] = [
  "observe",
  "question",
  "experiment",
  "discover",
  "engineer",
  "evolve",
] as const;

export const LIFECYCLE_LABELS: Record<ResearchLifecycleStage, string> = {
  observe: "Observe",
  question: "Question",
  experiment: "Experiment",
  discover: "Discover",
  engineer: "Engineer",
  evolve: "Evolve",
};

// ─── Types ────────────────────────────────────────────────────────────────────

interface ResearchLifecycleProps {
  currentStage: ResearchLifecycleStage;
  className?: string;
}

// ─── Component ────────────────────────────────────────────────────────────────

/**
 * Visual lifecycle stepper for research progression.
 */
export function ResearchLifecycleStepper({
  currentStage,
  className,
}: ResearchLifecycleProps) {
  const currentIndex = LIFECYCLE_STAGES.indexOf(currentStage);

  return (
    <div
      className={cn("flex flex-wrap items-center gap-1.5", className)}
      aria-label={`Current lifecycle stage: ${LIFECYCLE_LABELS[currentStage]}`}
    >
      {LIFECYCLE_STAGES.map((stage, idx) => {
        const isCurrent = stage === currentStage;
        const isPassed = idx < currentIndex;

        return (
          <div key={stage} className="flex items-center gap-1.5">
            <span
              className={cn(
                "rounded-[var(--radius-sm)] border px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider transition-colors",
                isCurrent
                  ? "border-[var(--color-foreground)] bg-[var(--color-foreground)] font-semibold text-[var(--color-background)]"
                  : isPassed
                    ? "border-[var(--color-border)] bg-[var(--color-muted)] text-[var(--color-foreground)]"
                    : "border-transparent bg-transparent text-[var(--color-muted-foreground)] opacity-50",
              )}
            >
              {LIFECYCLE_LABELS[stage]}
            </span>
            {idx < LIFECYCLE_STAGES.length - 1 && (
              <span
                aria-hidden="true"
                className="font-mono text-[10px] text-[var(--color-border)] opacity-60"
              >
                →
              </span>
            )}
          </div>
        );
      })}
    </div>
  );
}
