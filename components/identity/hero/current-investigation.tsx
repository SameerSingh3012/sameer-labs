"use client";

/**
 * components/identity/hero/current-investigation.tsx
 *
 * CurrentInvestigation — active investigation detail and focus area.
 *
 * Displays:
 *   - Investigation description
 *   - Focus domain
 *   - Last updated date
 *
 * Client Component — Framer Motion entrance.
 * Content sourced from config/identity.ts.
 */

import { motion, useReducedMotion } from "framer-motion";
import { currentResearch } from "@/config/identity";
import { formatDate } from "@/lib/utils";
import { motionTokens } from "@/design/motion";

const { duration, easing } = motionTokens;

// ─── Variant factory ──────────────────────────────────────────────────────────

const enterVariant = (delay: number) => ({
  hidden: { opacity: 0, y: 8 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: duration.seconds.slow,
      delay,
      ease: easing.framer.out,
    },
  },
});

// ─── Component ────────────────────────────────────────────────────────────────

/**
 * Renders the current investigation description, focus area, and update date.
 *
 * Delayed entrance relative to CurrentQuestion to create a staggered
 * right-column reveal.
 */
export function CurrentInvestigation() {
  const prefersReduced = useReducedMotion();

  // Delayed more than CurrentQuestion — second card in the right column
  const baseDelay = duration.seconds.slow * 1.5;

  return (
    <motion.div
      initial={prefersReduced ? "visible" : "hidden"}
      animate="visible"
      className={[
        "flex flex-col gap-4",
        "rounded-[var(--radius-lg)]",
        "border border-[var(--color-border)]",
        "bg-[var(--color-card)]",
        "p-6",
      ].join(" ")}
      aria-label="Current investigation"
    >
      {/* Section label */}
      <motion.p
        variants={enterVariant(baseDelay)}
        className="font-mono text-[10px] uppercase tracking-[0.25em] text-[var(--color-muted-foreground)]"
        aria-hidden="true"
      >
        Investigation
      </motion.p>

      {/* Description */}
      <motion.p
        variants={enterVariant(baseDelay + duration.seconds.moderate * 0.5)}
        className="text-sm leading-relaxed text-[var(--color-muted-foreground)]"
      >
        {currentResearch.investigation}
      </motion.p>

      {/* Focus + date row */}
      <motion.div
        variants={enterVariant(baseDelay + duration.seconds.moderate)}
        className="flex items-center justify-between gap-4 border-t border-[var(--color-border)] pt-3"
      >
        {/* Focus area chip */}
        <span
          className={[
            "inline-flex items-center",
            "rounded-[var(--radius-sm)]",
            "border border-[var(--color-border)]",
            "bg-[var(--color-muted)]",
            "px-2 py-0.5",
            "font-mono text-[10px] uppercase tracking-[0.15em]",
            "text-[var(--color-muted-foreground)]",
          ].join(" ")}
        >
          {currentResearch.focus}
        </span>

        {/* Updated at */}
        <time
          dateTime={currentResearch.updatedAt}
          className="font-mono text-[10px] text-[var(--color-border)]"
          aria-label={`Last updated: ${formatDate(currentResearch.updatedAt)}`}
        >
          {formatDate(currentResearch.updatedAt, {
            year: "numeric",
            month: "short",
          })}
        </time>
      </motion.div>
    </motion.div>
  );
}
