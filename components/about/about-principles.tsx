/**
 * components/about/about-principles.tsx
 *
 * Section presenting the foundational engineering principles of Sameer Labs.
 *
 * Server Component.
 */

import { engineeringPrinciples } from "@/config/about";

export function AboutPrinciples() {
  return (
    <section aria-labelledby="principles-heading" className="mb-14 sm:mb-18">
      <div className="mb-6 border-b border-[var(--color-border)] pb-4">
        <p className="font-mono text-[10px] uppercase tracking-widest text-[var(--color-muted-foreground)]">
          Architectural Invariants
        </p>
        <h2
          id="principles-heading"
          className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--color-foreground)]"
        >
          Core Engineering Principles
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {engineeringPrinciples.map((principle) => (
          <article
            key={principle.id}
            aria-labelledby={`principle-title-${principle.id}`}
            className="flex flex-col justify-between rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-card)] p-6 sm:p-7 shadow-sm"
          >
            <div>
              {/* Number and Title */}
              <div className="mb-3 flex items-center justify-between font-mono text-xs">
                <span className="font-bold text-[var(--color-primary)]">
                  Principle {principle.number}
                </span>
              </div>

              <h3
                id={`principle-title-${principle.id}`}
                className="text-lg font-bold tracking-tight text-[var(--color-foreground)]"
              >
                {principle.title}
              </h3>

              {/* Thesis Callout */}
              <div className="my-3.5 rounded-[var(--radius-sm)] border border-[var(--color-border)] bg-[var(--color-background)] p-3 font-mono text-xs text-[var(--color-foreground)]">
                &ldquo;{principle.thesis}&rdquo;
              </div>

              {/* Description */}
              <p className="text-sm leading-relaxed text-[var(--color-muted-foreground)]">
                {principle.description}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
