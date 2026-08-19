/**
 * lib/animation/arrival.ts
 *
 * All animation logic for the Arrival Experience.
 *
 * This is the single source of truth for:
 *   - Phase timing (derived from design/motion.ts tokens)
 *   - Node geometry (deterministic — no Math.random())
 *   - Framer Motion variant objects for every animated element
 *   - Connection line geometry helpers
 *
 * Design philosophy:
 *   Observatory. Constellation. Blueprint precision.
 *   Calm, intentional, scientific.
 *   Every movement has a reason.
 *
 * Token sources:
 *   Durations    → design/motion.ts → duration.seconds
 *   Easing       → design/motion.ts → easing.framer
 *   Spring       → design/motion.ts → spring
 *   Colors       → CSS custom properties (no hardcoded hex)
 */

import type { Variants, Transition } from "framer-motion";
import { motionTokens } from "@/design/motion";

const { duration, easing, spring } = motionTokens;

// ─── Phase timeline ───────────────────────────────────────────────────────────

/**
 * Absolute start times for each animation phase (in seconds).
 *
 * Total sequence: ~2.8 seconds (within the 2.5–3.5s requirement).
 *
 * Phase 1 (0.0s)   — background fades in
 * Phase 2 (0.3s)   — nodes appear + connections grow
 * Phase 3 (1.0s)   — logo constructs itself
 * Phase 4 (1.9s)   — tagline fades in
 * Phase 5 (2.6s)   — network dissolves, hero reveals
 *
 * All derived from duration.seconds tokens with multipliers.
 * No hardcoded float literals exist in component files.
 */
export const PHASES = {
  /** Background fade start */
  backgroundStart: 0,
  /** Nodes + connections start */
  networkStart: duration.seconds.moderate + duration.seconds.base, // 0.5
  /** Logo construction start */
  logoStart: duration.seconds.slow * 2.5, // 1.0
  /** Tagline reveal start */
  taglineStart: duration.seconds.slow * 2.5 + duration.seconds.slow * 2.25, // 1.9
  /** Dissolution + hero reveal start */
  dissolveStart:
    duration.seconds.slow * 2.5 +
    duration.seconds.slow * 2.25 +
    duration.seconds.slow * 1.75, // 2.6
} as const;

/**
 * Total experience duration in milliseconds.
 * Used by useArrival to schedule the completion callback.
 */
export const ARRIVAL_DURATION_MS =
  (PHASES.dissolveStart + duration.seconds.slow + duration.seconds.moderate) *
  1000; // ~3400ms

// ─── Node geometry ────────────────────────────────────────────────────────────

/**
 * A single node in the constellation network.
 * Coordinates are in percentage units (0–100) relative to the SVG viewBox.
 */
export interface NetworkNode {
  id: string;
  /** X position (0–100) */
  cx: number;
  /** Y position (0–100) */
  cy: number;
  /** Node visual radius in pixels */
  r: number;
  /** true = the central logo node */
  isCentre: boolean;
}

/**
 * A connection between two nodes.
 * Identified by the IDs of the two endpoints.
 */
export interface NetworkEdge {
  id: string;
  from: string;
  to: string;
}

/**
 * Deterministic node layout.
 *
 * 7 nodes total:
 *   - 1 centre node (the logo anchor)
 *   - 6 outer nodes arranged on a circle with intentional angular offsets
 *     matching an astronomical instrument's degree markings (0°, 55°, 120°,
 *     185°, 240°, 305°) — not regular 60° increments to feel observed,
 *     not generated.
 *
 * Coordinate system: 0–100 viewBox units.
 * Centre of the circle: (50, 50).
 * Outer ring radius: 28 units.
 */
const CIRCLE_CX = 50;
const CIRCLE_CY = 50;
const RING_RADIUS = 28;

// Angular positions in degrees — intentionally irregular (astronomical)

function degToRad(deg: number): number {
  return (deg * Math.PI) / 180;
}

/**
 * Round a coordinate to 6 decimal places.
 * Prevents server/client floating-point serialisation mismatches —
 * `Math.cos` can produce slightly different string representations in
 * Node.js vs the browser for the same input.
 */
