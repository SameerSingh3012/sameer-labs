/**
 * components/project/problem-section.tsx
 *
 * Named layout wrapper for the Problem section of a case study.
 *
 * The problem narrative is written as prose in the MDX body (under the
 * "## Overview" heading). This component is a semantic landmark wrapper
 * that can be used by the page layout to group or label the content region.
 *
 * It accepts an optional plain-text `summary` string from frontmatter
 * for above-the-fold teaser display (e.g. in cards or meta sections).
 * When no summary is provided, the section renders only its children.
 *
 * Server Component — no client JS required.
 */

import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

// ─── Types ────────────────────────────────────────────────────────────────────

interface ProblemSectionProps {
  /**
   * Optional one-paragraph problem statement from frontmatter.
   * When provided, rendered as a lead paragraph above `children`.
   */
  summary?: string;
  /** MDX prose or other content to render below the summary. */
  children?: ReactNode;
  className?: string;
}

// ─── Component ────────────────────────────────────────────────────────────────

/**
 * Semantic wrapper for the Problem section of a case study.
 *
 * When a `summary` string is provided (from frontmatter), it is displayed
 * as a visually prominent lead paragraph. This allows the problem statement
 * to be used in both the detail page and in listing cards/summaries without
 * duplicating the full MDX body content.
 *
 * @param props.summary  - Optional plain-text problem summary.
 * @param props.children - Optional child content (e.g. MDX prose).
 */
export function ProblemSection({
  summary,
  children,
  className,
}: ProblemSectionProps) {
  if (!summary && !children) return null;

  return (
    <section aria-labelledby="problem-heading" className={cn(className)}>
      {summary && (
        <>
          <h2
            id="problem-heading"
            className="mb-4 text-xs font-mono font-medium uppercase tracking-widest text-[var(--color-muted-foreground)]"
          >
            Problem
          </h2>
          <p className="text-base leading-relaxed text-[var(--color-muted-foreground)]">
            {summary}
          </p>
        </>
      )}
      {children}
    </section>
  );
}
