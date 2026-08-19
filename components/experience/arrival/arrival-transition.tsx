"use client";

/**
 * components/experience/arrival/arrival-transition.tsx
 *
 * ArrivalTransition — the tagline reveal (Phase 4).
 *
 * Renders the three tagline words in sequence:
 *   "Observe."  →  "Understand."  →  "Engineer."
 *
 * Each word fades in individually with a stagger delay.
 * The final dissolve fades them out simultaneously.
 *
 * Visual language: observatory inscription / instrument panel readout.
 * Monospace, uppercase, generous tracking — precise and measured.
 */

import * as React from "react";
import { motion } from "framer-motion";
import {
  taglineContainerVariants,
  taglineWordVariants,
} from "@/lib/animation/arrival";

// ─── Types ────────────────────────────────────────────────────────────────────

type Phase = "hidden" | "visible" | "dissolved";

interface ArrivalTransitionProps {
  phase: Phase;
}

// ─── Constants ────────────────────────────────────────────────────────────────

const TAGLINE_WORDS = ["Observe.", "Understand.", "Engineer."] as const;

// ─── Component ────────────────────────────────────────────────────────────────

/**
 * Renders the "Observe. Understand. Engineer." tagline with staggered entrance.
 *
 * @param phase - Controlled by ArrivalScreen.
 */
export function ArrivalTransition({ phase }: ArrivalTransitionProps) {
  return (
    <motion.div
      variants={taglineContainerVariants}
      initial="hidden"
      animate={phase}
      className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1"
      aria-label="Observe. Understand. Engineer."
      role="text"
    >
      {TAGLINE_WORDS.map((word) => (
        <motion.span
          key={word}
          variants={taglineWordVariants}
          className={[
            "font-mono text-sm uppercase tracking-[0.25em]",
            "text-[var(--color-muted-foreground)]",
          ].join(" ")}
          aria-hidden="true"
        >
          {word}
        </motion.span>
      ))}
    </motion.div>
  );
}