function round(n: number): number {
  return Math.round(n * 1e6) / 1e6;
}

function outerNode(id: string, angleDeg: number, r: number): NetworkNode {
  const rad = degToRad(angleDeg);
  return {
    id,
    cx: round(CIRCLE_CX + RING_RADIUS * Math.cos(rad)),
    cy: round(CIRCLE_CY + RING_RADIUS * Math.sin(rad)),
    r,
    isCentre: false,
  };
}

/**
 * The complete set of constellation nodes.
 * Exported as a frozen array — geometry never changes at runtime.
 */
export const NETWORK_NODES: readonly NetworkNode[] = Object.freeze([
  { id: "centre", cx: CIRCLE_CX, cy: CIRCLE_CY, r: 5, isCentre: true },
  outerNode("n0", 0, 2.5),
  outerNode("n1", 55, 2.0),
  outerNode("n2", 120, 2.5),
  outerNode("n3", 185, 2.0),
  outerNode("n4", 240, 2.5),
  outerNode("n5", 305, 2.0),
]);

/**
 * Edges connecting each outer node to the centre.
 * A secondary ring of cross-edges is also added for depth.
 */
export const NETWORK_EDGES: readonly NetworkEdge[] = Object.freeze([
  // Spoke edges: each outer → centre
  { id: "e-0-c", from: "n0", to: "centre" },
  { id: "e-1-c", from: "n1", to: "centre" },
  { id: "e-2-c", from: "n2", to: "centre" },
  { id: "e-3-c", from: "n3", to: "centre" },
  { id: "e-4-c", from: "n4", to: "centre" },
  { id: "e-5-c", from: "n5", to: "centre" },
  // Arc edges: selected adjacents for constellation feel
  { id: "e-0-1", from: "n0", to: "n1" },
  { id: "e-2-3", from: "n2", to: "n3" },
  { id: "e-4-5", from: "n4", to: "n5" },
]);

// ─── Variant factories ────────────────────────────────────────────────────────

/**
 * Base transition used across most fade-based animations.
 * Ease: easeOut from design tokens.
 */
const fadeTransition = (dur: number, delay: number = 0): Transition => ({
  duration: dur,
  delay,
  ease: easing.framer.out,
});

// ─── Phase 1: Background ──────────────────────────────────────────────────────

/**
 * Variants for the full-screen background overlay.
 */
export const backgroundVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: fadeTransition(
      duration.seconds.moderate,
      PHASES.backgroundStart,
    ),
  },
  dissolved: {
    opacity: 0,
    transition: fadeTransition(duration.seconds.slow, PHASES.dissolveStart),
  },
};

// ─── Phase 2: Network nodes ───────────────────────────────────────────────────

/**
 * Stagger container for the node group.
 * Each child staggers by `stagger.default` (0.08s).
 */
export const networkContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: motionTokens.stagger.default,
      delayChildren: PHASES.networkStart,
    },
  },
  dissolved: {
    transition: {
      staggerChildren: motionTokens.stagger.fast,
      staggerDirection: -1,
      delayChildren: PHASES.dissolveStart,
    },
  },
};

/**
 * Individual node appearance.
 * Nodes scale from 0 → 1 in place (GPU transform, no layout).
 * Scale is the one exception to "no scaling" — this is micro-scale
 * (a 2–5px dot) and communicates "appearing from nothing", not "growing".
 */
export const nodeVariants: Variants = {
  hidden: { opacity: 0, scale: 0 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      ...spring.gentle,
      opacity: { duration: duration.seconds.moderate, ease: easing.framer.out },
    },
  },
  dissolved: {
    opacity: 0,
    scale: 0,
    transition: fadeTransition(duration.seconds.moderate),
  },
};

// ─── Phase 2: Connection lines ────────────────────────────────────────────────

/**
 * Stagger container for the edges group.
 * Delayed to start just after the nodes.
 */
