/**
 * design/motion.ts
 *
 * Motion and animation design tokens for Sameer Labs.
 *
 * Covers:
 *   - `duration`   — timing values in seconds (for Framer Motion) and ms (for CSS)
 *   - `easing`     — cubic-bezier easing functions
 *   - `spring`     — spring physics presets for Framer Motion
 *   - `transition` — composed CSS transition shorthand tokens
 *   - `stagger`    — stagger delay values for orchestrated list entrances
 *   - `offset`     — translate offsets used by enter/exit animations
 *
 * The values here are the canonical source of truth for all animation
 * parameters. The `lib/motion/` variants should reference these tokens
 * rather than declaring independent numeric literals.
 *
 * Framework-agnostic: `duration`, `easing`, and `offset` are plain values
 * usable in CSS. `spring` presets use Framer Motion's API shape but the
 * values themselves are framework-independent physics parameters.
 */

// ─── Duration ─────────────────────────────────────────────────────────────────

/**
 * Animation duration tokens.
 *
 * `seconds` — used by Framer Motion's `transition.duration` prop
 * `ms`      — used in CSS `transition` and `animation` declarations
 *
 * Reduced-motion: `globals.css` overrides all durations to `0.01ms`
 * via `@media (prefers-reduced-motion: reduce)`.
 */
export const duration = {
  seconds: {
    instant: 0,
    fast: 0.15,
    base: 0.2,
    moderate: 0.3,
    slow: 0.4,
    xslow: 0.6,
  },
  ms: {
    instant: "0ms",
    fast: "150ms",
    base: "200ms",
    moderate: "300ms",
    slow: "400ms",
    xslow: "600ms",
  },
} as const;

export type Duration = typeof duration;

// ─── Easing ───────────────────────────────────────────────────────────────────

/**
 * Easing function tokens.
 *
 * `css` values are valid CSS `transition-timing-function` strings.
 * `framer` values are the string aliases accepted by Framer Motion's
 * `transition.ease` prop (Framer resolves these to cubic-bezier internally).
 *
 * Pairs are matched: `easing.css.out` ≡ `easing.framer.out`.
 */
export const easing = {
  css: {
    linear: "linear",
    in: "cubic-bezier(0.4, 0, 1, 1)",
    out: "cubic-bezier(0, 0, 0.2, 1)",
    inOut: "cubic-bezier(0.4, 0, 0.2, 1)",
    standard: "cubic-bezier(0.2, 0, 0, 1)",
    emphasise: "cubic-bezier(0.3, 0, 0, 1.3)",
  },
  framer: {
    linear: "linear" as const,
    in: "easeIn" as const,
    out: "easeOut" as const,
    inOut: "easeInOut" as const,
  },
} as const;

export type Easing = typeof easing;

// ─── Spring presets ───────────────────────────────────────────────────────────

/**
 * Framer Motion spring physics presets.
 *
 * Use `type: "spring"` in a Framer Motion `transition` object together
 * with the `stiffness` and `damping` values from these presets.
 *
 * `gentle`   — soft entrance, long settle (modals, expanding panels)
 * `default`  — balanced spring (most UI interactions)
 * `snappy`   — fast onset, tight settle (nav items, toggle switches)
 * `bouncy`   — visible overshoot (playful micro-interactions — use sparingly)
 */
export const spring = {
  gentle: {
    type: "spring" as const,
    stiffness: 200,
    damping: 30,
    mass: 1,
  },
  default: {
    type: "spring" as const,
    stiffness: 300,
    damping: 30,
    mass: 1,
  },
  snappy: {
    type: "spring" as const,
    stiffness: 400,
    damping: 35,
    mass: 0.8,
  },
  bouncy: {
    type: "spring" as const,
    stiffness: 350,
    damping: 20,
    mass: 1,
  },
} as const;

export type Spring = typeof spring;

// ─── CSS transition shorthands ────────────────────────────────────────────────

/**
 * CSS `transition` shorthand tokens.
 *
 * Mirror the CSS custom properties in `globals.css`:
 *   `base` → `--transition-base` (150ms ease)
 *   `slow` → `--transition-slow` (300ms ease)
 *
 * Used for simple CSS hover/focus transitions where Framer Motion is
 * not involved (buttons, links, border-color changes).
 */
export const transition = {
  base: `${duration.ms.fast} ${easing.css.inOut}`,
  slow: `${duration.ms.moderate} ${easing.css.inOut}`,
} as const;

export type Transition = typeof transition;

// ─── Stagger delays ───────────────────────────────────────────────────────────

/**
 * Stagger delay tokens for orchestrated list animations.
 *
 * Used by `lib/motion/stagger.ts` to control the gap between
 * child entrance animations in a staggered list.
 *
 * Values are in seconds, matching Framer Motion's `staggerChildren` unit.
 */
export const stagger = {
  fast: 0.04,
  default: 0.08,
  slow: 0.12,
  /** Initial delay before the first child begins animating. */
  delay: 0.1,
} as const;

export type Stagger = typeof stagger;

// ─── Translate offsets ────────────────────────────────────────────────────────

/**
 * Translate offset values used in enter/exit animation keyframes.
 *
 * These represent the `y` or `x` displacement a hidden element starts
 * at before animating into its final position (0).
 *
 * `sm`   — subtle micro-interactions (stagger children)
 * `base` — standard card / section entrances
 * `lg`   — slide-in panels and drawers (percentage-based)
 *
 * Percentage values (`"100%"`) are used for full-dimension slide variants.
 */
export const offset = {
  sm: 12,
  base: 16,
  lg: "100%",
} as const;

export type Offset = typeof offset;

// ─── Composed token object ────────────────────────────────────────────────────

/**
 * Top-level motion token object.
 *
 * @example
 * ```ts
 * import { motion } from "@/design/motion";
 * const dur   = motion.duration.seconds.slow;  // 0.4
 * const ease  = motion.easing.framer.out;      // "easeOut"
 * const spr   = motion.spring.default;         // { type: "spring", stiffness: 300, ... }
 * const trans = motion.transition.base;        // "150ms cubic-bezier(0.4, 0, 0.2, 1)"
 * ```
 */
export const motionTokens = {
  duration,
  easing,
  spring,
  transition,
  stagger,
  offset,
} as const;

export type MotionTokens = typeof motionTokens;
