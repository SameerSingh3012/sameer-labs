/**
 * components/research/research-card.tsx
 *
 * ResearchCard — a single research entry displayed as a card.
 *
 * Displays:
 *   - Status indicator (pulsing dot)
 *   - Stage + progress
 *   - Program label
 *   - Question (h3)
 *   - Hypothesis
 *   - Confidence
 *   - Updated date
 *   - Related systems (badges)
 *
 * Server Component — all content static, no client JS.
 * Animation orchestration is handled by the parent ResearchFeed (client).
 */

import type { ResearchFrontmatter, ResearchConfidence } from "@/types";
import type { ParsedContent } from "@/lib/content/parser";
import { formatDate } from "@/lib/utils";
import { Badge } from "@/components/core/badge";
import { ResearchStatus } from "./research-status";
import { ResearchStage } from "./research-stage";
import { CONFIDENCE_LABELS } from "@/lib/research/helpers";
import { getProgramById } from "@/content/research/config/research-programs";

// ─── Types ────────────────────────────────────────────────────────────────────

interface ResearchCardProps {
  entry: ParsedContent<ResearchFrontmatter>;
  /** Index within the feed — used as heading `id` base. */
  index: number;
}

// ─── Component ────────────────────────────────────────────────────────────────

/**
 * Renders a single research entry as a bordered card.
 *
 * @param entry - The parsed research MDX entry.
 * @param index - Position in the feed list, used to build accessible IDs.
 */
export function ResearchCard({ entry, index }: ResearchCardProps) {
  const {
    slug,
    program,
    question,
    hypothesis,
    stage,
    status,
    confidence,
    updated,
    relatedSystems,
    relatedResearch,
  } = entry.frontmatter;

  const programData = getProgramById(program);
  const headingId = `research-card-${slug}-${index}`;

  return (
    <article
      aria-labelledby={headingId}
      className={[
        "flex flex-col gap-5",
        "rounded-[var(--radius-lg)]",
        "border border-[var(--color-border)]",
        "bg-[var(--color-card)]",
        "p-6",
      ].join(" ")}
    >
      {/* ── Top row: status + program ────────────────────────────────── */}
      <div className="flex items-start justify-between gap-4">
        <ResearchStatus status={status} />
        {programData && (
          <span
            className={[
              "font-mono text-[10px] uppercase tracking-[0.15em]",
              "text-[var(--color-border)]",
            ].join(" ")}
          >
            {programData.name}
          </span>
        )}
      </div>

      {/* ── Stage + progress ─────────────────────────────────────────── */}
      <ResearchStage stage={stage ?? "investigating"} showProgress />

      {/* ── Title ────────────────────────────────────────────────────── */}
      <div>
        <p
          aria-hidden="true"
          className="mb-1 font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--color-muted-foreground)]"
        >
          Current Question
        </p>
        <h3
          id={headingId}
          className="text-base font-semibold leading-snug tracking-tight text-[var(--color-foreground)]"
        >
          {question}
        </h3>
      </div>

      {/* ── Hypothesis ───────────────────────────────────────────────── */}
      <div>
        <p
          aria-hidden="true"
          className="mb-1 font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--color-muted-foreground)]"
        >
          Current Hypothesis
        </p>
        <p className="text-sm leading-relaxed text-[var(--color-muted-foreground)]">
          {hypothesis}
        </p>
      </div>

      {/* ── Footer ───────────────────────────────────────────────────── */}
      <div
        className={[
          "flex flex-wrap items-center gap-x-5 gap-y-2",
          "border-t border-[var(--color-border)] pt-4",
        ].join(" ")}
      >
        {/* Confidence */}
        <div
          className="flex items-center gap-1.5"
          aria-label={`Confidence: ${CONFIDENCE_LABELS[confidence as ResearchConfidence]}`}
        >
          <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-[var(--color-border)]">
            Confidence
          </span>
          <span className="font-mono text-[10px] text-[var(--color-muted-foreground)]">
            {confidence}/5
          </span>
        </div>

        {/* Updated date */}
        <time
          dateTime={updated}
          className="font-mono text-[10px] text-[var(--color-border)]"
          aria-label={`Last updated: ${formatDate(updated)}`}
        >
          {formatDate(updated, { year: "numeric", month: "short" })}
        </time>

        {/* Related systems */}
        {relatedSystems.length > 0 && (
          <ul className="flex flex-wrap gap-1.5" aria-label="Related systems">
            {relatedSystems.map((sys) => (
              <li key={sys}>
                <Badge variant="muted" className="font-mono text-[10px]">
                  {sys}
                </Badge>
              </li>
            ))}
          </ul>
        )}

        {/* Related research */}
        {relatedResearch.length > 0 && (
          <ul className="flex flex-wrap gap-2" aria-label="Related research">
            {relatedResearch.map((ref) => (
              <li key={ref}>
                <span className="font-mono text-[10px] text-[var(--color-muted-foreground)] before:content-['→_']">
                  {ref}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </article>
  );
}
