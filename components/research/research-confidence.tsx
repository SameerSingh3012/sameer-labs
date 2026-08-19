/**
 * components/research/research-confidence.tsx
 *
 * ResearchConfidenceBadge — Displays semantic confidence level.
 *
 * States: exploring | emerging | supported | validated
 *
 * Server Component — no client JS.
 */

import type { ResearchConfidenceState } from "@/types";
import { Badge } from "@/components/core/badge";

// ─── Metadata ─────────────────────────────────────────────────────────────────

export const CONFIDENCE_LABELS: Record<ResearchConfidenceState, string> = {
  exploring: "Exploring",
  emerging: "Emerging",
  supported: "Supported",
  validated: "Validated",
};

export const CONFIDENCE_VARIANTS: Record<
  ResearchConfidenceState,
  "outline" | "muted" | "secondary" | "default"
> = {
  exploring: "outline",
  emerging: "muted",
  supported: "secondary",
  validated: "default",
};

// ─── Component ────────────────────────────────────────────────────────────────

interface ResearchConfidenceProps {
  state: ResearchConfidenceState;
  className?: string;
}

export function ResearchConfidenceBadge({
  state,
  className,
}: ResearchConfidenceProps) {
  return (
    <div
      className="inline-flex items-center gap-1.5"
      aria-label={`Confidence state: ${CONFIDENCE_LABELS[state]}`}
    >
      <span className="font-mono text-[10px] uppercase text-[var(--color-muted-foreground)]">
        Confidence:
      </span>
      <Badge variant={CONFIDENCE_VARIANTS[state]} className={className}>
        <span className="font-mono text-[10px] uppercase tracking-wider">
          {CONFIDENCE_LABELS[state]}
        </span>
      </Badge>
    </div>
  );
}
