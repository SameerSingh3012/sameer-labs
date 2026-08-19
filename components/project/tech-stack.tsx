/**
 * components/project/tech-stack.tsx
 *
 * Renders the technology stack for a project as a labelled tag cloud.
 *
 * Accepts a flat list of tag strings from the project frontmatter and
 * renders them as `Badge` components in a wrapping flex row.
 *
 * Server Component — no client JS required.
 */

import type { ProjectFrontmatter } from "@/types";
import { Badge } from "@/components/core/badge";

// ─── Types ────────────────────────────────────────────────────────────────────

interface TechStackProps {
  /** Tag strings from the project frontmatter (e.g. ["Python", "FastAPI"]). */
  tags: ProjectFrontmatter["tags"];
  /** Optional section heading. Defaults to "Tech Stack". */
  heading?: string;
}

// ─── Component ────────────────────────────────────────────────────────────────

/**
 * Renders a labelled list of technology tags for a project.
 *
 * Tags are sourced directly from `ProjectFrontmatter.tags` — no separate
 * data source or mapping required. Reusable across any content type that
 * exposes a `tags: string[]` field.
 *
 * @param props.tags    - Technology strings to render.
 * @param props.heading - Optional custom heading label.
 */
export function TechStack({ tags, heading = "Tech Stack" }: TechStackProps) {
  if (tags.length === 0) return null;

  return (
    <aside
      aria-label={heading}
      className="rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-muted)] p-6"
    >
      <h2 className="mb-4 text-xs font-mono font-medium uppercase tracking-widest text-[var(--color-muted-foreground)]">
        {heading}
      </h2>
      <ul className="flex flex-wrap gap-2" aria-label={`${heading} list`}>
        {tags.map((tag) => (
          <li key={tag}>
            <Badge variant="outline">{tag}</Badge>
          </li>
        ))}
      </ul>
    </aside>
  );
}
