/**
 * components/publication/engineering-timeline.tsx
 *
 * SL-035 — Publication primitives.
 *
 * Visual lifecycle stepper for the Sameer Labs research lifecycle:
 *
 *   Observe → Question → Experiment → Discover → Engineer → Evolve
 *
 * Each stage receives:
 *   - A 6px indicator dot in the lifecycle accent color (SL-033 tokens)
 *   - A connecting line between stages
 *   - A label and optional description
 *   - An ctive state that highlights the current/completed stage
 *
 * Renders horizontally on ≥md viewports, vertically on mobile.
 * RSC-compatible — no client-side logic.
 */

import { cn } from "@/lib/utils";

// ─── Types ────────────────────────────────────────────────────────────────────

export type LifecycleStage =
  "observe" | "question" | "experiment" | "discover" | "engineer" | "evolve";

export interface TimelineStage {
  /** The lifecycle stage identifier. */
  stage: LifecycleStage;
  /** Optional override for the stage label. */
  label?: string;
  /** Short description of what happened at this stage in this publication. */
  description?: string;
  /** Whether this stage is the active/current stage in the publication. */
  active?: boolean;
  /** Whether this stage has been completed (rendered differently from active). */
  completed?: boolean;
}

export interface EngineeringTimelineProps {
  /**
   * Ordered list of stages to display.
   * Defaults to the full six-stage Sameer Labs lifecycle.
   */
  stages?: TimelineStage[];
  /** Additional class names on the root element. */
  className?: string;
}

// ─── Default stages ───────────────────────────────────────────────────────────

const DEFAULT_STAGES: TimelineStage[] = [
  { stage: "observe", label: "Observe" },
  { stage: "question", label: "Question" },
  { stage: "experiment", label: "Experiment" },
  { stage: "discover", label: "Discover" },
  { stage: "engineer", label: "Engineer" },
  { stage: "evolve", label: "Evolve" },
];

// ─── Stage accent config ──────────────────────────────────────────────────────

const STAGE_CONFIG: Record<
  LifecycleStage,
  { dot: string; line: string; label: string }
> = {
  observe: {
    dot: "bg-[var(--color-stage-observe)]",
    line: "bg-[var(--color-stage-observe)]/30",
    label: "Observe",
  },
  question: {
    dot: "bg-[var(--color-stage-question)]",
    line: "bg-[var(--color-stage-question)]/30",
    label: "Question",
  },
  experiment: {
    dot: "bg-[var(--color-stage-experiment)]",
    line: "bg-[var(--color-stage-experiment)]/30",
    label: "Experiment",
  },
  discover: {
    dot: "bg-[var(--color-stage-discover)]",
    line: "bg-[var(--color-stage-discover)]/30",
    label: "Discover",
  },
  engineer: {
    dot: "bg-[var(--color-stage-engineer)]",
    line: "bg-[var(--color-stage-engineer)]/30",
    label: "Engineer",
  },
  evolve: {
    dot: "bg-[var(--color-stage-evolve)]",
    line: "bg-[var(--color-stage-evolve)]/30",
    label: "Evolve",
  },
};

// ─── Component ────────────────────────────────────────────────────────────────

/**
 * Visual lifecycle stepper showing the Sameer Labs research lifecycle.
 *
 * @example
 * `	sx
 * <EngineeringTimeline
 *   stages={[
 *     { stage: "observe",    description: "Noticed 40% latency regression on batch OCR.", completed: true },
 *     { stage: "question",   description: "Why does throughput degrade above 50 concurrent requests?", completed: true },
 *     { stage: "experiment", description: "Tested pooling, batching, and async queue strategies.", active: true },
 *   ]}
 * />
 * `
 */
export function EngineeringTimeline({
  stages = DEFAULT_STAGES,
  className,
}: EngineeringTimelineProps) {
  return (
    <div
      className={cn("my-8 w-full overflow-x-auto", className)}
      role="list"
      aria-label="Engineering lifecycle timeline"
    >
      {/* Horizontal layout on md+, stacked on mobile */}
      <div className="flex min-w-max flex-row items-start gap-0 md:min-w-0">
        {stages.map((item, index) => {
          const config = STAGE_CONFIG[item.stage];
          const isLast = index === stages.length - 1;
          const label = item.label ?? config.label;

          return (
            <div
              key={item.stage}
              className="flex flex-1 flex-col items-center"
              role="listitem"
            >
              {/* Dot + connector line row */}
              <div className="flex w-full items-center">
                {/* Dot */}
                <div
                  className={cn(
                    "relative z-10 h-3 w-3 shrink-0 rounded-full border-2 border-[var(--color-background)]",
                    item.active || item.completed
                      ? config.dot
                      : "bg-[var(--color-border)]",
                    item.active &&
                      "ring-2 ring-offset-1 ring-offset-[var(--color-background)]",
                    item.active && config.dot.replace("bg-", "ring-"),
                  )}
                  aria-hidden="true"
                />

                {/* Connector line (hidden after last stage) */}
                {!isLast && (
                  <div
                    className={cn(
                      "h-px flex-1",
                      item.completed ? config.line : "bg-[var(--color-border)]",
                    )}
                    aria-hidden="true"
                  />
                )}
              </div>

              {/* Stage label + description */}
              <div className="mt-2 w-full pr-4 text-left">
                <span
                  className={cn(
                    "font-mono text-[10px] uppercase tracking-widest",
                    item.active
                      ? "text-[var(--color-foreground)] font-semibold"
                      : item.completed
                        ? "text-[var(--color-muted-foreground)]"
                        : "text-[var(--color-border)]",
                  )}
                >
                  {label}
                </span>
                {item.description && (
                  <p className="mt-0.5 text-[11px] leading-snug text-[var(--color-muted-foreground)]">
                    {item.description}
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
