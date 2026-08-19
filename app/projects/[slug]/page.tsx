/**
 * app/projects/[slug]/page.tsx
 *
 * Dynamic route for individual project case study pages.
 *
 * Route: /projects/[slug]
 * Example: /projects/pdf-extraction-tool
 *
 * Responsibilities:
 *   1. Enumerate all project slugs at build time via generateStaticParams.
 *   2. Load project content from the repository layer.
 *   3. Generate page metadata (title, description, OG) from frontmatter.
 *   4. Compile the MDX body string via lib/content/mdx.ts.
 *   5. Render the full case study layout using section components.
 *
 * Layout:
 *   ProjectHeader (full width)
 *   ├── main column
 *   │     OverviewSection      (MDX prose: overview, solution, architecture, challenges)
 *   │     TechnicalDecisions   (from frontmatter.technicalDecisions)
 *   │     GallerySection       (from frontmatter.screenshots)
 *   │     LessonsSection       (from frontmatter.lessonsLearned)
 *   │     FutureWorkSection    (from frontmatter.futureWork)
 *   │     ProjectNavigation
 *   └── sidebar
 *         ProjectMetrics       (from frontmatter.metrics)
 *         TechStack            (from frontmatter.tags)
 *         RelatedProjects      (from frontmatter.relatedProjects)
 *
 * All data access goes through the repository; this page never touches
 * filesystem.ts or parser.ts directly.
 */

import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getAllProjects, getProjectBySlug } from "@/lib/content/repository";
import { compileMDX } from "@/lib/content/mdx";
import { buildMetadata } from "@/lib/metadata";
import { Container } from "@/components/core/container";
import { Section } from "@/components/core/section";
import { ProjectHeader } from "@/components/project/project-header";
import { TechStack } from "@/components/project/tech-stack";
import { ProjectMetrics } from "@/components/project/project-metrics";
import { ProjectNavigation } from "@/components/project/project-navigation";
import { OverviewSection } from "@/components/project/overview-section";
import { TechnicalDecisions } from "@/components/project/technical-decisions";
import { GallerySection } from "@/components/project/gallery-section";
import { LessonsSection } from "@/components/project/lessons-section";
import { FutureWorkSection } from "@/components/project/future-work-section";
import { RelatedProjects } from "@/components/project/related-projects";
import { ContextualSubgraph } from "@/components/knowledge-graph/contextual-subgraph";

// ─── Static params ────────────────────────────────────────────────────────────

/**
 * Enumerates all project slugs at build time so Next.js can statically
 * generate every case study page.
 */
export async function generateStaticParams() {
  const projects = await getAllProjects();
  return projects.map(({ frontmatter }) => ({ slug: frontmatter.slug }));
}

// ─── Metadata ─────────────────────────────────────────────────────────────────

/**
 * Generates page-level metadata from the project frontmatter.
 * The title template (`%s — Sameer Labs`) is applied by the root layout.
 *
 * @param params - The resolved dynamic route segment.
 */
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return buildMetadata({ title: "Project Not Found", noIndex: true });
  }

  const {
    title,
    description,
    coverImage,
    slug: projectSlug,
  } = project.frontmatter;

  return buildMetadata({
    title,
    description,
    path: `/projects/${projectSlug}`,
    ogImage: coverImage.src,
  });
}

// ─── Page ─────────────────────────────────────────────────────────────────────

/**
 * Project case study page — full engineering case study layout.
 *
 * All structured content (metrics, decisions, gallery, lessons, future work,
 * related projects) is sourced from frontmatter. Narrative prose is sourced
 * from the compiled MDX body.
 *
 * @param params - The dynamic route segment containing the slug.
 */
export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  // ── 1. Load from repository ──────────────────────────────────────────────
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const { frontmatter, body } = project;

  const {
    tags,
    metrics,
    technicalDecisions,
    screenshots,
    lessonsLearned,
    futureWork,
    relatedProjects,
  } = frontmatter;

  // ── 2. Compile MDX body ──────────────────────────────────────────────────
  const { Content } = await compileMDX(body);

  // ── 3. Derive environment class ─────────────────────────────────────────
  // env-blueprint: engineering-drawing-intelligence publication (blueprint grid)
  // env-clean:     all other publications (clean reading surface, no pattern)
  const envClass =
    slug === "engineering-drawing-intelligence" ? "env-blueprint" : "env-clean";

  return (
    <Section spacing="default" className={envClass}>
      <Container size="default">
        {/* ── Page header ───────────────────────────────────────────────── */}
        <ProjectHeader frontmatter={frontmatter} />

        {/* ── Knowledge Graph Subgraph ──────────────────────────────────── */}
        <ContextualSubgraph entityId={slug} />

        {/* ── Body + sidebar grid ───────────────────────────────────────── */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_280px]">
          {/* ── Main column ─────────────────────────────────────────────── */}
          <div className="min-w-0 max-w-3xl">
            {/* MDX prose: overview, solution, architecture, challenges */}
            <OverviewSection Content={Content} />

            {/* Engineering decision records */}
            {technicalDecisions && technicalDecisions.length > 0 && (
              <TechnicalDecisions decisions={technicalDecisions} />
            )}

            {/* Screenshot / diagram gallery */}
            {screenshots && screenshots.length > 0 && (
              <GallerySection screenshots={screenshots} />
            )}

            {/* Lessons learned */}
            {lessonsLearned && lessonsLearned.length > 0 && (
              <LessonsSection lessons={lessonsLearned} />
            )}

            {/* Future work */}
            {futureWork && futureWork.length > 0 && (
              <FutureWorkSection items={futureWork} />
            )}

            {/* Bottom prev/next navigation */}
            <ProjectNavigation />
          </div>

          {/* ── Sidebar ─────────────────────────────────────────────────── */}
          <aside className="flex flex-col gap-6 lg:sticky lg:top-24 lg:self-start">
            {/* Outcome metrics — sourced from frontmatter.metrics */}
            {metrics && metrics.length > 0 && (
              <ProjectMetrics metrics={metrics} />
            )}

            {/* Technology tags */}
            <TechStack tags={tags} />

            {/* Related project cross-links */}
            {relatedProjects && relatedProjects.length > 0 && (
              <RelatedProjects projects={relatedProjects} />
            )}
          </aside>
        </div>
      </Container>
    </Section>
  );
}
