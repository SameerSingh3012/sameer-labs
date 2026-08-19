/**
 * app/research/page.tsx
 *
 * Research Platform Index Route (/research).
 *
 * Server Component — Async RSC.
 * Fetches all research entries and program metadata from the Research collection DAL.
 */

import type { Metadata } from "next";
import { buildMetadata } from "@/lib/metadata";
import { Section } from "@/components/core/section";
import { Container } from "@/components/core/container";
import { getResearchCollection } from "@/lib/content/research-collection";
import { ResearchIndexHeader } from "@/components/research/research-index-header";
import { ResearchEntryCard } from "@/components/research/research-entry-card";

// ─── Metadata ─────────────────────────────────────────────────────────────────

export const metadata: Metadata = buildMetadata({
  title: "Research Platform — Sameer Labs",
  description:
    "Active laboratory inquiries, hypotheses, empirical discoveries, and engineering knowledge.",
  path: "/research",
});

// ─── Page ─────────────────────────────────────────────────────────────────────

export default async function ResearchIndexPage() {
  const collection = await getResearchCollection();
  const { entries, programs, totalEntries } = collection;

  return (
    <Section spacing="default" className="env-ruled">
      <Container>
        <ResearchIndexHeader programs={programs} totalEntries={totalEntries} />

        {entries.length === 0 ? (
          <p className="text-sm text-[var(--color-muted-foreground)]">
            No active research threads published yet.
          </p>
        ) : (
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            {entries.map((item) => (
              <ResearchEntryCard key={item.frontmatter.slug} item={item} />
            ))}
          </div>
        )}
      </Container>
    </Section>
  );
}
