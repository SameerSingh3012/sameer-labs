/**
 * components/project/project-grid.tsx
 *
 * Responsive grid layout for a list of project cards.
 *
 * Renders a 1 → 2 → 3 column grid depending on viewport width.
 * Each item is rendered by the `ProjectCard` component.
 *
 * Accepts the full `ProjectItem` array from the collection layer so the grid
 * has access to the complete frontmatter without prop drilling.
 *
 * Server Component — no client JS required.
 */

import type { ProjectItem } from "@/lib/content/project-collection";
import { ProjectCard } from "./project-card";

// ─── Types ────────────────────────────────────────────────────────────────────

interface ProjectGridProps {
  /** Processed, sorted project items from the collection layer. */
  projects: ProjectItem[];
}

// ─── Component ────────────────────────────────────────────────────────────────

/**
 * Renders a responsive grid of `ProjectCard` components.
 *
 * Layout: 1 column (mobile) → 2 columns (sm) → 3 columns (lg).
 * Uses CSS Grid so items maintain consistent height within each row.
 *
 * @param props.projects - Sorted project items to render.
 */
export function ProjectGrid({ projects }: ProjectGridProps) {
  return (
    <ul
      className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
      aria-label="Projects"
    >
      {projects.map(({ frontmatter }) => (
        <li key={frontmatter.slug}>
          <ProjectCard frontmatter={frontmatter} />
        </li>
      ))}
    </ul>
  );
}
