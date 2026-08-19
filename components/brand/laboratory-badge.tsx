import * as React from "react";
import { Badge } from "@/components/core/badge";
import { cn } from "@/lib/utils";

/**
 * components/brand/laboratory-badge.tsx
 *
 * Minimalist Laboratory Status & Telemetry Badge Primitive (SL-030).
 *
 * Timeless, minimal badge with single monochrome signal indicator dot.
 * Server Component — no client JS.
 */

interface LaboratoryBadgeProps {
  label: string;
  variant?: "default" | "secondary" | "outline" | "muted";
  className?: string;
}

export function LaboratoryBadge({
  label,
  variant = "outline",
  className,
}: LaboratoryBadgeProps) {
  return (
    <Badge
      variant={variant}
      className={cn(
        "gap-1.5 font-mono text-[10px] uppercase tracking-wider",
        className,
      )}
    >
      <span
        className="h-1.5 w-1.5 rounded-full bg-[var(--color-foreground)]"
        aria-hidden="true"
      />
      <span>{label}</span>
    </Badge>
  );
}
