/**
 * components/lab/lab-experiment-card.tsx
 *
 * Active laboratory card component for the /lab index.
 *
 * Emphasizes active inquiries, core questions, methodology, and latest telemetry
 * rather than a generic static card.
 *
 * Server Component.
 */

import Link from "next/link";
import type {
  LabExperiment,
  ResearchLifecycleStage,
  EvidenceLevel,
} from "@/config/lab";
import { formatDate } from "@/lib/utils";
import { Badge } from "@/components/core/badge";
import { Button } from "@/components/core/button";

// ─── Lifecycle Stage Styling ──────────────────────────────────────────────────

const STAGE_BADGE_VARIANTS: Record<
  ResearchLifecycleStage,
  "default" | "secondary" | "outline" | "muted"
> = {
  observe: "outline",
  question: "secondary",
  experiment: "default",
  discover: "secondary",
  engineer: "default",
  evolve: "muted",
};

const EVIDENCE_LEVEL_LABELS: Record<EvidenceLevel, string> = {
  measured: "Measured Benchmark",
  prototype: "Interactive Prototype",
  simulation: "Simulation Trial",
};

// ─── Component ────────────────────────────────────────────────────────────────

interface LabExperimentCardProps {
  experiment: LabExperiment;
}

export function LabExperimentCard({ experiment }: LabExperimentCardProps) {
  const {
    slug,
    title,
    status,
    lifecycleStage,
    evidenceLevel,
    updatedAt,
    tags,
    objective,
    method,
    observation,
  } = experiment;

  const isActive = status === "active";

  return (
    <article
      aria-labelledby={`lab-exp-${slug}`}
      className="group relative flex flex-col justify-between rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-card)] p-6 sm:p-7 shadow-sm transition-all duration-200 hover:border-[var(--color-foreground)] hover:shadow-md"
    >
      <div>
        {/* Top Meta Bar */}
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2.5 border-b border-[var(--color-border)] pb-3 font-mono text-xs">
          <div className="flex items-center gap-2">
            {/* Status Pulse */}
            <span className="relative flex h-2 w-2" aria-hidden="true">
              {isActive && (
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--color-stage-discover)] opacity-75" />
              )}
              <span
                className={`relative inline-flex h-2 w-2 rounded-full ${
                  isActive
                    ? "bg-[var(--color-stage-discover)]"
                    : "bg-[var(--color-muted-foreground)]"
                }`}
              />
            </span>
            <span
              className="text-[11px] font-semibold uppercase tracking-wider text-[var(--color-foreground)]"
              aria-label={`Status: ${status}`}
            >
              {status}
            </span>

            {/* Lifecycle Stage Badge */}
            <Badge
              variant={STAGE_BADGE_VARIANTS[lifecycleStage]}
              className="font-mono text-[9px] uppercase tracking-wider"
            >
              {lifecycleStage}
            </Badge>
          </div>

          {/* Evidence Level & Date */}
          <div className="flex items-center gap-2 text-[10px] text-[var(--color-muted-foreground)]">
            {evidenceLevel && (
              <span className="rounded-[var(--radius-sm)] border border-[var(--color-border)] px-1.5 py-0.5">
                {EVIDENCE_LEVEL_LABELS[evidenceLevel]}
              </span>
            )}
            <time dateTime={updatedAt}>
              {formatDate(updatedAt, { year: "numeric", month: "short" })}
            </time>
          </div>
        </div>

        {/* Experiment Title */}
        <h2
          id={`lab-exp-${slug}`}
          className="text-xl font-bold tracking-tight text-[var(--color-foreground)] transition-colors group-hover:text-[var(--color-primary)]"
        >
          <Link
            href={`/lab/${slug}`}
            className="focus:outline-none focus-visible:underline"
          >
            {title}
          </Link>
        </h2>

        {/* Empirical Anatomy Micro-Summary */}
        <div className="mt-4 flex flex-col gap-3 font-mono text-xs">
          {/* Question / Objective */}
          <div className="rounded-[var(--radius-sm)] border border-[var(--color-border)] bg-[var(--color-background)] p-3">
            <span className="block text-[10px] font-bold uppercase tracking-wider text-[var(--color-primary)]">
              🎯 Central Question / Objective:
            </span>
            <p className="mt-1 font-sans text-xs leading-relaxed text-[var(--color-foreground)]">
              {objective}
            </p>
          </div>

          {/* Method Summary */}
          <div className="text-xs">
            <span className="font-semibold text-[var(--color-muted-foreground)]">
              Method:{" "}
            </span>
            <span className="font-sans text-[var(--color-muted-foreground)] line-clamp-2">
              {method}
            </span>
          </div>

          {/* Observation Telemetry */}
          <div className="text-xs">
            <span className="font-semibold text-[var(--color-muted-foreground)]">
              Observation:{" "}
            </span>
            <span className="font-sans text-[var(--color-muted-foreground)] line-clamp-2">
              {observation}
            </span>
          </div>
        </div>
      </div>

      {/* Footer & Actions */}
      <div className="mt-6 border-t border-[var(--color-border)] pt-4">
        <div className="mb-4 flex flex-wrap gap-1.5">
          {tags.map((tag) => (
            <Badge key={tag} variant="muted" className="font-mono text-[10px]">
              {tag}
            </Badge>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <Button
            asChild
            variant="default"
            size="sm"
            className="font-mono text-xs"
          >
            <Link href={`/lab/${slug}`}>Explore Notebook →</Link>
          </Button>

          <Button
            asChild
            variant="outline"
            size="sm"
            className="font-mono text-xs"
          >
            <Link href={`/observatory?node=${slug}`}>Inspect Map ↗</Link>
          </Button>
        </div>
      </div>
    </article>
  );
}
