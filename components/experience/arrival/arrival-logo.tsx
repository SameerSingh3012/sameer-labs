"use client";

/**
 * components/experience/arrival/arrival-logo.tsx
 *
 * ArrivalLogo — the "SL" monogram that constructs itself via stroke drawing.
 *
 * Visual language: engineering blueprint / technical drawing.
 * The wordmark is NOT scaled or rotated — it literally draws itself.
 * SVG pathLength animation: stroke goes from invisible (pathLength 0)
 * to fully drawn (pathLength 1) over ~0.8s.
 *
 * The paths are authored in a 40×24 viewBox to match the typical
 * monogram proportions. The letters share optical weight with
 * the node dots in ArrivalNetwork.
 *
 * No SVG filters. No canvas. GPU-accelerated via stroke-dasharray/offset.
 */

import * as React from "react";
import { motion } from "framer-motion";
import {
  logoContainerVariants,
  logoPathVariants,
} from "@/lib/animation/arrival";

// ─── Types ────────────────────────────────────────────────────────────────────

type Phase = "hidden" | "visible" | "dissolved";

interface ArrivalLogoProps {
  phase: Phase;
}

// ─── SVG paths ────────────────────────────────────────────────────────────────
// "S" and "L" drawn as continuous strokes in a 40×24 viewBox.
// Stroke-only — no fill — so they render as technical drawing lines.

/**
 * "S" letter path — drawn as a single connected stroke.
 * Starts top-right, curves to centre-left, curves to bottom-right.
 */
const S_PATH = "M17 4 C11 4, 7 7, 7 12 C7 17, 17 17, 17 20 C17 23, 13 24, 7 24";

/**
 * "L" letter path — drawn as two connected strokes.
 */
const L_PATH = "M24 4 L24 24 L38 24";

// ─── Component ────────────────────────────────────────────────────────────────

/**
 * Renders the "SL" monogram as an SVG that draws itself.
 *
 * @param phase - Controlled by ArrivalScreen: "hidden" | "visible" | "dissolved"
 */
export function ArrivalLogo({ phase }: ArrivalLogoProps) {
  return (
    <motion.div
      variants={logoContainerVariants}
      initial="hidden"
      animate={phase}
      className="relative flex flex-col items-center gap-6"
      role="img"
      aria-label="Sameer Labs"
    >
      {/* Monogram */}
      <svg
        viewBox="0 0 44 28"
        className="h-14 w-auto"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <motion.path
          d={S_PATH}
          variants={logoPathVariants}
          className="text-[var(--color-foreground)]"
          stroke="currentColor"
        />
        <motion.path
          d={L_PATH}
          variants={logoPathVariants}
          className="text-[var(--color-foreground)]"
          stroke="currentColor"
          // L starts slightly after S
          style={{ transitionDelay: "0.15s" }}
        />
      </svg>

      {/* Site name — renders as fine-weight monospace label */}
      <motion.p
        variants={logoPathVariants}
        className="font-mono text-xs uppercase tracking-[0.3em] text-[var(--color-muted-foreground)]"
        aria-hidden="true"
      >
        Sameer Labs
      </motion.p>
    </motion.div>
  );
}
