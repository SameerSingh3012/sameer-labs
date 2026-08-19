/**
 * components/home/philosophy-section.tsx
 *
 * Displays the engineering philosophy pillars on the homepage.
 *
 * Data sourced from `config/homepage.ts`.
 * Each pillar has a title and a 2–3 sentence body.
 *
 * Server Component — no client JS required.
 */

import { philosophyPillars } from "@/config/homepage";
import { Container } from "@/components/core/container";
import { Section } from "@/components/core/section";
import { Divider } from "@/components/core/divider";

// ─── Component ────────────────────────────────────────────────────────────────

/**
 * Renders the Philosophy section of the homepage.
 *
 * Pillars are laid out as a vertical stack with separators between them
 * on mobile, and as a 2-column grid on `md` and above.
 */
export function PhilosophySection() {
  return (
    <Section spacing="default" background="muted">
      <Container>
        {/* Section header */}
        <div className="mb-10">
          <p className="mb-2 text-xs font-mono uppercase tracking-widest text-[var(--color-muted-foreground)]">
            How I Work
          </p>
          <h2 className="font-semibold leading-tight tracking-tight text-[var(--color-foreground)]">
            Engineering Philosophy
          </h2>
        </div>

        {/* Pillars */}
        <div className="grid grid-cols-1 gap-0 md:grid-cols-2 md:gap-px md:bg-[var(--color-border)]">
          {philosophyPillars.map((pillar, index) => (
            <div
              key={pillar.title}
              className="flex flex-col gap-3 bg-[var(--color-muted)] p-6 md:p-8"
            >
              <h3 className="text-base font-semibold leading-snug text-[var(--color-foreground)]">
                {pillar.title}
              </h3>
              <p className="text-sm leading-relaxed text-[var(--color-muted-foreground)]">
                {pillar.body}
              </p>
              {/* Mobile-only separator between items */}
              {index < philosophyPillars.length - 1 && (
                <Divider className="mt-3 md:hidden" />
              )}
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
