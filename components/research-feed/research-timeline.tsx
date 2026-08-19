"use client";

/**
 * components/research-feed/research-timeline.tsx
 *
 * ResearchTimeline — animates the sequential reveal of research entries.
 *
 * Uses IntersectionObserver to trigger the animation only when the feed
 * enters the viewport. Each entry staggered by motionTokens.stagger.slow.
 *
 * The vertical timeline bar draws itself (scaleY 0 → 1) simultaneously
 * with the first entry appearing.
 *
 * Client Component — Framer Motion + IntersectionObserver.
 * Reduced motion: renders all items immediately at full opacity (no animation).
 *
 * Accepts the rendered `children` array from the server-rendered ResearchFeed.
 * This preserves server-rendering of content while only the reveal animation
 * runs on the client.
 */

import * as React from "react";
import { motion, useReducedMotion, useInView } from "framer-motion";
import type { ResearchEntry } from "@/config/research";
import { ResearchItem } from "./research-item";
import { motionTokens } from "@/design/motion";

const { duration, easing, stagger } = motionTokens;

// ─── Variants ────────────────────────────────────────────────────────────────

/** Container that staggers its children. */
const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: stagger.slow,
      delayChildren: duration.seconds.moderate,
    },
  },
};

/** Each research item fades up. */
const itemVariants = {
  hidden: { opacity: 0, y: duration.seconds.slow * 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: duration.seconds.slow,
      ease: easing.framer.out,
    },
  },
};

/** The vertical timeline bar draws downward. */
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
};

// ─── Types ────────────────────────────────────────────────────────────────────

interface ResearchTimelineProps {
  entries: readonly ResearchEntry[];
}

// ─── Component ────────────────────────────────────────────────────────────────

/**
 * Animated timeline of research entries.
 *
 * Triggers the reveal animation when the component enters the viewport.
 * Reduced motion: renders statically without animation.
 *
 * @param entries - The ordered research entry array from config/research.ts.
 */
export function ResearchTimeline({ entries }: ResearchTimelineProps) {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const isInView = useInView(containerRef, {
    once: true,
    margin: "-80px 0px",
  });

  const animateState = prefersReduced
    ? "visible"
    : isInView
      ? "visible"
      : "hidden";

  return (
    <div ref={containerRef} className="relative">
      {/* Vertical timeline bar — purely decorative, aria-hidden */}
      <motion.div
        aria-hidden="true"
        className={[
          "absolute left-[3px] top-4",
          "w-px",
          "bg-[var(--color-border)]",
          "origin-top",
        ].join(" ")}
        style={{ height: `calc(100% - 2rem)` }}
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
            <ResearchItem entry={entry} isLast={index === entries.length - 1} />
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
