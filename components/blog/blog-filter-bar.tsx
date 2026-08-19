/**
 * components/blog/blog-filter-bar.tsx
 *
 * Server-rendered URL-driven filter bar for the Engineering Blog (/blog).
 *
 * Implements filtering via clean URL query parameters (/blog?tag=... or /blog?stage=...)
 * without requiring any client-side JavaScript bundle overhead.
 *
 * Server Component.
 */

import Link from "next/link";
import type { ResearchLifecycleStage } from "@/types";

interface BlogFilterBarProps {
  availableTags: string[];
  currentTag?: string;
  currentStage?: string;
}

const LIFECYCLE_STAGES: Array<{
  value: ResearchLifecycleStage;
  label: string;
}> = [
  { value: "observe", label: "Observe" },
  { value: "question", label: "Question" },
  { value: "experiment", label: "Experiment" },
  { value: "discover", label: "Discover" },
  { value: "engineer", label: "Engineer" },
  { value: "evolve", label: "Evolve" },
];

export function BlogFilterBar({
  availableTags,
  currentTag,
  currentStage,
}: BlogFilterBarProps) {
  const isFiltered = Boolean(currentTag || currentStage);

  return (
    <div className="mb-8 flex flex-col gap-4 border-b border-[var(--color-border)] pb-6 font-mono text-xs">
      {/* Lifecycle Stage Row */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-[11px] font-semibold text-[var(--color-muted-foreground)]">
          Stage:
        </span>
        <Link
          href="/blog"
          className={`rounded-[var(--radius-sm)] px-2.5 py-1 transition-colors ${
            !currentStage && !currentTag
              ? "bg-[var(--color-foreground)] text-[var(--color-background)] font-semibold"
              : "text-[var(--color-muted-foreground)] hover:bg-[var(--color-muted)] hover:text-[var(--color-foreground)]"
          }`}
        >
          All
        </Link>
        {LIFECYCLE_STAGES.map((stage) => {
          const isSelected = currentStage === stage.value;
          return (
            <Link
              key={stage.value}
              href={`/blog?stage=${stage.value}`}
              className={`rounded-[var(--radius-sm)] px-2.5 py-1 transition-colors ${
                isSelected
                  ? "bg-[var(--color-foreground)] text-[var(--color-background)] font-semibold"
                  : "text-[var(--color-muted-foreground)] hover:bg-[var(--color-muted)] hover:text-[var(--color-foreground)]"
              }`}
            >
              {stage.label}
            </Link>
          );
        })}

        {isFiltered && (
          <Link
            href="/blog"
            className="ml-auto rounded-[var(--radius-sm)] border border-[var(--color-border)] px-2 py-0.5 text-[10px] text-[var(--color-muted-foreground)] hover:border-[var(--color-foreground)] hover:text-[var(--color-foreground)]"
          >
            Clear Filter ✕
          </Link>
        )}
      </div>

      {/* Tags Row */}
      {availableTags.length > 0 && (
        <div className="flex flex-wrap items-center gap-1.5 pt-2">
          <span className="text-[11px] font-semibold text-[var(--color-muted-foreground)] mr-1">
            Tags:
          </span>
          {availableTags.map((tag) => {
            const isSelected = currentTag?.toLowerCase() === tag.toLowerCase();
            return (
              <Link
                key={tag}
                href={
                  isSelected ? "/blog" : `/blog?tag=${encodeURIComponent(tag)}`
                }
                className={`rounded-[var(--radius-sm)] border px-2 py-0.5 text-[11px] transition-colors ${
                  isSelected
                    ? "border-[var(--color-foreground)] bg-[var(--color-muted)] font-semibold text-[var(--color-foreground)]"
                    : "border-[var(--color-border)] text-[var(--color-muted-foreground)] hover:border-[var(--color-foreground)] hover:text-[var(--color-foreground)]"
                }`}
              >
                #{tag}
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
