"use client";

/**
 * components/lab-pulse/lab-timeline.tsx
 *
 * LabTimeline — animates the sequential reveal of lab experiment entries.
 *
 * Triggers the staggered entrance animation once when the component enters
 * the viewport via IntersectionObserver. Each entry fades up in sequence.
 *
 * A vertical timeline bar draws downward (scaleY: 0 → 1) simultaneously
 * with the first entry appearing.
 *
 * Client Component — requires Framer Motion + IntersectionObserver.
 * Reduced motion: renders all items immediately at full opacity (no animation).
 *
 * All animation parameters reference motionTokens from design/motion.ts.
 * No independent numeric literals — tokens are the single source of truth.
 */

import * as React from "react";
import { motion, useReducedMotion, useInView } from "framer-motion";
import type { LabEntry } from "@/config/lab";
import { LabItem } from "./lab-item";
import { motionTokens } from "@/design/motion";

const { duration, easing, stagger, offset } = motionTokens;

// ─── Variants ────────────────────────────────────────────────────────────────

/**
 * Stagger container — orchestrates the sequential entrance of child items.
 * No visible style of its own; delegates animation to children.
 */
const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: stagger.slow,
      delayChildren: duration.seconds.moderate,
    },
  },
} as const;

/**
 * Per-item variant — fades up from a small vertical offset.
 * Offset uses motionTokens.offset.sm (12px) — not an independent literal.
 */
const itemVariants = {
  hidden: { opacity: 0, y: offset.sm },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: duration.seconds.slow,
      ease: easing.framer.out,
    },
  },
} as const;

/**
 * Vertical timeline bar — draws downward as entries appear.
 * scaleY from 0 → 1, origin at top (originY: 0).
 */
const timelineBarVariants = {
  hidden: { scaleY: 0, originY: 0 },
  visible: {
    scaleY: 1,
    transition: {
      duration: duration.seconds.slow * 4,
      ease: easing.framer.inOut,
      delay: duration.seconds.moderate,
    },
  },
} as const;

// ─── Types ────────────────────────────────────────────────────────────────────

interface LabTimelineProps {
  entries: readonly LabEntry[];
}

// ─── Component ────────────────────────────────────────────────────────────────

/**
 * Animated timeline of lab experiment entries.
 *
 * Triggers the reveal animation when the component enters the viewport.
 * Reduced motion: renders statically without animation — `initial="visible"`.
 *
 * @param entries - The ordered lab entry array from config/lab.ts.
 */
export function LabTimeline({ entries }: LabTimelineProps) {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const isInView = useInView(containerRef, {
    once: true,
    margin: "-80px 0px",
  });

  // When reduced motion is preferred, jump immediately to the visible state.
  // When in view (and motion is OK), animate to visible.
  const animateState = prefersReduced
    ? "visible"
    : isInView
      ? "visible"
      : "hidden";

  return (
    <div ref={containerRef} className="relative">
      {/* Vertical timeline bar — purely decorative */}
      <motion.div
        aria-hidden="true"
        className={[
          "absolute left-[3px] top-4",
          "w-px",
          "bg-[var(--color-border)]",
          "origin-top",
        ].join(" ")}
        style={{ height: "calc(100% - 2rem)" }}
        variants={prefersReduced ? undefined : timelineBarVariants}
        initial={prefersReduced ? "visible" : "hidden"}
        animate={animateState}
      />

      {/* Stagger container for items */}
      <motion.div
        className="flex flex-col"
        variants={prefersReduced ? undefined : containerVariants}
        initial={prefersReduced ? "visible" : "hidden"}
        animate={animateState}
      >
        {entries.map((entry, index) => (
          <motion.div
            key={entry.id}
            variants={prefersReduced ? undefined : itemVariants}
          >
            <LabItem entry={entry} isLast={index === entries.length - 1} />
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
