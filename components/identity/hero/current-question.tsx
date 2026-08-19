"use client";

/**
 * components/identity/hero/current-question.tsx
 *
 * CurrentQuestion — the active research question in the hero right column.
 *
 * Displays the central open question being investigated.
 * Visually styled as a research instrument readout — monospace labels,
 * clean borders, precise typography.
 *
 * Client Component — Framer Motion stagger entrance.
 * Content sourced from config/identity.ts.
 */

import { motion, useReducedMotion } from "framer-motion";
import { currentResearch, statusLabels } from "@/config/identity";
import { motionTokens } from "@/design/motion";

const { duration, easing } = motionTokens;

// ─── Variant factory ──────────────────────────────────────────────────────────

/** Shared entrance variant — used across all motion elements here. */
const enterVariant = (delay: number) => ({
  hidden: { opacity: 0, y: 10 },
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
 * Renders the current research question and status badge.
 *
 * Animation: staggered entrance — label → question → status.
 * Reduced motion: renders statically (no animation).
 */
export function CurrentQuestion() {
  const prefersReduced = useReducedMotion();

  const animate = prefersReduced ? "visible" : undefined;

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
      aria-label="Current research question"
    >
      {/* Section label */}
      <motion.p
        variants={enterVariant(duration.seconds.moderate)}
        className="font-mono text-[10px] uppercase tracking-[0.25em] text-[var(--color-muted-foreground)]"
        aria-hidden="true"
      >
        Current Question
      </motion.p>

      {/* The question itself */}
      <motion.p
        variants={enterVariant(
          duration.seconds.moderate + duration.seconds.slow * 0.5,
        )}
        className={[
          "text-sm leading-relaxed",
          "text-[var(--color-foreground)]",
          "font-medium",
        ].join(" ")}
      >
        &ldquo;{currentResearch.question}&rdquo;
      </motion.p>

      {/* Status indicator */}
      <motion.div
        variants={enterVariant(
          duration.seconds.moderate + duration.seconds.slow,
        )}
        className="flex items-center gap-2"
        aria-label={`Research status: ${statusLabels[currentResearch.status]}`}
      >
        {/* Pulsing dot — CSS animation, GPU-accelerated */}
        <span
          className={["relative flex h-2 w-2"].join(" ")}
          aria-hidden="true"
        >
          <span
            className={[
              "absolute inline-flex h-full w-full",
              "rounded-full bg-[var(--color-foreground)] opacity-75",
              "animate-ping",
            ].join(" ")}
          />
          <span
            className={[
              "relative inline-flex h-2 w-2",
              "rounded-full bg-[var(--color-foreground)]",
            ].join(" ")}
          />
        </span>
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--color-muted-foreground)]">
          {statusLabels[currentResearch.status]}
        </span>
      </motion.div>
      {/* suppress TS unused var warning for animate */}
      {animate && null}
    </motion.div>
  );
}
