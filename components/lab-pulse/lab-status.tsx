/**
 * components/lab-pulse/lab-status.tsx
 *
 * LabStatus — displays the current status of a lab experiment.
 *
 * Active entries show a pulsing indicator dot (CSS animate-ping).
 * Archived entries show a static muted dot.
 *
 * Server Component — no client JS.
 * Motion is pure CSS (animate-ping) — GPU-accelerated, no Framer Motion.
 * CSS animation respects prefers-reduced-motion via Tailwind's `motion-safe:`.
 *
 * Design tokens consumed:
 *   `--color-foreground`       — active dot fill + label text
 *   `--color-border`           — archived dot fill + label text
 *   `--color-muted-foreground` — active stage label text
 */

import type { LabStatus } from "@/types";
import { labStatusLabels, labStatusIsActive } from "@/config/lab";

// ─── Types ────────────────────────────────────────────────────────────────────

interface LabStatusProps {
  status: LabStatus;
  /** Additional class names applied to the root element. */
  className?: string;
}

// ─── Component ────────────────────────────────────────────────────────────────

/**
 * Renders the lab experiment status with an animated indicator.
 *
 * Active status: pulsing dot (CSS animate-ping, motion-safe).
 * Archived: static muted dot.
 *
 * @param status    - Current lab experiment status.
 * @param className - Additional class names.
 */
export function LabStatus({ status, className }: LabStatusProps) {
  const isActive = labStatusIsActive[status];
  const label = labStatusLabels[status];

  return (
    <div
      className={["inline-flex items-center gap-2", className ?? ""].join(" ")}
      aria-label={`Lab status: ${label}`}
    >
      {/* Status dot — decorative, status communicated by aria-label above */}
      <span className="relative flex h-2 w-2 flex-shrink-0" aria-hidden="true">
        {isActive && (
          <span
            className={[
              "absolute inline-flex h-full w-full rounded-full",
              "bg-[var(--color-foreground)] opacity-60",
              // Fires only when prefers-reduced-motion: no-preference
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

      {/* Status label */}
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
