/**
 * components/lab-pulse/lab-item.tsx
 *
 * LabItem — a single entry in the Lab Pulse feed.
 *
 * Layout:
 *   - Left column: timeline dot (LabStatus) + connector line
 *   - Right column: title, description, footer row (status | date | tags)
 *
 * Server Component — no client JS.
 * The timeline dot and connector line are CSS — no Framer Motion here.
 * The sequential reveal animation is orchestrated by LabTimeline (client).
 *
 * Each item renders as an `<article>` for correct landmark semantics.
 *
 * Design tokens consumed:
 *   `--color-foreground`       — title text
 *   `--color-muted-foreground` — description text, date
 *   `--color-border`           — connector line, footer rule
 *   `--radius-sm`              — tag badge radius
 */

import Link from "next/link";
import type { LabEntry } from "@/config/lab";
import { formatDate } from "@/lib/utils";
import { Badge } from "@/components/core/badge";
import { LabStatus } from "./lab-status";

// ─── Types ────────────────────────────────────────────────────────────────────

interface LabItemProps {
  entry: LabEntry;
  /** Omits the bottom connector line when true (last item in list). */
  isLast: boolean;
}

// ─── Component ────────────────────────────────────────────────────────────────

/**
 * Renders a single lab experiment entry with title, description, and metadata.
 *
 * The left-side timeline dot + connector are positioned here so the item
 * is self-contained. The vertical connecting line between items is managed
 * by LabTimeline.
 *
 * @param entry  - The lab experiment data.
 * @param isLast - Omit the bottom connector when true.
 */
export function LabItem({ entry, isLast }: LabItemProps) {
  const { id, title, description, status, updatedAt, tags } = entry;

  return (
    <article aria-labelledby={`lab-item-${id}`} className="relative flex gap-6">
      {/* ── Timeline node column ──────────────────────────────────────── */}
      <div
        className="relative flex flex-col items-center flex-shrink-0"
        aria-hidden="true"
      >
        {/* Status dot */}
        <LabStatus status={status} className="pt-1" />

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
        {/* Title */}
        <h3
          id={`lab-item-${id}`}
          className={[
            "text-base font-semibold leading-snug tracking-tight",
            "text-[var(--color-foreground)]",
          ].join(" ")}
        >
          {entry.slug ? (
            <Link
              href={`/lab/${entry.slug}`}
              className="transition-colors hover:text-[var(--color-primary)] focus:outline-none focus-visible:underline"
            >
              {title}
            </Link>
          ) : (
            title
          )}
        </h3>

        {/* Description */}
        <p
          className={[
            "text-sm leading-relaxed",
            "text-[var(--color-muted-foreground)]",
          ].join(" ")}
        >
          {description}
        </p>

        {/* Footer row: status + date + tags */}
        <div
          className={[
            "flex flex-wrap items-center gap-x-5 gap-y-2",
            "border-t border-[var(--color-border)] pt-3",
          ].join(" ")}
        >
          {/* Last updated date */}
          <time
            dateTime={updatedAt}
            className="font-mono text-[10px] text-[var(--color-border)]"
            aria-label={`Last updated: ${formatDate(updatedAt)}`}
          >
            {formatDate(updatedAt, { year: "numeric", month: "short" })}
          </time>

          {/* Tags */}
          {tags.length > 0 && (
            <ul className="flex flex-wrap gap-1.5" aria-label="Experiment tags">
              {tags.map((tag) => (
                <li key={tag}>
                  <Badge variant="muted" className="font-mono text-[10px]">
                    {tag}
                  </Badge>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </article>
  );
}
