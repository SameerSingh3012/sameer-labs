/**
 * components/project/solution-section.tsx
 *
 * Named layout wrapper for the Solution section of a case study.
 *
 * The solution narrative is written as prose in the MDX body (under the
 * "## Solution" heading). This component provides a semantic landmark and
 * optional plain-text `summary` for above-the-fold or card contexts.
 *
 * Server Component — no client JS required.
 */

import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

// ─── Types ────────────────────────────────────────────────────────────────────

interface SolutionSectionProps {
  /**
   * Optional one-paragraph solution description from frontmatter.
   * Rendered as a lead paragraph when provided.
   */
  summary?: string;
  /** MDX prose or other content to render below the summary. */
  children?: ReactNode;
  className?: string;
}

// ─── Component ────────────────────────────────────────────────────────────────

/**
 * Semantic wrapper for the Solution section of a case study.
 *
 * Mirrors the structure of `ProblemSection`: an optional `summary` string
 * for use in non-MDX contexts (cards, previews) alongside any child content.
 *
 * @param props.summary  - Optional plain-text solution summary.
 * @param props.children - Optional child content (e.g. MDX prose).
 */
export function SolutionSection({
  summary,
  children,
  className,
}: SolutionSectionProps) {
  if (!summary && !children) return null;

  return (
    <section aria-labelledby="solution-heading" className={cn(className)}>
      {summary && (
        <>
          <h2
            id="solution-heading"
            className="mb-4 text-xs font-mono font-medium uppercase tracking-widest text-[var(--color-muted-foreground)]"
          >
            Solution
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
