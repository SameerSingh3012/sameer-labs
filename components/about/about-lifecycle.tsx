/**
 * components/about/about-lifecycle.tsx
 *
 * Section explaining the 6-Stage Research & Engineering Lifecycle.
 *
 * Server Component.
 */

import Link from "next/link";
import { lifecycleStages } from "@/config/about";
import { Badge } from "@/components/core/badge";

export function AboutLifecycle() {
  return (
    <section aria-labelledby="lifecycle-heading" className="mb-14 sm:mb-18">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-3 border-b border-[var(--color-border)] pb-4">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-widest text-[var(--color-muted-foreground)]">
            Continuous Closed-Loop Process
          </p>
          <h2
            id="lifecycle-heading"
            className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--color-foreground)]"
          >
            The 6-Stage Engineering Lifecycle
          </h2>
        </div>
        <p className="font-mono text-xs text-[var(--color-muted-foreground)]">
          Observe → Question → Experiment → Discover → Engineer → Evolve
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {lifecycleStages.map((stage, idx) => (
          <div
            key={stage.stage}
            className="flex flex-col justify-between rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-card)] p-5 sm:p-6 shadow-sm transition-all hover:border-[var(--color-foreground)]"
          >
            <div>
              {/* Header */}
              <div className="mb-3 flex items-center justify-between">
                <div className="flex items-center gap-2 font-mono text-xs">
                  <span className="text-base" aria-hidden="true">
                    {stage.icon}
                  </span>
                  <span className="font-bold uppercase tracking-wider text-[var(--color-foreground)]">
                    {stage.label}
                  </span>
                </div>
                <Badge variant="outline" className="font-mono text-[10px]">
                  0{idx + 1}
                </Badge>
              </div>

              {/* Description */}
              <p className="text-xs leading-relaxed text-[var(--color-muted-foreground)]">
                {stage.description}
              </p>
            </div>

            {/* Destination Link */}
            <div className="mt-5 border-t border-[var(--color-border)] pt-3">
              <Link
                href={stage.destination}
                className="font-mono text-xs font-semibold text-[var(--color-foreground)] hover:text-[var(--color-primary)] focus:outline-none focus-visible:underline"
              >
                {stage.destinationLabel} →
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
