/**
 * components/research/research-stage.tsx
 *
 * ResearchStage — displays the current stage in the research progression.
 *
 * Renders both the stage label and an optional five-step progress indicator
 * showing where this stage sits in the full progression.
 *
 * Server Component — no client JS required.
 */

import type { ResearchStage as ResearchStageType } from "@/types";
import {
  STAGE_LABELS,
  STAGE_IS_ACTIVE,
  STAGE_ORDER,
} from "@/lib/research/helpers";

// ─── Constants ────────────────────────────────────────────────────────────────

const STAGE_SEQUENCE: ResearchStageType[] = [
  "exploring",
  "hypothesising",
  "investigating",
  "validating",
  "concluded",
];

// ─── Types ────────────────────────────────────────────────────────────────────

interface ResearchStageProps {
  stage: ResearchStageType;
  /** When true, renders the five-step progress pip row. Default false. */
  showProgress?: boolean;
  className?: string;
}

// ─── Component ────────────────────────────────────────────────────────────────

/**
 * Renders the research stage label and an optional progress indicator.
 *
 * Progress indicator: five small pips, filled up to the current stage.
 * Purely visual — `aria-hidden` on the pip row.
 *
 * @param stage        - Current research stage.
 * @param showProgress - Whether to render the pip progress row.
 */
export function ResearchStage({
  stage,
  showProgress = false,
  className,
}: ResearchStageProps) {
  const isActive = STAGE_IS_ACTIVE[stage];
  const currentOrder = STAGE_ORDER[stage];

  return (
    <div
      className={["flex flex-col gap-1.5", className ?? ""].join(" ")}
      aria-label={`Research stage: ${STAGE_LABELS[stage]}`}
    >
      {/* Stage label */}
      <span
        className={[
          "font-mono text-[10px] uppercase tracking-[0.2em]",
          isActive
            ? "text-[var(--color-muted-foreground)]"
            : "text-[var(--color-border)]",
        ].join(" ")}
      >
        {STAGE_LABELS[stage]}
      </span>

      {/* Progress pips */}
      {showProgress && (
        <div
          className="flex items-center gap-1"
          aria-hidden="true"
          role="presentation"
        >
          {STAGE_SEQUENCE.map((s, i) => {
            const isFilled = i <= currentOrder;
            return (
              <div
                key={s}
                className={[
                  "h-1 w-4 rounded-full",
                  isFilled
                    ? "bg-[var(--color-foreground)]"
                    : "bg-[var(--color-border)]",
                ].join(" ")}
              />
            );
          })}
        </div>
      )}
    </div>
  );
}
