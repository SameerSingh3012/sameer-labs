"use client";

/**
 * components/experience/arrival/arrival-network.tsx
 *
 * ArrivalNetwork — renders the constellation of interconnected nodes and
 * their connection lines.
 *
 * Visual language: observatory / astronomical instrument.
 * Nodes are small filled circles. Edges are 1px hairlines.
 * All geometry is deterministic — imported from lib/animation/arrival.ts.
 *
 * Rendering approach:
 *   - SVG viewBox for accurate geometry (no canvas, no filters)
 *   - motion.circle for nodes (GPU: opacity, scale via transform)
 *   - motion.line for edges (GPU: opacity, strokeDasharray pathLength)
 *   - Both are variants-driven so the parent controls phase
 */

import * as React from "react";
import { motion } from "framer-motion";
import {
  NETWORK_NODES,
  NETWORK_EDGES,
  PARTICLES,
  networkContainerVariants,
  nodeVariants,
  edgeContainerVariants,
  edgeVariants,
  particleVariants,
  getNode,
} from "@/lib/animation/arrival";

// ─── Types ────────────────────────────────────────────────────────────────────

type Phase = "hidden" | "visible" | "dissolved";

interface ArrivalNetworkProps {
  phase: Phase;
}

// ─── Component ────────────────────────────────────────────────────────────────

/**
 * Renders the particle background, node constellation, and edge connections.
 *
 * Uses a 100×100 viewBox SVG so all geometry values from arrival.ts
 * (expressed as 0–100 percentage coordinates) map directly to SVG units.
 *
 * @param phase - Controlled by ArrivalScreen: "hidden" | "visible" | "dissolved"
 */
export function ArrivalNetwork({ phase }: ArrivalNetworkProps) {
  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden="true">
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full"
        aria-hidden="true"
      >
        {/* ── Particles (Phase 1 — background star field) ─────────────── */}
        {PARTICLES.map((particle) => (
          <motion.circle
            key={particle.id}
            cx={particle.x}
            cy={particle.y}
            r={particle.size * 0.3}
            fill="currentColor"
            className="text-[var(--color-muted-foreground)]"
            variants={particleVariants}
            initial="hidden"
            animate={phase}
          />
        ))}

        {/* ── Edges (Phase 2 — connections appear after nodes) ─────────── */}
        <motion.g
          variants={edgeContainerVariants}
          initial="hidden"
          animate={phase}
        >
          {NETWORK_EDGES.map((edge) => {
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
                strokeWidth="0.15"
                className="text-[var(--color-muted-foreground)]"
                variants={edgeVariants}
              />
            );
          })}
        </motion.g>

        {/* ── Nodes (Phase 2) ───────────────────────────────────────────── */}
        <motion.g
          variants={networkContainerVariants}
          initial="hidden"
          animate={phase}
        >
          {NETWORK_NODES.map((node) => (
            <motion.circle
              key={node.id}
              cx={node.cx}
              cy={node.cy}
              r={node.isCentre ? 0 : node.r * 0.18}
              fill="currentColor"
              className={
                node.isCentre
                  ? "text-[var(--color-foreground)]"
                  : "text-[var(--color-muted-foreground)]"
              }
              variants={nodeVariants}
            />
          ))}
        </motion.g>
      </svg>
    </div>
  );
}
