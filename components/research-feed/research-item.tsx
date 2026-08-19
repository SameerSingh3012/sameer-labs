/**
 * components/research-feed/research-item.tsx
 *
 * ResearchItem — a single entry in the research feed.
 *
 * Layout:
 *   - Question (primary text, emphasized)
 *   - Hypothesis (body text)
 *   - Footer row: status | updated date | related systems | related research
 *
 * Server Component — no client JS.
 * The timeline dot and connector line are CSS — no Framer Motion here.
 * The sequential reveal animation is orchestrated by ResearchTimeline (client).
 *
 * Each item renders as an `<article>` for correct landmark semantics.
 */

import Link from "next/link";
import type { ResearchEntry } from "@/config/research";
import { formatDate } from "@/lib/utils";
import { Badge } from "@/components/core/badge";
import { ResearchStatus } from "./research-status";

// ─── Types ────────────────────────────────────────────────────────────────────

interface ResearchItemProps {
  entry: ResearchEntry;
  /** Whether this is the last item in the feed (omits bottom connector). */
  isLast: boolean;
}

// ─── Component ────────────────────────────────────────────────────────────────

/**
 * Renders a single research entry with question, hypothesis, and metadata.
 *
 * The left-side timeline dot + connector are positioned here so the item
 * is self-contained. The vertical connecting line between items is rendered
 * by ResearchTimeline.
 *
 * @param entry  - The research entry data.
 * @param isLast - Omit the bottom border/connector when true.
 */
export function ResearchItem({ entry, isLast }: ResearchItemProps) {
  const {
    question,
    hypothesis,
    currentStage,
    updatedAt,
    relatedSystems,
    relatedResearch,
  } = entry;

  return (
    <article
      aria-labelledby={`research-question-${entry.id}`}
      className={["relative flex gap-6", "pl-0"].join(" ")}
    >
      {/* ── Timeline node column ──────────────────────────────────────── */}
      <div
        className="relative flex flex-col items-center flex-shrink-0"
        aria-hidden="true"
      >
        {/* Node dot */}
        <ResearchStatus stage={currentStage} className="pt-1" />

        {/* Connector line to next item */}
        {!isLast && (
          <div
            className={[
              "mt-3 w-px flex-1",
              "bg-[var(--color-border)]",
              "min-h-8",
            ].join(" ")}
          />
        )}
      </div>

      {/* ── Content column ────────────────────────────────────────────── */}
      <div
        className={[
          "flex flex-col gap-4 w-full",
          isLast ? "pb-0" : "pb-10",
        ].join(" ")}
      >
        {/* Question */}
        <h3
          id={`research-question-${entry.id}`}
          className={[
            "text-base font-semibold leading-snug tracking-tight",
            "text-[var(--color-foreground)]",
          ].join(" ")}
        >
          <Link
            href={entry.href ?? `/research/${entry.id}`}
            className="transition-colors hover:text-[var(--color-muted-foreground)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-foreground)] rounded-[var(--radius-sm)]"
          >
            {question}
          </Link>
        </h3>

        {/* Hypothesis */}
        <p
          className={[
            "text-sm leading-relaxed",
            "text-[var(--color-muted-foreground)]",
          ].join(" ")}
        >
          {hypothesis}
        </p>

        {/* Footer row */}
        <div
          className={[
            "flex flex-wrap items-center gap-x-5 gap-y-2",
            "border-t border-[var(--color-border)] pt-3",
          ].join(" ")}
        >
          {/* Updated at */}
          <time
            dateTime={updatedAt}
            className="font-mono text-[10px] text-[var(--color-border)]"
            aria-label={`Last updated: ${formatDate(updatedAt)}`}
          >
            {formatDate(updatedAt, { year: "numeric", month: "short" })}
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

          {/* Related research cross-links */}
          {relatedResearch.length > 0 && (
            <ul className="flex flex-wrap gap-2" aria-label="Related research">
              {relatedResearch.map((refId) => (
                <li key={refId}>
                  <span
                    className={[
                      "font-mono text-[10px]",
                      "text-[var(--color-muted-foreground)]",
                      "before:content-['→_']",
                    ].join(" ")}
                  >
                    {refId}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </article>
  );
}
