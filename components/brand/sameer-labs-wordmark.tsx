import * as React from "react";
import Link from "next/link";
import { SameerLabsLogo } from "./sameer-labs-logo";
import { cn } from "@/lib/utils";

/**
 * components/brand/sameer-labs-wordmark.tsx
 *
 * SameerLabsWordmark — Minimalist Wordmark & Brand Header (SL-030).
 *
 * Renders the mathematical SVG logo alongside clean, timeless typography.
 * Server Component — no client JS.
 */

interface SameerLabsWordmarkProps {
  showSubtitle?: boolean;
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function SameerLabsWordmark({
  showSubtitle = false,
  size = "md",
  className,
}: SameerLabsWordmarkProps) {
  return (
    <Link
      href="/"
      className={cn(
        "inline-flex items-center gap-2.5 rounded-[var(--radius-sm)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-foreground)] select-none",
        className,
      )}
      aria-label="Sameer Labs — Systems & Research Homepage"
    >
      <SameerLabsLogo size={size} />

      <div className="flex flex-col leading-none">
        <span className="font-semibold text-sm tracking-tight text-[var(--color-foreground)]">
          Sameer Labs
        </span>
        {showSubtitle && (
          <span className="mt-0.5 font-mono text-[9px] uppercase tracking-widest text-[var(--color-muted-foreground)]">
            Systems & Research
          </span>
        )}
      </div>
    </Link>
  );
}
