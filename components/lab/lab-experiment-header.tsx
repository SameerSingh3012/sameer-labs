/**
 * components/lab/lab-experiment-header.tsx
 *
 * Header component for individual experimental notebooks (/lab/[slug]).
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

interface LabExperimentHeaderProps {
  experiment: LabExperiment;
}

export function LabExperimentHeader({ experiment }: LabExperimentHeaderProps) {
  const {
    slug,
    title,
    description,
    status,
    lifecycleStage,
    evidenceLevel,
    updatedAt,
    tags,
    demoUrl,
    repoUrl,
  } = experiment;

  const isActive = status === "active";

  return (
    <header className="mb-8 border-b border-[var(--color-border)] pb-8">
      {/* Breadcrumb / Back Link */}
      <div className="mb-4 flex items-center gap-2 font-mono text-xs text-[var(--color-muted-foreground)]">
        <Link
          href="/lab"
          className="hover:text-[var(--color-foreground)] focus:outline-none focus-visible:underline"
        >
          ← Engineering Lab
        </Link>
        <span>/</span>
        <span className="text-[var(--color-foreground)]">{slug}</span>
      </div>

      {/* Meta Bar */}
      <div className="mb-4 flex flex-wrap items-center gap-3 font-mono text-xs">
        {/* Status Indicator */}
        <div className="flex items-center gap-1.5">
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
          <span className="font-semibold uppercase tracking-wider text-[var(--color-foreground)]">
            {status}
          </span>
        </div>

        <span>·</span>

        {/* Lifecycle Badge */}
        <Badge
          variant={STAGE_BADGE_VARIANTS[lifecycleStage]}
          className="font-mono text-[9px] uppercase tracking-wider"
        >
          Stage: {lifecycleStage}
        </Badge>

        {/* Evidence Level Badge */}
        {evidenceLevel && (
          <>
            <span>·</span>
            <Badge variant="outline" className="font-mono text-[9px]">
              {EVIDENCE_LEVEL_LABELS[evidenceLevel]}
            </Badge>
          </>
        )}

        <span>·</span>

        <time
          dateTime={updatedAt}
          className="text-[var(--color-muted-foreground)]"
        >
          Last Evolved:{" "}
          {formatDate(updatedAt, {
            year: "numeric",
            month: "short",
            day: "numeric",
          })}
        </time>
      </div>

      {/* Title */}
      <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--color-foreground)]">
        {title}
      </h1>

      {/* Description */}
      <p className="mt-3 max-w-3xl text-base leading-relaxed text-[var(--color-muted-foreground)]">
        {description}
      </p>

      {/* Action Strip & Tags */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-1.5">
          {tags.map((tag) => (
            <Badge key={tag} variant="muted" className="font-mono text-xs">
              {tag}
            </Badge>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {demoUrl && (
            <Button
              asChild
              variant="default"
              size="sm"
              className="font-mono text-xs"
            >
              <a href={demoUrl} target="_blank" rel="noopener noreferrer">
                Launch Prototype ↗
              </a>
            </Button>
          )}

          {repoUrl && (
            <Button
              asChild
              variant="outline"
              size="sm"
              className="font-mono text-xs"
            >
              <a href={repoUrl} target="_blank" rel="noopener noreferrer">
                Source Code ↗
              </a>
            </Button>
          )}

          <Button
            asChild
            variant="outline"
            size="sm"
            className="font-mono text-xs"
          >
            <Link href={`/observatory?node=${slug}`}>
              Inspect in Observatory ↗
            </Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
