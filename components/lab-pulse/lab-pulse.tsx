/**
 * components/lab-pulse/lab-pulse.tsx
 *
 * LabPulse — the active engineering experiments section on the Homepage.
 *
 * Positioned immediately after ResearchFeed, before FeaturedProjectsSection.
 * Together they form the "what's active in the lab" narrative block at the
 * top of the homepage.
 *
 * Server Component root. Reads entries from config/lab.ts and renders
 * the section header + passes entries to LabTimeline (client) for the
 * animated reveal.
 *
 * Returns null when labEntries is empty — the section gracefully disappears
 * rather than rendering an empty shell.
 *
 * Layout:
 *   Section header  — eyebrow + h2 + description
 *   Divider         — visual separator (Divider core component)
 *   LabTimeline     — client-animated staggered list
 *
 * Design tokens consumed (via CSS custom properties):
 *   `--color-foreground`       — heading text
 *   `--color-muted-foreground` — eyebrow, description, body text
 *   `--color-border`           — Divider, connector lines
 */

import { labEntries } from "@/config/lab";
import { Section } from "@/components/core/section";
import { Container } from "@/components/core/container";
import { Divider } from "@/components/core/divider";
import { LabTimeline } from "./lab-timeline";

// ─── Component ────────────────────────────────────────────────────────────────

/**
 * Renders the Lab Pulse section.
 *
 * Server-rendered header + client-animated timeline.
 * The section is a landmark region labelled by its h2.
 */
export function LabPulse() {
  if (labEntries.length === 0) return null;

  return (
    <Section
      spacing="default"
      background="default"
      aria-labelledby="lab-pulse-heading"
    >
      <Container>
        {/* ── Section header ───────────────────────────────────────────── */}
        <div className="mb-12">
          {/* Eyebrow — decorative label, aria-hidden */}
          <p
            aria-hidden="true"
            className={[
              "mb-3 font-mono text-[10px] uppercase tracking-[0.25em]",
              "text-[var(--color-muted-foreground)]",
            ].join(" ")}
          >
            Engineering Lab
          </p>

          {/* Section heading */}
          <h2
            id="lab-pulse-heading"
            className={[
              "mb-3 font-semibold leading-tight tracking-tight",
              "text-[clamp(1.5rem,3vw,2.25rem)]",
              "text-[var(--color-foreground)]",
            ].join(" ")}
          >
            Lab Pulse
          </h2>

          {/* Section description */}
          <p
            className={[
              "max-w-lg text-sm leading-relaxed",
              "text-[var(--color-muted-foreground)]",
            ].join(" ")}
          >
            Active experiments from the engineering lab. Each entry is a live
            exploration — built, iterated, and documented in the open.
          </p>

          <Divider spacing="lg" />
        </div>

        {/* ── Animated timeline ─────────────────────────────────────────── */}
        <LabTimeline entries={labEntries} />
      </Container>
    </Section>
  );
}
