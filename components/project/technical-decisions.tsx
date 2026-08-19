/**
 * components/project/technical-decisions.tsx
 *
 * Renders the engineering decision records for a project case study.
 *
 * Each decision shows:
 *   - Title (the decision made)
 *   - Rationale (why this choice was made)
 *   - Optional alternative (what was considered and rejected)
 *
 * Sourced from `ProjectFrontmatter.technicalDecisions[]`.
 * Renders nothing when the array is absent or empty.
 *
 * Server Component — no client JS required.
 */

import type { TechnicalDecision } from "@/types";
import { cn } from "@/lib/utils";

// ─── Types ────────────────────────────────────────────────────────────────────

interface TechnicalDecisionsProps {
  decisions: TechnicalDecision[];
  className?: string;
}

// ─── Component ────────────────────────────────────────────────────────────────

/**
 * Renders a numbered list of engineering decision records.
 *
 * Each card uses a `<dl>` (description list) for the rationale/alternative
 * pairs, which provides the correct semantic structure for key-value content.
 *
 * @param props.decisions - Array of decision records from frontmatter.
 * @param props.className - Optional additional class names.
 */
export function TechnicalDecisions({
  decisions,
  className,
}: TechnicalDecisionsProps) {
  if (decisions.length === 0) return null;

  return (
    <section
      aria-labelledby="technical-decisions-heading"
      className={cn("mt-12", className)}
    >
      <h2
        id="technical-decisions-heading"
        className="mb-6 text-xs font-mono font-medium uppercase tracking-widest text-[var(--color-muted-foreground)]"
      >
        Engineering Decisions
      </h2>

      <ol className="flex flex-col gap-4" aria-label="Decision list">
        {decisions.map((decision, index) => (
          <li
            key={decision.title}
            className={cn(
              "rounded-[var(--radius-lg)] border border-[var(--color-border)] p-5",
              "bg-[var(--color-card)]",
            )}
          >
            {/* Decision number + title */}
            <div className="mb-3 flex items-start gap-3">
              <span
                aria-hidden="true"
                className={cn(
                  "mt-0.5 flex-shrink-0",
                  "flex h-5 w-5 items-center justify-center",
                  "rounded-full bg-[var(--color-muted)]",
                  "text-[10px] font-mono font-medium text-[var(--color-muted-foreground)]",
                )}
              >
                {index + 1}
              </span>
              <h3 className="text-sm font-semibold leading-snug text-[var(--color-foreground)]">
                {decision.title}
              </h3>
            </div>

            <dl className="ml-8 flex flex-col gap-3">
              {/* Rationale */}
              <div>
                <dt className="mb-1 text-[10px] font-mono font-medium uppercase tracking-wider text-[var(--color-muted-foreground)]">
                  Rationale
                </dt>
                <dd className="text-sm leading-relaxed text-[var(--color-muted-foreground)]">
                  {decision.rationale}
                </dd>
              </div>

              {/* Alternative considered */}
              {decision.alternative && (
                <div>
                  <dt className="mb-1 text-[10px] font-mono font-medium uppercase tracking-wider text-[var(--color-muted-foreground)]">
                    Alternative considered
                  </dt>
                  <dd className="text-sm leading-relaxed text-[var(--color-muted-foreground)] line-through decoration-[var(--color-border)]">
                    {decision.alternative}
                  </dd>
                </div>
              )}
            </dl>
          </li>
        ))}
      </ol>
    </section>
  );
}
