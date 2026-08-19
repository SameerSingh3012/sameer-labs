/**
 * components/systems/systems-section.tsx
 *
 * SystemsExperienceSection — Chapter II of the Homepage Journey (SL-031).
 *
 * Displays core engineering systems (Astra, PranaQuant, Engineering Drawing Intelligence, MoveEase)
 * formatted with standardized 4-part cards (What, Why, Current State, Explore).
 *
 * Server Component root.
 */

import { systemEntries } from "@/config/systems";
import { Section } from "@/components/core/section";
import { Container } from "@/components/core/container";
import { Divider } from "@/components/core/divider";
import { SystemCard } from "./system-card";

// ─── Component ────────────────────────────────────────────────────────────────

export function SystemsExperienceSection() {
  if (systemEntries.length === 0) return null;

  return (
    <Section
      spacing="default"
      background="muted"
      aria-labelledby="systems-experience-heading"
    >
      <Container>
        {/* Chapter Header */}
        <div className="mb-10">
          <p
            aria-hidden="true"
            className="mb-2 font-mono text-xs uppercase tracking-widest text-[var(--color-muted-foreground)]"
          >
            Chapter II · Systems & Engineering Architecture
          </p>

          <h2
            id="systems-experience-heading"
            className="font-semibold leading-tight tracking-tight text-[var(--color-foreground)] text-[clamp(1.5rem,3vw,2.25rem)]"
          >
            Evolving Engineering Systems
          </h2>

          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--color-muted-foreground)]">
            Production platforms, quantitative engines, and intelligence
            workflow architectures engineered out of continuous laboratory
            research.
          </p>

          <Divider spacing="lg" />
        </div>

        {/* Systems Grid */}
        <div
          className="grid grid-cols-1 gap-6 lg:grid-cols-2"
          role="region"
          aria-label="Engineering Systems List"
        >
          {systemEntries.map((system) => (
            <SystemCard key={system.id} system={system} />
          ))}
        </div>
      </Container>
    </Section>
  );
}
