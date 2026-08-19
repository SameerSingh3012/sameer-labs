/**
 * components/lab/lab-anatomy-section.tsx
 *
 * 4-Stage Empirical Anatomy section for experimental notebooks (/lab/[slug]).
 *
 * Structures the experiment into Objective, Method, Observation, and Result quadrants.
 *
 * Server Component.
 */

import type { LabExperiment } from "@/config/lab";

interface LabAnatomySectionProps {
  experiment: LabExperiment;
}

export function LabAnatomySection({ experiment }: LabAnatomySectionProps) {
  const { objective, method, observation, result } = experiment;

  const sections = [
    {
      id: "anatomy-objective",
      quadrant: "01",
      icon: "🎯",
      title: "Objective & Working Hypothesis",
      subtitle:
        "The engineering question or performance constraint being challenged.",
      content: objective,
      accentBorder: "border-l-[var(--color-primary)]",
    },
    {
      id: "anatomy-method",
      quadrant: "02",
      icon: "⚙️",
      title: "Methodology & Setup",
      subtitle:
        "Experimental design, environment configuration, and execution pipeline.",
      content: method,
      accentBorder: "border-l-[var(--color-stage-question)]",
    },
    {
      id: "anatomy-observation",
      quadrant: "03",
      icon: "📡",
      title: "Observations & Telemetry",
      subtitle:
        "Empirical telemetry, benchmark readings, and edge cases observed.",
      content: observation,
      accentBorder: "border-l-[var(--color-stage-discover)]",
    },
    {
      id: "anatomy-result",
      quadrant: "04",
      icon: "🏁",
      title: "Results & Architectural Impact",
      subtitle:
        "Quantified conclusions, trade-offs, and migration into production systems.",
      content: result,
      accentBorder: "border-l-[var(--color-stage-engineer)]",
    },
  ];

  return (
    <section aria-label="Empirical Experiment Anatomy" className="my-10">
      <div className="mb-6 flex items-center justify-between border-b border-[var(--color-border)] pb-3">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-widest text-[var(--color-muted-foreground)]">
            Empirical Architecture
          </p>
          <h2 className="text-xl font-bold tracking-tight text-[var(--color-foreground)]">
            Experimental Notebook Anatomy
          </h2>
        </div>
        <span className="font-mono text-xs text-[var(--color-muted-foreground)]">
          4-Quadrant Analysis
        </span>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {sections.map((sec) => (
          <article
            key={sec.id}
            aria-labelledby={sec.id}
            className={`flex flex-col justify-between rounded-r-[var(--radius-lg)] rounded-l-none border border-[var(--color-border)] border-l-4 ${sec.accentBorder} bg-[var(--color-card)] p-6 shadow-sm`}
          >
            <div>
              {/* Header */}
              <div className="mb-3 flex items-center justify-between">
                <span className="flex items-center gap-2">
                  <span className="text-base" aria-hidden="true">
                    {sec.icon}
                  </span>
                  <span className="font-mono text-xs font-bold uppercase tracking-wider text-[var(--color-foreground)]">
                    {sec.title}
                  </span>
                </span>
                <span className="font-mono text-xs font-semibold text-[var(--color-muted-foreground)]">
                  {sec.quadrant}
                </span>
              </div>

              {/* Subtitle */}
              <p className="mb-4 text-xs font-mono text-[var(--color-muted-foreground)]">
                {sec.subtitle}
              </p>

              {/* Content */}
              <div className="rounded-[var(--radius-sm)] border border-[var(--color-border)] bg-[var(--color-background)] p-4">
                <p className="text-sm leading-relaxed text-[var(--color-foreground)]">
                  {sec.content}
                </p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
