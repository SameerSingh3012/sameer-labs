/**
 * app/projects/page.tsx
 *
 * Project collection listing page.
 *
 * Route: /projects
 *
 * Responsibilities:
 *   1. Load the processed project collection via the collection layer.
 *   2. Generate page metadata.
 *   3. Render the page header, filter bar, grid, and empty state.
 *
 * All data access goes through the collection layer — never the repository
 * or filesystem directly.
 *
 * Statically rendered at build time (no dynamic data, no user-specific state).
 */

import type { Metadata } from "next";
import { getProjectCollection } from "@/lib/content/project-collection";
import { buildMetadata } from "@/lib/metadata";
import { Container } from "@/components/core/container";
import { Section } from "@/components/core/section";
import { ProjectGrid } from "@/components/project/project-grid";
import { ProjectFilter } from "@/components/project/project-filter";
import { ProjectEmpty } from "@/components/project/project-empty";

// ─── Metadata ─────────────────────────────────────────────────────────────────

export const metadata: Metadata = buildMetadata({
  title: "Projects",
  description:
    "Production engineering case studies covering AI systems, developer tooling, and full-stack architecture.",
  path: "/projects",
});

// ─── Page ─────────────────────────────────────────────────────────────────────

/**
 * Renders the full project listing page.
 *
 * Layout:
 *   - Page heading section (title, subtitle, count)
 *   - Filter bar (UI-only in this ticket)
 *   - Project grid or empty state
 *
 * @returns A statically-rendered server component.
 */
export default async function ProjectsPage() {
  const { projects, availableTags, total, featuredCount } =
    await getProjectCollection();

  return (
    <>
      {/* ── Page header ──────────────────────────────────────────────────── */}
      <Section spacing="sm" as="div">
        <Container>
          <div className="border-b border-[var(--color-border)] pb-10">
            <p className="mb-3 text-xs font-mono uppercase tracking-widest text-[var(--color-muted-foreground)]">
              Engineering Case Studies
            </p>
            <h1 className="mb-3 font-semibold leading-tight tracking-tight text-[var(--color-foreground)]">
              Projects
            </h1>
            <p className="max-w-xl text-[var(--color-muted-foreground)]">
              Production-grade engineering work — the problems, the decisions,
              and the measured outcomes.
            </p>

            {/* Counts row */}
            {total > 0 && (
              <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[var(--color-muted-foreground)]">
                <span>
                  <span className="font-medium tabular-nums text-[var(--color-foreground)]">
                    {total}
                  </span>{" "}
                  {total === 1 ? "project" : "projects"}
                </span>
                {featuredCount > 0 && (
                  <span>
                    <span className="font-medium tabular-nums text-[var(--color-foreground)]">
                      {featuredCount}
                    </span>{" "}
                    featured
                  </span>
                )}
              </div>
            )}
          </div>
        </Container>
      </Section>

      {/* ── Collection ───────────────────────────────────────────────────── */}
      <Section spacing="default">
        <Container>
          {/* Filter bar — UI only in Ticket 3.2 */}
          {availableTags.length > 0 && (
            <ProjectFilter availableTags={availableTags} totalCount={total} />
          )}

          {/* Grid or empty state */}
          {projects.length > 0 ? (
            <ProjectGrid projects={projects} />
          ) : (
            <ProjectEmpty />
          )}
        </Container>
      </Section>
    </>
  );
}
