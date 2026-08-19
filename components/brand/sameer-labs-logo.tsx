import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * components/brand/sameer-labs-logo.tsx
 *
 * SameerLabsLogo — Pure SVG Mathematical Brand Mark for Sameer Labs (SL-030).
 *
 * Visual Goal: Timeless. Minimal. Mathematical. Research Laboratory.
 * Static by default — zero automatic looping animations.
 */

interface SameerLabsLogoProps {
  size?: "sm" | "md" | "lg";
  className?: string;
}

const SIZE_MAP = {
  sm: 20,
  md: 28,
  lg: 40,
};

export function SameerLabsLogo({
  size = "md",
  className,
}: SameerLabsLogoProps) {
  const px = SIZE_MAP[size];

  return (
    <svg
      width={px}
      height={px}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Sameer Labs Mathematical Logo Mark"
      className={cn(
        "shrink-0 transition-colors duration-200 select-none",
        className,
      )}
    >
      <title>Sameer Labs Mathematical Mark</title>

      {/* Outer Mathematical Orbit Ring */}
      <circle
        cx="20"
        cy="20"
        r="17"
        stroke="var(--color-foreground)"
        strokeWidth="1.5"
        strokeOpacity="0.8"
      />

      {/* Inner Concentric Core Ring */}
      <circle
        cx="20"
        cy="20"
        r="8"
        stroke="var(--color-foreground)"
        strokeWidth="1"
        strokeDasharray="2 2"
        strokeOpacity="0.5"
      />

      {/* Central Vertex Node */}
      <circle cx="20" cy="20" r="3.5" fill="var(--color-foreground)" />

      {/* 3 Orbital Node Vertices (Systems, Research, Intelligence) */}
      <circle cx="20" cy="3" r="2.5" fill="var(--color-foreground)" />
      <circle cx="5.3" cy="28.5" r="2.5" fill="var(--color-foreground)" />
      <circle cx="34.7" cy="28.5" r="2.5" fill="var(--color-foreground)" />

      {/* Internal Connection Triangulation Vectors */}
      <path
        d="M 20 3 L 5.3 28.5 L 34.7 28.5 Z"
        fill="none"
        stroke="var(--color-foreground)"
        strokeWidth="0.75"
        strokeOpacity="0.3"
      />
    </svg>
  );
}
