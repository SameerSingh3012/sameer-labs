/**
 * components/research/research-entry-card.tsx
 *
 * ResearchEntryCard — Displays a single research entry within the Research Platform listing.
 *
 * Server Component — no client JS.
 */

import Link from "next/link";
import type { ResearchItem } from "@/lib/content/research-collection";
import { formatDate, cn } from "@/lib/utils";
import { cardVariants } from "@/components/core/card";
import { Badge } from "@/components/core/badge";
import { ResearchLifecycleStepper } from "./research-lifecycle";
import { ResearchConfidenceBadge } from "./research-confidence";
import { ResearchStatus } from "@/components/research-feed/research-status";

// ─── Component ────────────────────────────────────────────────────────────────

interface ResearchEntryCardProps {
  item: ResearchItem;
}

export function ResearchEntryCard({ item }: ResearchEntryCardProps) {
  const { frontmatter } = item;
  const {
    slug,
    title,
    program,
    question,
    hypothesis,
    lifecycleStage,
    confidenceState,
    version,
    updated,
    relatedSystems,
    relatedResearch,
  } = frontmatter;

  const cardTitleId = `research-card-title-${slug}`;

  return (
    <article
      aria-labelledby={cardTitleId}
      className={cn(
        cardVariants(),
        "group relative flex flex-col justify-between p-5 sm:p-6 transition-colors duration-200 hover:border-[var(--color-foreground)]",
      )}
    >
      <div>
        {/* Header meta row: Program + Version + Status */}
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[var(--color-border)] pb-3">
          <div className="flex items-center gap-2">
            <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--color-muted-foreground)]">
              Program: {program}
            </span>
            <span className="font-mono text-[10px] text-[var(--color-muted-foreground)]">
              ·
            </span>
            <span className="font-mono text-[10px] font-semibold uppercase text-[var(--color-foreground)]">
              {version}
            </span>
          </div>

          <ResearchStatus stage="investigating" className="pt-0" />
        </div>

        {/* Lifecycle Stepper */}
        <div className="mb-4">
          <ResearchLifecycleStepper currentStage={lifecycleStage} />
        </div>

        {/* Title */}
        <h3
          id={cardTitleId}
          className="mb-2 text-xl font-bold tracking-tight text-[var(--color-foreground)]"
        >
          <Link
            href={`/research/${slug}`}
            className="transition-colors hover:text-[var(--color-muted-foreground)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-foreground)] rounded-[var(--radius-sm)]"
          >
            {title}
          </Link>
        </h3>

        {/* Central Question */}
        <p className="mb-3 font-mono text-xs font-semibold leading-snug text-[var(--color-foreground)]">
          Q: {question}
        </p>

        {/* Working Hypothesis */}
        <p className="mb-6 text-sm leading-relaxed text-[var(--color-muted-foreground)]">
          <span className="font-semibold text-[var(--color-foreground)]">
            Hypothesis:{" "}
          </span>
          {hypothesis}
        </p>
      </div>

      {/* Footer: Confidence + Systems + Date */}
      <div className="flex flex-col gap-4 border-t border-[var(--color-border)] pt-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <ResearchConfidenceBadge state={confidenceState} />

          <time
            dateTime={updated}
            className="font-mono text-[10px] text-[var(--color-muted-foreground)]"
          >
            Last Evolution:{" "}
            {formatDate(updated, {
              year: "numeric",
              month: "short",
              day: "numeric",
            })}
          </time>
        </div>

        {/* Related Systems & Cross-References */}
        {(relatedSystems.length > 0 || relatedResearch.length > 0) && (
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[10px] font-mono">
            {relatedSystems.length > 0 && (
              <div className="flex items-center gap-1">
                <span className="text-[var(--color-muted-foreground)]">
                  Systems:
                </span>
                {relatedSystems.map((sys) => (
                  <Badge
                    key={sys}
                    variant="muted"
                    className="px-1.5 py-0 text-[9px]"
                  >
                    {sys}
                  </Badge>
                ))}
              </div>
            )}

            {relatedResearch.length > 0 && (
              <div className="flex items-center gap-1 text-[var(--color-muted-foreground)]">
                <span>Refs:</span>
                {relatedResearch.map((refSlug) => (
                  <span
                    key={refSlug}
                    className="text-[var(--color-foreground)]"
                  >
                    → {refSlug}
                  </span>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
