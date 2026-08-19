/**
 * components/research-feed/research-status.tsx
 *
 * ResearchStatus — displays the current stage of a research entry.
 *
 * Active stages show a pulsing indicator dot (CSS animate-ping).
 * Concluded entries show a static filled dot.
 *
 * Server Component — no client JS.
 * Motion is pure CSS (animate-ping) — GPU-accelerated, no Framer Motion.
 * CSS animation respects prefers-reduced-motion via Tailwind's `motion-safe:`.
 */

import {
  type ResearchStage,
  stageLabels,
  stageIsActive,
} from "@/config/research";

// ─── Types ────────────────────────────────────────────────────────────────────

interface ResearchStatusProps {
  stage: ResearchStage;
  /** Additional class names for the root element. */
  className?: string;
}

// ─── Component ────────────────────────────────────────────────────────────────

/**
 * Renders the research stage with an animated status indicator.
 *
 * Active stages: pulsing dot (CSS animate-ping, motion-safe).
 * Concluded: static muted dot.
 *
 * @param stage     - Current research stage.
 * @param className - Additional class names.
 */
export function ResearchStatus({ stage, className }: ResearchStatusProps) {
  const isActive = stageIsActive[stage];
  const label = stageLabels[stage];

  return (
    <div
      className={["inline-flex items-center gap-2", className ?? ""].join(" ")}
      aria-label={`Research stage: ${label}`}
    >
      {/* Status dot */}
      <span className="relative flex h-2 w-2 flex-shrink-0" aria-hidden="true">
        {isActive && (
          <span
            className={[
              "absolute inline-flex h-full w-full rounded-full",
              "bg-[var(--color-foreground)] opacity-60",
              // animate-ping only fires when motion is safe
              "motion-safe:animate-ping",
            ].join(" ")}
          />
        )}
        <span
          className={[
            "relative inline-flex h-2 w-2 rounded-full",
            isActive
              ? "bg-[var(--color-foreground)]"
              : "bg-[var(--color-border)]",
          ].join(" ")}
        />
      </span>

      {/* Stage label */}
      <span
        className={[
          "font-mono text-[10px] uppercase tracking-[0.2em]",
          isActive
            ? "text-[var(--color-muted-foreground)]"
            : "text-[var(--color-border)]",
        ].join(" ")}
      >
        {label}
      </span>
    </div>
  );
}
