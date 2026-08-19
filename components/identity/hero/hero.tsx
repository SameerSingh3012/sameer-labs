"use client";

/**
 * components/identity/hero/hero.tsx
 *
 * Hero — the Identity Experience hero section.
 *
 * Layout:
 *   Left column  — HeroHeadline, HeroMission, HeroActions
 *   Right column — CurrentQuestion, CurrentInvestigation
 *   Full-width   — HeroBackground (absolute, pointer-events-none)
 *   Bottom       — ScrollIndicator
 *
 * Motion strategy:
 *   - Left column content staggers in sequentially
 *   - Right column cards entrance is independently delayed
 *   - Background is lazy-loaded (dynamic import) to avoid blocking SSR
 *   - All motion values from design/motion.ts tokens
 *
 * Server Components (HeroHeadline, HeroMission, HeroActions) are imported
 * directly. Client components with motion are already marked "use client".
 *
 * Accessibility:
 *   - Wraps in <section> with aria-labelledby pointing to the h1
 *   - Background is aria-hidden
 *   - All interactive elements have visible focus rings
 */

import * as React from "react";
import dynamic from "next/dynamic";
import { motion, useReducedMotion } from "framer-motion";
import { Container } from "@/components/core/container";
import { HeroHeadline } from "./hero-headline";
import { HeroMission } from "./hero-mission";
import { HeroActions } from "./hero-actions";
import { CurrentQuestion } from "./current-question";
import { CurrentInvestigation } from "./current-investigation";
import { ScrollIndicator } from "./scroll-indicator";
import { motionTokens } from "@/design/motion";

const { duration, easing, stagger } = motionTokens;

// ─── Lazy background ──────────────────────────────────────────────────────────

/**
 * HeroBackground is lazy-loaded so the ambient SVG animation does not
 * block the initial server render or the main content hydration.
 */
const HeroBackground = dynamic(
  () =>
    import("./hero-background").then((m) => ({ default: m.HeroBackground })),
  { ssr: false },
);

// ─── Stagger variants ─────────────────────────────────────────────────────────

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: stagger.slow,
      delayChildren: duration.seconds.moderate,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: duration.seconds.slow,
      ease: easing.framer.out,
    },
  },
};

// ─── Component ────────────────────────────────────────────────────────────────

/**
 * Identity hero section.
 *
 * The section is a landmark region labelled by the h1 ("Sameer Labs").
 * `id="hero-heading"` links the `aria-labelledby` attribute.
 */
export function Hero() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      aria-labelledby="hero-heading"
      className={[
        "relative overflow-hidden",
        "min-h-[calc(100dvh-var(--layout-navbar-height))]",
        "flex flex-col justify-between",
        "py-16 md:py-24",
      ].join(" ")}
    >
      {/* Ambient decorative network — lazy, aria-hidden */}
      <HeroBackground />

      {/* Main content */}
      <Container className="relative z-10">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-2 lg:gap-12 lg:items-start">
          {/* ── Left column ────────────────────────────────────────────── */}
          <motion.div
            variants={prefersReduced ? undefined : containerVariants}
            initial={prefersReduced ? "visible" : "hidden"}
            animate="visible"
            className="flex flex-col gap-10"
          >
            <motion.div
              variants={prefersReduced ? undefined : itemVariants}
              id="hero-heading"
            >
              <HeroHeadline />
            </motion.div>

            <motion.div variants={prefersReduced ? undefined : itemVariants}>
              <HeroMission />
            </motion.div>

            <motion.div variants={prefersReduced ? undefined : itemVariants}>
              <HeroActions />
            </motion.div>
          </motion.div>

          {/* ── Right column ───────────────────────────────────────────── */}
          <div className="flex flex-col gap-4">
            <CurrentQuestion />
            <CurrentInvestigation />
          </div>
        </div>
      </Container>

      {/* Scroll indicator */}
      <Container className="relative z-10">
        <div className="pt-10 flex justify-center">
          <ScrollIndicator />
        </div>
      </Container>
    </section>
  );
}
