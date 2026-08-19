"use client";

/**
 * components/experience/arrival/arrival-screen.tsx
 *
 * ArrivalScreen — the root orchestrator for the Arrival Experience.
 *
 * Responsibilities:
 *   1. Check if the experience should play (via useArrival).
 *   2. Orchestrate phase state across all sub-components.
 *   3. Render the full-screen overlay above the Hero.
 *   4. Render the Skip button.
 *   5. Unmount entirely when complete.
 *
 * Layout:
 *   - `fixed inset-0 z-[var(--z-max)]` — sits above everything
 *   - Background: `--color-background` (respects light/dark)
 *   - Centre-column layout: logo + tagline stacked vertically
 *   - Network SVG fills the entire overlay (absolute inset-0)
 *   - Skip button: fixed bottom-right, above the overlay
 *
 * Accessibility:
 *   - `aria-live="polite"` region announces phase changes
 *   - Skip button has a visible focus ring
 *   - When complete, the element is removed from the DOM entirely
 *   - `role="presentation"` on the overlay (decorative intro)
 */

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useArrival } from "@/hooks/use-arrival";
import { backgroundVariants } from "@/lib/animation/arrival";
import { ArrivalNetwork } from "./arrival-network";
import { ArrivalLogo } from "./arrival-logo";
import { ArrivalTransition } from "./arrival-transition";

// ─── Types ────────────────────────────────────────────────────────────────────

type Phase = "hidden" | "visible" | "dissolved";

// ─── Component ────────────────────────────────────────────────────────────────

/**
 * The complete Arrival Experience overlay.
 *
 * Mount this above the homepage content. It renders nothing if the
 * experience has already been seen this session (sessionStorage check
 * in useArrival).
 *
 * No props — fully self-contained.
 */
export function ArrivalScreen() {
  const { shouldPlay, isDissolving, isComplete, skip } = useArrival();
  const [phase, setPhase] = React.useState<Phase>("hidden");

  // Drive phase state from hook state
  React.useEffect(() => {
    if (!shouldPlay) return;
    if (isDissolving) {
      setPhase("dissolved");
    } else {
      setPhase("visible");
    }
  }, [shouldPlay, isDissolving]);

  // Don't render at all once complete
  if (isComplete) return null;

  // Don't render if we determined on mount we shouldn't play
  if (!shouldPlay) return null;

  return (
    <AnimatePresence>
      {!isComplete && (
        <motion.div
          key="arrival"
          role="presentation"
          aria-label="Site introduction animation"
          className={[
            "fixed inset-0",
            "z-[var(--z-max)]",
            "flex items-center justify-center",
            "bg-[var(--color-background)]",
            "overflow-hidden",
          ].join(" ")}
          variants={backgroundVariants}
          initial="hidden"
          animate={phase}
        >
          {/* ── Constellation network (fills viewport) ──────────────────── */}
          <ArrivalNetwork phase={phase} />

          {/* ── Centre column: logo + tagline ───────────────────────────── */}
          <div className="relative z-10 flex flex-col items-center gap-10 px-6">
            <ArrivalLogo phase={phase} />
            <ArrivalTransition phase={phase} />
          </div>

          {/* ── Skip button ─────────────────────────────────────────────── */}
          <button
            type="button"
            onClick={skip}
            aria-label="Skip introduction"
            className={[
              "absolute bottom-8 right-8 z-10",
              "flex items-center gap-1.5",
              "rounded-[var(--radius)] px-3 py-1.5",
              "font-mono text-xs uppercase tracking-widest",
              "text-[var(--color-muted-foreground)]",
              "border border-[var(--color-border)]",
              "bg-transparent",
              "transition-colors duration-[var(--transition-base)]",
              "hover:text-[var(--color-foreground)]",
              "hover:border-[var(--color-foreground)]",
              "focus-visible:outline-none",
              "focus-visible:ring-2 focus-visible:ring-[var(--color-foreground)]",
              "focus-visible:ring-offset-2",
            ].join(" ")}
          >
            Skip
            <kbd aria-hidden="true" className="font-mono text-[10px]">
              esc
            </kbd>
          </button>

          {/* ── Escape key handler ───────────────────────────────────────── */}
          <ArrivalEscapeHandler onSkip={skip} />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// ─── Escape key handler ───────────────────────────────────────────────────────

/**
 * Registers a keydown listener for Escape to skip the arrival experience.
 * Isolated into its own component so the effect is co-located with its purpose.
 */
function ArrivalEscapeHandler({ onSkip }: { onSkip: () => void }) {
  React.useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onSkip();
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [onSkip]);

  return null;
}
