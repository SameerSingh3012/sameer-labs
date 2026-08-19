/**
 * components/lab/lab-hero.tsx
 *
 * Header section for the Engineering Lab Platform (/lab).
 *
 * Displays the active laboratory charter, operational telemetry signals,
 * and live experiment counts.
 *
 * Server Component.
 */

import { getAllLabExperiments } from "@/config/lab";
import { Badge } from "@/components/core/badge";
import { Divider } from "@/components/core/divider";

export function LabHero() {
  const experiments = getAllLabExperiments();
  const activeCount = experiments.filter((e) => e.status === "active").length;
  const measuredCount = experiments.filter(
    (e) => e.evidenceLevel === "measured",
  ).length;

  return (
    <header className="mb-10 sm:mb-12">
      {/* Eyebrow badge */}
      <div className="mb-3 flex items-center gap-2">
        <span className="relative flex h-2 w-2" aria-hidden="true">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--color-primary)] opacity-75" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--color-primary)]" />
        </span>
        <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-[var(--color-muted-foreground)]">
          Live Engineering Laboratory
        </p>
      </div>

      {/* Main Title */}
      <h1 className="text-[clamp(2rem,4vw,3rem)] font-bold tracking-tight text-[var(--color-foreground)]">
        Engineering Lab
      </h1>

      {/* Description */}
      <p className="mt-3 max-w-2xl text-base leading-relaxed text-[var(--color-muted-foreground)]">
        An open experimental workspace evaluating proof-of-concepts, runtime
        benchmarks, and architectural patterns. Each entry documents empirical
        objectives, methodology, and telemetry across the Sameer Labs
        engineering lifecycle.
      </p>

      {/* Telemetry Counter Strip */}
      <div className="mt-6 flex flex-wrap items-center gap-3 font-mono text-xs text-[var(--color-muted-foreground)]">
        <Badge variant="outline" className="text-[11px]">
          <strong className="text-[var(--color-foreground)] font-semibold">
            {experiments.length}
          </strong>{" "}
          Total Inquiries
        </Badge>
        <Badge variant="outline" className="text-[11px]">
          <strong className="text-[var(--color-stage-discover)] font-semibold">
            {activeCount}
          </strong>{" "}
          Active Trials
        </Badge>
        <Badge variant="outline" className="text-[11px]">
          <strong className="text-[var(--color-primary)] font-semibold">
            {measuredCount}
          </strong>{" "}
          Measured Benchmarks
        </Badge>
        <span className="hidden sm:inline">·</span>
        <span className="text-[11px] text-[var(--color-muted-foreground)]">
          Connected to Knowledge Graph (SL-028)
        </span>
      </div>

      <Divider spacing="default" />
    </header>
  );
}
