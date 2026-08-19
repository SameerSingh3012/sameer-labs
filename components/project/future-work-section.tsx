/**
 * components/project/future-work-section.tsx
 *
 * Renders the planned future work items for a project case study.
 *
 * Sourced from `ProjectFrontmatter.futureWork[]`.
 * Each item has a required title and an optional description.
 * Renders nothing when the array is absent or empty.
 *
 * Server Component — no client JS required.
 */

import type { FutureWorkItem } from "@/types";
import { cn } from "@/lib/utils";

// ─── Types ────────────────────────────────────────────────────────────────────

interface FutureWorkSectionProps {
  items: FutureWorkItem[];
  className?: string;
}

// ─── Component ────────────────────────────────────────────────────────────────

/**
 * Renders a checklist-style list of planned future improvements.
 *
 * Uses an empty circle marker (CSS `before` pseudo) to communicate
 * "planned but not done" without using interactive checkbox inputs.
 *
 * @param props.items     - Future work items from `ProjectFrontmatter.futureWork`.
 * @param props.className - Optional additional class names.
 */
export function FutureWorkSection({
  items,
  className,
}: FutureWorkSectionProps) {
  if (items.length === 0) return null;

  return (
    <section
      aria-labelledby="future-work-heading"
      className={cn("mt-12", className)}
    >
      <h2
        id="future-work-heading"
        className="mb-6 text-xs font-mono font-medium uppercase tracking-widest text-[var(--color-muted-foreground)]"
      >
        Future Work
      </h2>

      <ul className="flex flex-col gap-3" aria-label="Planned improvements">
        {items.map((item) => (
          <li key={item.title} className="flex items-start gap-3">
            {/* Empty circle — "planned" indicator */}
            <span
              aria-hidden="true"
              className={cn(
                "mt-1 flex-shrink-0",
                "h-4 w-4 rounded-full",
                "border-2 border-[var(--color-border)]",
              )}
            />
            <div className="flex flex-col gap-0.5">
              <span className="text-sm font-medium text-[var(--color-foreground)]">
                {item.title}
              </span>
              {item.description && (
                <span className="text-sm text-[var(--color-muted-foreground)]">
                  {item.description}
                </span>
              )}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
