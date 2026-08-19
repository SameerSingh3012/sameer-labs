/**
 * lib/motion/stagger.ts
 *
 * Stagger orchestration variants for Framer Motion.
 *
 * Motion Invariant:
 *   Stagger communicates list hierarchy — children enter sequentially
 *   to signal that they are discrete, addressable items within a group.
 *   The sequence reveals structure, not decoration.
 *
 * All timing values are sourced exclusively from design/motion.ts.
 *
 * Animation-Safety Rules (SL-046):
 *   - Only opacity and transform (y) are animated — no layout properties.
 *   - Stagger gaps are bounded: ≤ 120ms to avoid blocking interaction.
 *   - No continuous loops — each child enters once.
 *
 * @example
 * ```tsx
 * <motion.ul variants={staggerContainer} initial="hidden" animate="visible">
 *   {items.map(item => (
 *     <motion.li key={item.id} variants={staggerChild}>{item.label}</motion.li>
 *   ))}
 * </motion.ul>
 * ```
 */

import type { Variants } from "framer-motion";
import { motionTokens } from "@/design/motion";

const { duration, easing, stagger, offset } = motionTokens;

// ─── Containers (orchestration only — no visual properties) ──────────────────

/** Default stagger: 80ms gap, 100ms initial delay. Use for medium-density lists. */
export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: stagger.default, // 0.08s
      delayChildren: stagger.delay, // 0.1s
    },
  },
};

/** Fast stagger: 40ms gap, no initial delay. Use for dense telemetry feeds. */
export const staggerContainerFast: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: stagger.fast, // 0.04s
    },
  },
};

// ─── Children (visual animation applied to each child) ───────────────────────

/**
 * Standard stagger child: fade up from offset.sm (12px).
 * Communicates: discrete item entering the visible hierarchy.
 * Use for: card grids, feed rows, principle lists.
 */
export const staggerChild: Variants = {
  hidden: { opacity: 0, y: offset.sm }, // y: 12
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: duration.seconds.slow - 0.05, // 0.35s
      ease: easing.framer.out,
    },
  },
};

/**
 * Fade-only stagger child: no translate offset.
 * Use for: dense lists where translate shift would cause visual crowding.
 */
export const staggerChildFade: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      duration: duration.seconds.moderate, // 0.3s
      ease: easing.framer.out,
    },
  },
};