export const edgeContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: motionTokens.stagger.slow,
      delayChildren: PHASES.networkStart + duration.seconds.moderate,
    },
  },
  dissolved: {
    transition: {
      staggerChildren: motionTokens.stagger.fast,
      delayChildren: PHASES.dissolveStart,
    },
  },
};

/**
 * Individual edge (connection line) animation.
 * Uses `scaleX` from 0→1 with `transformOrigin: "left center"`.
 * This makes each line appear to grow from the source node outward.
 */
export const edgeVariants: Variants = {
  hidden: { opacity: 0, scaleX: 0 },
  visible: {
    opacity: 0.25,
    scaleX: 1,
    transition: fadeTransition(duration.seconds.slow),
  },
  dissolved: {
    opacity: 0,
    scaleX: 0,
    transition: fadeTransition(duration.seconds.moderate),
  },
};

// ─── Phase 3: Logo construction ───────────────────────────────────────────────

/**
 * Variants for the logo container (the "SL" wordmark that draws itself).
 * Opacity fades in ahead of the path drawing.
 */
export const logoContainerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: fadeTransition(duration.seconds.fast, PHASES.logoStart),
  },
  dissolved: {
    opacity: 0,
    transition: fadeTransition(duration.seconds.slow, PHASES.dissolveStart),
  },
};

/**
 * Variants for each SVG path in the logo.
 * `pathLength` animates from 0 → 1 — the stroke literally draws itself.
 * This is GPU-accelerated via the SVG paint server and requires no canvas.
 */
export const logoPathVariants: Variants = {
  hidden: { pathLength: 0, opacity: 0 },
  visible: {
    pathLength: 1,
    opacity: 1,
    transition: {
      pathLength: {
        duration: duration.seconds.slow * 2,
        delay: PHASES.logoStart,
        ease: easing.framer.inOut,
      },
      opacity: {
        duration: duration.seconds.fast,
        delay: PHASES.logoStart,
      },
    },
  },
  dissolved: {
    pathLength: 0,
    opacity: 0,
    transition: fadeTransition(duration.seconds.moderate, PHASES.dissolveStart),
  },
};

// ─── Phase 4: Tagline ─────────────────────────────────────────────────────────

/**
 * Stagger container for the three tagline words.
 */
export const taglineContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: duration.seconds.moderate,
      delayChildren: PHASES.taglineStart,
    },
  },
  dissolved: {
    transition: {
      staggerChildren: motionTokens.stagger.fast,
      delayChildren: PHASES.dissolveStart,
    },
  },
};

/**
 * Each tagline word fades in individually.
 */
export const taglineWordVariants: Variants = {
  hidden: { opacity: 0, y: 8 },
  visible: {
    opacity: 1,
    y: 0,
    transition: fadeTransition(duration.seconds.slow),
  },
  dissolved: {
    opacity: 0,
    y: -8,
    transition: fadeTransition(duration.seconds.moderate),
  },
};

// ─── Reduced-motion variants ──────────────────────────────────────────────────

/**
 * Instant-complete variants for users who prefer reduced motion.
 * All phases collapse to opacity-only with zero duration.
 */
export const reducedMotionVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0 } },
  dissolved: { opacity: 0, transition: { duration: 0 } },
};

// ─── Particle field ───────────────────────────────────────────────────────────

/**
 * Deterministic particle positions (Phase 1 background).
 *
 * 18 particles arranged in a sparse, irregular grid across the viewport.
 * Positions are in percentage units. No randomness — each is hand-tuned
 * to feel like a star field viewed through observatory glass.
 *
 * Each particle has a phase offset for its subtle breathing animation
 * (opacity oscillation), also deterministic.
 */
export interface Particle {
  id: string;
  x: number; // 0–100 %
  y: number; // 0–100 %
  size: number; // px
  /** Phase offset for the breathing animation (0–1) */
  phaseOffset: number;
}

