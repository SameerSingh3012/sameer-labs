/**
 * components/lab/lab-navigation.tsx
 *
 * Traversal links between consecutive lab experiments (/lab/[slug]).
 *
 * Server Component.
 */

import Link from "next/link";
import { getAllLabExperiments } from "@/config/lab";

interface LabNavigationProps {
  currentSlug: string;
}

export function LabNavigation({ currentSlug }: LabNavigationProps) {
  const experiments = getAllLabExperiments();
  const currentIndex = experiments.findIndex(
    (e) => e.slug === currentSlug || e.id === currentSlug,
  );

  if (currentIndex === -1) return null;

  const prevExperiment =
    currentIndex > 0 ? experiments[currentIndex - 1] : null;
  const nextExperiment =
    currentIndex < experiments.length - 1
      ? experiments[currentIndex + 1]
      : null;

  return (
    <nav
      aria-label="Experiment pagination"
      className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--color-border)] pt-6"
    >
      {prevExperiment ? (
        <Link
          href={`/lab/${prevExperiment.slug}`}
          className="group flex flex-col gap-1 rounded-[var(--radius-sm)] p-2 transition-colors hover:bg-[var(--color-muted)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
        >
          <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--color-muted-foreground)]">
            ← Previous Experiment
          </span>
          <span className="text-sm font-semibold text-[var(--color-foreground)] group-hover:text-[var(--color-primary)]">
            {prevExperiment.title}
          </span>
        </Link>
      ) : (
        <div />
      )}

      {nextExperiment ? (
        <Link
          href={`/lab/${nextExperiment.slug}`}
          className="group flex flex-col gap-1 text-right rounded-[var(--radius-sm)] p-2 transition-colors hover:bg-[var(--color-muted)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
        >
          <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--color-muted-foreground)]">
            Next Experiment →
          </span>
          <span className="text-sm font-semibold text-[var(--color-foreground)] group-hover:text-[var(--color-primary)]">
            {nextExperiment.title}
          </span>
        </Link>
      ) : (
        <div />
      )}
    </nav>
  );
}
