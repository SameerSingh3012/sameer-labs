/**
 * lib/motion/fade.ts
 *
 * Fade animation variants for Framer Motion.
 *
 * Motion Invariant:
 *   Every animation here communicates a state change — opacity conveys
 *   element presence/absence. No decorative motion.
 *
 * All duration and easing values are sourced exclusively from
 * design/motion.ts — no literal floats in this file.
 *
 * Animation-Safety Rules (SL-046):
 *   - Only opacity and transform are animated (no layout-affecting properties).
 *   - No continuous animation loops.
 *   - Reduced-motion is handled by the globals.css `prefers-reduced-motion`
 *     cascade and by Framer Motion's `reduceMotion` config.
 */

import type { Variants } from "framer-motion";
import { motionTokens } from "@/design/motion";

const { duration, easing } = motionTokens;

// Shared base transition used throughout all fade variants.
// Uses transform/opacity only — never width, height, or layout-affecting props.
const baseFadeTransition = {
  duration: duration.seconds.slow, // 0.4s
  ease: easing.framer.out, // "easeOut"
} as const;

/**
 * Simple opacity fade in.
 * Use for: modal overlays, tooltip appearances, status banners.
 */
export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: baseFadeTransition },
};

/**
 * Fade in with upward enter travel.
 * Communicates: element entering from below (ascending / revealing).
 * Offset: offset.base (16px) — from design/motion.ts.
 * Use for: page section entrances, card reveals, summary panels.
 */
export const fadeInUp: Variants = {
  hidden: { opacity: 0, y: motionTokens.offset.base },
  visible: { opacity: 1, y: 0, transition: baseFadeTransition },
};

/**
 * Fade in with downward enter travel.
 * Communicates: element entering from above (descending / dropping in).
 * Use for: dropdown anchored items, notification banners.
 */
export const fadeInDown: Variants = {
  hidden: { opacity: 0, y: -motionTokens.offset.base },
  visible: { opacity: 1, y: 0, transition: baseFadeTransition },
};

/**
 * Fade in with leftward enter travel.
 * Communicates: element entering from the leading edge.
 * Use for: sidebar panels, step progressions moving right.
 */
export const fadeInLeft: Variants = {
  hidden: { opacity: 0, x: -motionTokens.offset.base },
  visible: { opacity: 1, x: 0, transition: baseFadeTransition },
};

/**
 * Fade in with rightward enter travel.
 * Communicates: element entering from the trailing edge.
 * Use for: right-anchored detail drawers before they slide fully in.
 */
export const fadeInRight: Variants = {
  hidden: { opacity: 0, x: motionTokens.offset.base },
  visible: { opacity: 1, x: 0, transition: baseFadeTransition },
};
