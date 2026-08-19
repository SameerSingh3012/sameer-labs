/**
 * lib/content/project-collection.ts
 *
 * Collection layer for the Projects section.
 *
 * Sits between the repository and the UI. Its single responsibility is
 * applying business rules to the raw repository output:
 *   - Exclude draft projects.
 *   - Sort: featured projects first, then by publishedAt descending.
 *   - Derive the unique set of primary tags for the filter UI.
 *
 * No page or component should import from repository.ts for projects —
 * they should use this module so collection rules are applied consistently.
 *
 * Architecture:
 *   repository.ts  ← returns all ParsedContent<ProjectFrontmatter>[]
 *       ↓
 *   project-collection.ts  ← filters, sorts, derives metadata
 *       ↓
 *   page / component
 */

import { getAllProjects } from "./repository";
import type { ParsedContent } from "./parser";
import type { ProjectFrontmatter } from "@/types";

// ─── Types ────────────────────────────────────────────────────────────────────

/** A parsed project item — alias for readability at the call site. */
export type ProjectItem = ParsedContent<ProjectFrontmatter>;

/** The resolved output of the project collection query. */
export interface ProjectCollection {
  /** All published, sorted projects. */
  projects: ProjectItem[];
  /** Deduplicated list of primaryTag values across the collection. */
  availableTags: string[];
  /** Total count of published projects. */
  total: number;
  /** Count of featured projects. */
  featuredCount: number;
}

// ─── Sorting ──────────────────────────────────────────────────────────────────

/**
 * Sorts projects by: featured first, then publishedAt descending.
 *
 * Featured projects that share the same date retain their relative order
 * from the repository (which is already date-sorted).
 *
 * @param items - Project items to sort.
 */
function sortProjects(items: ProjectItem[]): ProjectItem[] {
  return [...items].sort((a, b) => {
    // Featured always beats non-featured
    if (a.frontmatter.featured !== b.frontmatter.featured) {
      return a.frontmatter.featured ? -1 : 1;
    }
    // Within the same featured tier: newest first
    return (
      new Date(b.frontmatter.publishedAt).getTime() -
      new Date(a.frontmatter.publishedAt).getTime()
    );
  });
}

// ─── Filtering ────────────────────────────────────────────────────────────────

/**
 * Excludes draft projects from the collection.
 * A project is a draft when `frontmatter.draft === true`.
 *
 * @param items - Raw project items from the repository.
 */
function filterPublished(items: ProjectItem[]): ProjectItem[] {
  return items.filter((item) => item.frontmatter.draft !== true);
}

// ─── Tag derivation ───────────────────────────────────────────────────────────

/**
 * Derives the unique, sorted list of `primaryTag` values from the published
 * project collection. Used to populate the filter UI.
 *
 * @param items - Published, sorted project items.
 */
function deriveAvailableTags(items: ProjectItem[]): string[] {
  const seen = new Set<string>();
  for (const item of items) {
    seen.add(item.frontmatter.primaryTag);
  }
  return [...seen].sort((a, b) => a.localeCompare(b));
}

// ─── Public API ───────────────────────────────────────────────────────────────

/**
 * Returns the complete, processed project collection.
 *
 * Applies all business rules in one call:
 *   1. Fetches all projects from the repository.
 *   2. Filters out drafts.
 *   3. Sorts: featured first, then newest by date.
 *   4. Derives available filter tags.
 *
 * @returns A `ProjectCollection` containing the processed project list,
 *   available tags, total count, and featured count.
 *
 * @example
 * ```ts
 * const { projects, availableTags, total } = await getProjectCollection();
 * ```
 */
export async function getProjectCollection(): Promise<ProjectCollection> {
  const raw = await getAllProjects();
  const published = filterPublished(raw);
  const sorted = sortProjects(published);
  const availableTags = deriveAvailableTags(sorted);

  return {
    projects: sorted,
    availableTags,
    total: sorted.length,
    featuredCount: sorted.filter((p) => p.frontmatter.featured).length,
  };
}
