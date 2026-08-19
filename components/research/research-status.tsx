/**
 * components/research/research-status.tsx
 *
 * ResearchStatus — operational status indicator for a research entry.
 *
 * Shows a pulsing dot for active entries and a static dot for inactive ones.
 * CSS-only animation (animate-ping) — no Framer Motion, no client JS.
 * `motion-safe:animate-ping` respects prefers-reduced-motion.
 *
 * Server Component.
 */

import type { ResearchStatus as ResearchStatusType } from "@/types";

// ─── Display config ───────────────────────────────────────────────────────────

const STATUS_LABELS: Record<ResearchStatusType, string> = {
  active: "Active",
  paused: "Paused",
  archived: "Archived",
  concluded: "Concluded",
} as const;

const STATUS_IS_LIVE: Record<ResearchStatusType, boolean> = {
  active: true,
  paused: false,
  archived: false,
  concluded: false,
} as const;

// ─── Types ────────────────────────────────────────────────────────────────────

interface ResearchStatusProps {
  status: ResearchStatusType;
  className?: string;
}

// ─── Component ────────────────────────────────────────────────────────────────

/**
 * Renders an accessible status indicator with a pulsing dot for live states.
 *
 * @param status    - The operational status of the research entry.
 * @param className - Additional class names for the wrapper.
 */
export function ResearchStatus({ status, className }: ResearchStatusProps) {
  const isLive = STATUS_IS_LIVE[status];

  return (
    <div
      className={["inline-flex items-center gap-2", className ?? ""].join(" ")}
      aria-label={`Research status: ${STATUS_LABELS[status]}`}
    >
      <span className="relative flex h-2 w-2 flex-shrink-0" aria-hidden="true">
        {isLive && (
          <span
            className={[
              "absolute inline-flex h-full w-full rounded-full",
              "bg-[var(--color-foreground)] opacity-60",
              "motion-safe:animate-ping",
            ].join(" ")}
          />
        )}
        <span
          className={[
            "relative inline-flex h-2 w-2 rounded-full",
            isLive
              ? "bg-[var(--color-foreground)]"
              : "bg-[var(--color-border)]",
          ].join(" ")}
        />
      </span>

      <span
        className={[
          "font-mono text-[10px] uppercase tracking-[0.2em]",
          isLive
            ? "text-[var(--color-muted-foreground)]"
            : "text-[var(--color-border)]",
        ].join(" ")}
      >
        {STATUS_LABELS[status]}
      </span>
    </div>
  );
}
