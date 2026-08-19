"use client";

/**
 * components/identity/hero/hero-background.tsx
 *
 * HeroBackground — the slow, ambient constellation network behind the hero.
 *
 * Reuses NETWORK_NODES and NETWORK_EDGES from lib/animation/arrival.ts.
 * No new particle systems — same deterministic geometry.
 *
 * Visual treatment:
 *   - Very low opacity (0.06–0.10) so content is fully legible
 *   - Pointer-events disabled (purely decorative)
 *   - Nodes and edges breathe with a very slow, offset opacity cycle
 *   - No positional movement — only opacity oscillation
 *
 * Client Component — Framer Motion used for breathing animation.
 * Lazy-mounted via React.lazy in the parent to avoid blocking SSR.
 * Reduced motion: renders static at low opacity, no animation.
 */

import { motion, useReducedMotion } from "framer-motion";
import {
  NETWORK_NODES,
  NETWORK_EDGES,
  PARTICLES,
  getNode,
} from "@/lib/animation/arrival";
import { motionTokens } from "@/design/motion";

const { duration, easing } = motionTokens;

// ─── Breathing animation ──────────────────────────────────────────────────────

/**
 * Very slow opacity oscillation for ambient presence.
 * Different indices get different phase offsets to avoid synchronised pulsing.
 *
 * @param index - Element index, used to create a phase offset.
 * @param baseOpacity - The resting opacity value.
 */
function breathingAnimate(index: number, baseOpacity: number) {
  // Phase offset spreads elements across the animation cycle
  const phase = (index % 6) / 6;
  const delay = phase * duration.seconds.slow * 8;

  return {
    opacity: [baseOpacity * 0.6, baseOpacity, baseOpacity * 0.7, baseOpacity],
    transition: {
      opacity: {
        repeat: Infinity,
        repeatType: "mirror" as const,
        duration: duration.seconds.slow * 8,
        delay,
        ease: easing.framer.inOut,
      },
    },
  };
}

// ─── Component ────────────────────────────────────────────────────────────────

/**
 * Ambient decorative background network.
 *
 * Absolutely positioned, pointer-events disabled, aria-hidden.
 * All motion is opacity-only (GPU-accelerated, no layout impact).
 */
export function HeroBackground() {
  const prefersReduced = useReducedMotion();

  // Reduced motion: render static, no animation
  const shouldAnimate = !prefersReduced;

  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full"
        aria-hidden="true"
      >
        {/* ── Sparse particle field ──────────────────────────────────────── */}
        {PARTICLES.filter((_, i) => i % 3 === 0).map((p, i) => (
          <motion.circle
            key={p.id}
            cx={p.x}
            cy={p.y}
            r={p.size * 0.25}
            fill="currentColor"
            className="text-[var(--color-muted-foreground)]"
            initial={{ opacity: 0.04 }}
            animate={
              shouldAnimate ? breathingAnimate(i, 0.08) : { opacity: 0.04 }
            }
          />
        ))}

        {/* ── Edges ─────────────────────────────────────────────────────── */}
        {NETWORK_EDGES.map((edge, i) => {
          const from = getNode(edge.from);
          const to = getNode(edge.to);
          return (
            <motion.line
              key={edge.id}
              x1={from.cx}
              y1={from.cy}
              x2={to.cx}
              y2={to.cy}
              stroke="currentColor"
              strokeWidth="0.12"
              className="text-[var(--color-muted-foreground)]"
              initial={{ opacity: 0.06 }}
              animate={
                shouldAnimate
                  ? breathingAnimate(i + 3, 0.08)
                  : { opacity: 0.06 }
              }
            />
          );
        })}

        {/* ── Nodes ─────────────────────────────────────────────────────── */}
        {NETWORK_NODES.map((node, i) => (
          <motion.circle
            key={node.id}
            cx={node.cx}
            cy={node.cy}
            r={node.isCentre ? 0.6 : node.r * 0.15}
            fill="currentColor"
            className={
              node.isCentre
                ? "text-[var(--color-foreground)]"
                : "text-[var(--color-muted-foreground)]"
            }
            initial={{ opacity: node.isCentre ? 0.1 : 0.07 }}
            animate={
              shouldAnimate
                ? breathingAnimate(i, node.isCentre ? 0.12 : 0.08)
                : { opacity: node.isCentre ? 0.1 : 0.07 }
            }
          />
        ))}
      </svg>
    </div>
  );
}