export const PARTICLES: readonly Particle[] = Object.freeze([
  { id: "p0", x: 8, y: 12, size: 1.5, phaseOffset: 0.0 },
  { id: "p1", x: 22, y: 7, size: 1.0, phaseOffset: 0.15 },
  { id: "p2", x: 38, y: 18, size: 1.5, phaseOffset: 0.3 },
  { id: "p3", x: 65, y: 9, size: 1.0, phaseOffset: 0.45 },
  { id: "p4", x: 81, y: 15, size: 1.5, phaseOffset: 0.6 },
  { id: "p5", x: 91, y: 5, size: 1.0, phaseOffset: 0.75 },
  { id: "p6", x: 14, y: 35, size: 1.0, phaseOffset: 0.1 },
  { id: "p7", x: 72, y: 32, size: 1.5, phaseOffset: 0.25 },
  { id: "p8", x: 95, y: 42, size: 1.0, phaseOffset: 0.4 },
  { id: "p9", x: 5, y: 58, size: 1.5, phaseOffset: 0.55 },
  { id: "p10", x: 88, y: 63, size: 1.0, phaseOffset: 0.7 },
  { id: "p11", x: 18, y: 72, size: 1.5, phaseOffset: 0.85 },
  { id: "p12", x: 44, y: 80, size: 1.0, phaseOffset: 0.05 },
  { id: "p13", x: 60, y: 75, size: 1.5, phaseOffset: 0.2 },
  { id: "p14", x: 78, y: 85, size: 1.0, phaseOffset: 0.35 },
  { id: "p15", x: 32, y: 90, size: 1.5, phaseOffset: 0.5 },
  { id: "p16", x: 92, y: 88, size: 1.0, phaseOffset: 0.65 },
  { id: "p17", x: 6, y: 94, size: 1.5, phaseOffset: 0.8 },
]);

/**
 * Variants for each particle.
 * Appears during Phase 1 and breathes very gently.
 * Dissolves with the rest of the network in Phase 5.
 */
export const particleVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 0.3,
    transition: fadeTransition(
      duration.seconds.slow,
      PHASES.backgroundStart + 0.1,
    ),
  },
  dissolved: {
    opacity: 0,
    transition: fadeTransition(duration.seconds.moderate, PHASES.dissolveStart),
  },
};

/**
 * The breathing (opacity oscillation) animation for particles.
 * Applied as a separate `animate` prop distinct from the phase variants.
 * GPU-accelerated (opacity only).
 */
export const particleBreathTransition = {
  opacity: {
    repeat: Infinity,
    repeatType: "mirror" as const,
    duration: duration.seconds.slow * 4,
    ease: easing.framer.inOut,
  },
};

// ─── Geometry helpers ─────────────────────────────────────────────────────────

/**
 * Looks up a node by ID from the NETWORK_NODES array.
 * Throws if not found — all IDs are statically known.
 */
export function getNode(id: string): NetworkNode {
  const node = NETWORK_NODES.find((n) => n.id === id);
  if (!node) throw new Error(`Unknown node id: ${id}`);
  return node;
}

/**
 * Computes the CSS properties needed to render a connection line between two
 * nodes as an absolutely-positioned `<div>` with `height: 1px` and `scaleX`.
 *
 * Returns values as CSS-ready strings. The caller is responsible for applying
 * these to a div with `position: absolute`, `height: "1px"`, and
 * `transformOrigin: "left center"`.
 *
 * Inputs are in viewBox percentage units (0–100).
 * The container must be sized 100% × 100% for the percentages to be valid.
 *
 * @param from - Source node
 * @param to   - Target node
 * @returns CSS properties for left, top, width, and transform (rotate)
 */
export function edgeGeometry(
  from: NetworkNode,
  to: NetworkNode,
): {
  left: string;
  top: string;
  width: string;
  rotate: string;
} {
  const dx = to.cx - from.cx;
  const dy = to.cy - from.cy;
  const length = Math.sqrt(dx * dx + dy * dy);
  const angleDeg = Math.atan2(dy, dx) * (180 / Math.PI);

  return {
    left: `${from.cx}%`,
    top: `${from.cy}%`,
    width: `${length}%`,
    rotate: `${angleDeg}deg`,
  };
}
