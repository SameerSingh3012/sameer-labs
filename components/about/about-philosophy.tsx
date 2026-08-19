/**
 * components/about/about-philosophy.tsx
 *
 * Section detailing why Sameer Labs exists and how it approaches systems engineering.
 *
 * Server Component.
 */

import { laboratoryPhilosophy } from "@/config/about";

export function AboutPhilosophy() {
  return (
    <section aria-labelledby="philosophy-heading" className="mb-14 sm:mb-18">
      <div className="mb-6">
        <p className="font-mono text-[10px] uppercase tracking-widest text-[var(--color-muted-foreground)]">
          Foundational Ethos
        </p>
        <h2
          id="philosophy-heading"
          className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--color-foreground)]"
        >
          Engineering as Empirical Inquiry
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {/* Why It Exists */}
        <div className="flex flex-col justify-between rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-card)] p-6 sm:p-7 shadow-sm">
          <div>
            <div className="mb-3 flex items-center gap-2">
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-[var(--color-primary)]">
                Why Sameer Labs Exists
              </span>
            </div>
            <p className="text-sm leading-relaxed text-[var(--color-muted-foreground)]">
              {laboratoryPhilosophy.whyItExists}
            </p>
          </div>
        </div>

        {/* How It Thinks */}
        <div className="flex flex-col justify-between rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-card)] p-6 sm:p-7 shadow-sm">
          <div>
            <div className="mb-3 flex items-center gap-2">
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-[var(--color-stage-discover)]">
                How Sameer Labs Thinks
              </span>
            </div>
            <p className="text-sm leading-relaxed text-[var(--color-muted-foreground)]">
              {laboratoryPhilosophy.howItThinks}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
