/**
 * app/research/[slug]/page.tsx
 *
 * Research Entry Detail Route (/research/[slug]).
 *
 * Example: /research/document-uncertainty
 *
 * Async Server Component — statically generates all research pages at build time.
 */

import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getAllResearch, getResearchBySlug } from "@/lib/content/repository";
import { compileMDX } from "@/lib/content/mdx";
import { buildMetadata } from "@/lib/metadata";
import { formatDate } from "@/lib/utils";
import { Container } from "@/components/core/container";
import { Section } from "@/components/core/section";
import { Badge } from "@/components/core/badge";
import { ResearchLifecycleStepper } from "@/components/research/research-lifecycle";
import { ResearchConfidenceBadge } from "@/components/research/research-confidence";
import { ResearchStatus } from "@/components/research-feed/research-status";
import { ContextualSubgraph } from "@/components/knowledge-graph/contextual-subgraph";

// ─── Static Params ────────────────────────────────────────────────────────────

export async function generateStaticParams() {
  const items = await getAllResearch();
  return items.map(({ frontmatter }) => ({ slug: frontmatter.slug }));
}

// ─── Metadata ─────────────────────────────────────────────────────────────────

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const item = getResearchBySlug(slug);

  if (!item) {
    return buildMetadata({
      title: "Research Entry Not Found — Sameer Labs",
      path: "/research",
    });
  }

  const { title, question } = item.frontmatter;

  return buildMetadata({
    title: `${title} — Research Platform — Sameer Labs`,
    description: question,
    path: `/research/${slug}`,
  });
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default async function ResearchDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const item = getResearchBySlug(slug);

  if (!item) {
    notFound();
  }

  const { frontmatter, body } = item;
  const {
    title,
    program,
    question,
    hypothesis,
    lifecycleStage,
    confidenceState,
    version,
    started,
    updated,
    relatedSystems,
    relatedResearch,
  } = frontmatter;

  const { Content } = await compileMDX(body);

  return (
    <Section spacing="default">
      <Container>
        {/* Navigation Breadcrumb */}
        <div className="mb-6 flex items-center gap-2 font-mono text-xs text-[var(--color-muted-foreground)]">
          <Link
            href="/research"
            className="hover:text-[var(--color-foreground)] transition-colors"
          >
            ← Research Index
          </Link>
          <span>/</span>
          <Link
            href={`/research/program/${program}`}
            className="hover:text-[var(--color-foreground)] transition-colors"
          >
            {program}
          </Link>
        </div>

        {/* Hero Header */}
        <header className="mb-10 rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-muted)]/30 p-6 md:p-8">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-[var(--color-border)] pb-4">
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs uppercase tracking-widest text-[var(--color-muted-foreground)]">
                Program: {program}
              </span>
              <span className="font-mono text-xs text-[var(--color-border)]">
                /
              </span>
              <span className="font-mono text-xs font-semibold text-[var(--color-foreground)]">
                {version}
              </span>
            </div>

            <ResearchStatus stage="investigating" className="pt-0" />
          </div>

          {/* Lifecycle Stepper */}
          <div className="mb-6">
            <p className="mb-2 font-mono text-[10px] uppercase tracking-widest text-[var(--color-muted-foreground)]">
              Sameer Labs Lifecycle Stage
            </p>
            <ResearchLifecycleStepper currentStage={lifecycleStage} />
          </div>

          <h1 className="mb-4 text-2xl font-bold tracking-tight text-[var(--color-foreground)] sm:text-3xl md:text-4xl">
            {title}
          </h1>

          {/* Central Question */}
          <div className="mb-4 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-card)] p-4">
            <p className="font-mono text-xs font-bold uppercase tracking-wider text-[var(--color-foreground)] mb-1">
              Central Question
            </p>
            <p className="text-base font-semibold leading-snug text-[var(--color-foreground)]">
              {question}
            </p>
          </div>

          {/* Working Hypothesis */}
          <div className="mb-4">
            <p className="font-mono text-xs font-bold uppercase tracking-wider text-[var(--color-muted-foreground)] mb-1">
              Working Hypothesis
            </p>
            <p className="text-sm leading-relaxed text-[var(--color-muted-foreground)]">
              {hypothesis}
            </p>
          </div>

          {/* Confidence & Timeline Meta */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--color-border)] pt-4 text-xs font-mono">
            <ResearchConfidenceBadge state={confidenceState} />

            <div className="flex items-center gap-4 text-[var(--color-muted-foreground)]">
              <span>
                Started:{" "}
                {formatDate(started, { year: "numeric", month: "short" })}
              </span>
              <span>
                Updated:{" "}
                {formatDate(updated, {
                  year: "numeric",
                  month: "short",
                  day: "numeric",
                })}
              </span>
            </div>
          </div>
        </header>

        {/* Knowledge Graph Subgraph */}
        <ContextualSubgraph entityId={slug} />

        {/* Content Layout Grid */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Main Article Body */}
          <main className="lg:col-span-8">
            <article className="prose prose-neutral dark:prose-invert max-w-none text-sm leading-relaxed">
              <Content />
            </article>
          </main>

          {/* Sidebar */}
          <aside className="flex flex-col gap-6 lg:col-span-4">
            {/* Related Systems */}
            {relatedSystems.length > 0 && (
              <div className="rounded-[var(--radius-md)] border border-[var(--color-border)] p-5">
                <h3 className="mb-3 font-mono text-xs uppercase tracking-widest text-[var(--color-muted-foreground)]">
                  Related Systems
                </h3>
                <ul className="flex flex-wrap gap-1.5">
                  {relatedSystems.map((sys) => (
                    <li key={sys}>
                      <Badge variant="muted" className="font-mono text-xs">
                        {sys}
                      </Badge>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Related Research Cross Links */}
            {relatedResearch.length > 0 && (
              <div className="rounded-[var(--radius-md)] border border-[var(--color-border)] p-5">
                <h3 className="mb-3 font-mono text-xs uppercase tracking-widest text-[var(--color-muted-foreground)]">
                  Related Research
                </h3>
                <ul className="flex flex-col gap-2">
                  {relatedResearch.map((refSlug) => (
                    <li key={refSlug}>
                      <Link
                        href={`/research/${refSlug}`}
                        className="font-mono text-xs text-[var(--color-foreground)] hover:underline flex items-center gap-1"
                      >
                        → <span className="underline">{refSlug}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </aside>
        </div>
      </Container>
    </Section>
  );
}
