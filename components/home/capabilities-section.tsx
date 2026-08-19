/**
 * components/home/capabilities-section.tsx
 *
 * Displays the engineering capability domains in a responsive grid.
 *
 * Data sourced from `config/homepage.ts` — no content pipeline needed.
 * Each capability card shows an index number, title, and description.
 *
 * Server Component — no client JS required.
 */

import { capabilities } from "@/config/homepage";
import { Container } from "@/components/core/container";
import { Section } from "@/components/core/section";

// ─── Component ────────────────────────────────────────────────────────────────

/**
 * Renders the Capabilities section of the homepage.
 *
 * Layout: 1 col (mobile) → 2 col (sm) → 3 col (lg).
 * Each card leads with a monospace index number to create visual rhythm.
 */
export function CapabilitiesSection() {
  return (
    <Section spacing="default">
      <Container>
        {/* Section header */}
        <div className="mb-10">
          <p className="mb-2 text-xs font-mono uppercase tracking-widest text-[var(--color-muted-foreground)]">
            Expertise
          </p>
          <h2 className="font-semibold leading-tight tracking-tight text-[var(--color-foreground)]">
            Capabilities
          </h2>
        </div>

        {/* Capabilities grid */}
        <ul
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
          aria-label="Engineering capabilities"
        >
          {capabilities.map((capability) => (
            <li
              key={capability.index}
              className="flex flex-col gap-3 rounded-[var(--radius-lg)] border border-[var(--color-border)] p-6"
            >
              {/* Index number */}
              <span className="font-mono text-xs font-medium text-[var(--color-muted-foreground)]">
                {capability.index}
              </span>

              {/* Title */}
              <h3 className="text-base font-semibold leading-snug text-[var(--color-foreground)]">
                {capability.title}
              </h3>

              {/* Description */}
              <p className="text-sm leading-relaxed text-[var(--color-muted-foreground)]">
                {capability.description}
              </p>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
