/**
 * components/research-feed/research-feed.tsx
 *
 * ResearchFeed — the living section immediately below the Identity Hero.
 *
 * Server Component root. Reads entries from config/research.ts and renders
 * the section header + passes entries to ResearchTimeline (client) for
 * the animated reveal.
 *
 * Layout:
 *   Section header  — label + heading + description
 *   ResearchTimeline — animated staggered entry list
 *
 * All data sourced from config/research.ts.
 * All design values from CSS custom properties.
 */

import { researchEntries } from "@/config/research";
import { Section } from "@/components/core/section";
import { Container } from "@/components/core/container";
import { Divider } from "@/components/core/divider";
import { ResearchTimeline } from "./research-timeline";

// ─── Component ────────────────────────────────────────────────────────────────

/**
 * Renders the Research Feed section.
 *
 * Server-rendered header + client-animated timeline.
 * The section is a landmark region labelled by its h2.
 */
export function ResearchFeed() {
  if (researchEntries.length === 0) return null;

  return (
    <Section
      spacing="default"
      background="default"
      aria-labelledby="research-feed-heading"
    >
      <Container>
        {/* ── Section header ───────────────────────────────────────────── */}
        <div className="mb-12">
          {/* Eyebrow */}
          <p
            aria-hidden="true"
            className={[
              "mb-3 font-mono text-[10px] uppercase tracking-[0.25em]",
              "text-[var(--color-muted-foreground)]",
            ].join(" ")}
          >
            Active Threads
          </p>

          {/* Heading */}
          <h2
            id="research-feed-heading"
            className={[
              "mb-3 font-semibold leading-tight tracking-tight",
              "text-[clamp(1.5rem,3vw,2.25rem)]",
              "text-[var(--color-foreground)]",
            ].join(" ")}
          >
            Research Feed
          </h2>

          {/* Description */}
          <p
            className={[
              "max-w-lg text-sm leading-relaxed",
              "text-[var(--color-muted-foreground)]",
            ].join(" ")}
          >
            Questions the laboratory is actively investigating. Each thread
            tracks a central question, working hypothesis, and current stage.
          </p>

          <Divider spacing="lg" />
        </div>

        {/* ── Timeline ─────────────────────────────────────────────────── */}
        <ResearchTimeline entries={researchEntries} />
      </Container>
    </Section>
  );
}
