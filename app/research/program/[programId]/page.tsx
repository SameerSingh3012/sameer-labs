/**
 * app/research/program/[programId]/page.tsx
 *
 * Research Program Filter Route (/research/program/[programId]).
 *
 * Server Component — Async RSC with static params generation.
 */

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { buildMetadata } from "@/lib/metadata";
import { Section } from "@/components/core/section";
import { Container } from "@/components/core/container";
import {
  getResearchByProgram,
  getResearchCollection,
  researchPrograms,
} from "@/lib/content/research-collection";
import { ResearchIndexHeader } from "@/components/research/research-index-header";
import { ResearchEntryCard } from "@/components/research/research-entry-card";

// ─── Static Params ────────────────────────────────────────────────────────────

export function generateStaticParams() {
  return researchPrograms.map((p) => ({
    programId: p.id,
  }));
}

// ─── Metadata ─────────────────────────────────────────────────────────────────

interface PageProps {
  params: Promise<{ programId: string }>;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { programId } = await params;
  const { program } = await getResearchByProgram(programId);

  if (!program) {
    return buildMetadata({
      title: "Program Not Found — Sameer Labs",
      path: "/research",
    });
  }

  return buildMetadata({
    title: `${program.name} — Research Platform — Sameer Labs`,
    description: program.description,
    path: `/research/program/${programId}`,
  });
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default async function ResearchProgramPage({ params }: PageProps) {
  const { programId } = await params;
  const { program, entries } = await getResearchByProgram(programId);
  const collection = await getResearchCollection();

  if (!program) {
    notFound();
  }

  return (
    <Section spacing="default">
      <Container>
        <ResearchIndexHeader
          programs={collection.programs}
          activeProgramId={programId}
          totalEntries={collection.totalEntries}
        />

        {/* Program Description Callout */}
        <div className="mb-8 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-muted)]/50 p-6">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--color-foreground)]">
            Program Overview: {program.name}
          </p>
          <p className="mt-2 text-sm leading-relaxed text-[var(--color-muted-foreground)]">
            {program.description}
          </p>
        </div>

        {entries.length === 0 ? (
          <p className="text-sm text-[var(--color-muted-foreground)]">
            No research entries under this program yet.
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
