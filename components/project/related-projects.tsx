/**
 * components/project/related-projects.tsx
 *
 * Renders cross-links to related projects in the detail page sidebar.
 *
 * Sourced from `ProjectFrontmatter.relatedProjects[]`.
 * Each entry carries a slug, title, and optional one-line description —
 * stored in frontmatter to avoid a second repository lookup at render time.
 * Renders nothing when the array is absent or empty.
 *
 * Server Component — no client JS required.
 */

import Link from "next/link";
import type { RelatedProjectRef } from "@/types";
import { cn } from "@/lib/utils";

// ─── Inline SVG ───────────────────────────────────────────────────────────────

function ArrowRightIcon() {
  return (
    <svg
      aria-hidden="true"
      width="12"
      height="12"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="flex-shrink-0 transition-transform group-hover:translate-x-0.5"
    >
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  );
}

// ─── Types ────────────────────────────────────────────────────────────────────

interface RelatedProjectsProps {
  projects: RelatedProjectRef[];
  className?: string;
}

// ─── Component ────────────────────────────────────────────────────────────────

/**
 * Sidebar widget listing related project cross-links.
 *
 * Renders as a compact vertical list of linked project titles with optional
 * one-line descriptions. Intended for the sidebar of the case study layout.
 *
 * @param props.projects  - Related project references from frontmatter.
 * @param props.className - Optional additional class names.
 */
export function RelatedProjects({ projects, className }: RelatedProjectsProps) {
  if (projects.length === 0) return null;

  return (
    <aside
      aria-labelledby="related-projects-heading"
      className={cn(
        "rounded-[var(--radius-lg)] border border-[var(--color-border)] p-5",
        className,
      )}
    >
      <h2
        id="related-projects-heading"
        className="mb-4 text-xs font-mono font-medium uppercase tracking-widest text-[var(--color-muted-foreground)]"
      >
        Related Projects
      </h2>

      <ul className="flex flex-col gap-3" aria-label="Related project links">
        {projects.map((project) => (
          <li key={project.slug}>
            <Link
              href={`/projects/${project.slug}`}
              className={cn(
                "group flex items-start justify-between gap-2",
                "rounded-[var(--radius-sm)]",
                "transition-colors",
                "focus-visible:outline-none focus-visible:ring-2",
                "focus-visible:ring-[var(--color-foreground)] focus-visible:ring-offset-1",
              )}
            >
              <div className="flex flex-col gap-0.5">
                <span className="text-sm font-medium text-[var(--color-foreground)] group-hover:underline underline-offset-2">
                  {project.title}
                </span>
                {project.description && (
                  <span className="text-xs leading-relaxed text-[var(--color-muted-foreground)]">
                    {project.description}
                  </span>
                )}
              </div>
              <ArrowRightIcon />
            </Link>
          </li>
        ))}
      </ul>
    </aside>
  );
}
