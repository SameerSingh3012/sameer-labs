/**
 * lib/motion/slide.ts
 *
 * Slide animation variants for Framer Motion.
 *
 * Motion Invariant:
 *   Slide communicates structural navigation — a panel or drawer entering
 *   from a spatial direction, conveying causality (triggered by user action).
 *
 * All duration and spring values are sourced exclusively from
 * design/motion.ts — no literal floats in this file.
 *
 * Animation-Safety Rules (SL-046):
 *   - Only transform (translate) and opacity are animated — no width/height.
 *   - spring.default is used for enter (critically damped, no bounce).
 *   - Exits use duration-based ease-in (fast, non-distracting).
 *   - No continuous animation loops.
 */

import type { Variants } from "framer-motion";
import { motionTokens } from "@/design/motion";

const { duration, easing, spring, offset } = motionTokens;

// Standard exit transition: quick, non-distracting disappearance.
const exitTransition = {
  duration: duration.seconds.base, // 0.2s
  ease: easing.framer.in, // "easeIn"
} as const;

/**
 * Full-dimension slide in from the bottom.
 * Communicates: a bottom sheet, mobile drawer, or confirmation panel
 *   entering from below after user action.
 */
export const slideInFromBottom: Variants = {
  hidden: { opacity: 0, y: offset.lg }, // "100%"
  visible: { opacity: 1, y: 0, transition: spring.default },
  exit: { opacity: 0, y: offset.lg, transition: exitTransition },
};

/**
 * Full-dimension slide in from the top.
 * Communicates: a top navigation overlay or notification bar entering.
 */
export const slideInFromTop: Variants = {
  hidden: { opacity: 0, y: "-100%" },
  visible: { opacity: 1, y: 0, transition: spring.default },
  exit: { opacity: 0, y: "-100%", transition: exitTransition },
};

/**
 * Full-dimension slide in from the left (leading edge).
 * Communicates: backward navigation or a leading-anchored side panel.
 */
export const slideInFromLeft: Variants = {
  hidden: { opacity: 0, x: "-100%" },
  visible: { opacity: 1, x: 0, transition: spring.default },
  exit: { opacity: 0, x: "-100%", transition: exitTransition },
};

/**
 * Full-dimension slide in from the right (trailing edge).
 * Communicates: forward navigation or a trailing-anchored detail drawer.
 */
export const slideInFromRight: Variants = {
  hidden: { opacity: 0, x: offset.lg }, // "100%"
  visible: { opacity: 1, x: 0, transition: spring.default },
  exit: { opacity: 0, x: offset.lg, transition: exitTransition },
};
