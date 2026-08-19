/**
 * lib/content/repository.ts
 *
 * The repository layer is the ONLY public gateway for retrieving content.
 * No page, component, or service should import from filesystem.ts or parser.ts
 * directly — all content access must go through this module.
 *
 * Responsibilities:
 *   - Compose filesystem enumeration with parsing.
 *   - Return fully typed, validated content objects.
 *   - Sort collections by publishedAt descending (most recent first) by default.
 *   - Provide both list (getAll*) and single-item (get*BySlug) access patterns.
 *
 * This module runs exclusively on the server. It must never be imported
 * into Client Components.
 *
 * Architecture:
 *   filesystem.ts  ← reads disk, enumerates slugs, returns raw strings
 *       ↓
 *   parser.ts      ← validates frontmatter, returns typed ParsedContent<T>
 *       ↓
 *   repository.ts  ← composes the above, exposes the public API
 *       ↓
 *   service / page ← consumes typed content, never touches the layers below
 */

import type {
  BlogFrontmatter,
  ProjectFrontmatter,
  ArchitectureFrontmatter,
  LabFrontmatter,
} from "@/types";
import { getSlugsForCollection, readContentFile } from "./filesystem";
import type { ParsedContent, SimpleFrontmatter } from "./parser";
import {
  parseBlogPost,
  parseProject,
  parseArchitectureDoc,
  parseLabExperiment,
  parseSimpleContent,
} from "./parser";

// ─── Internal helpers ──────────────────────────────────────────────────────────

/**
 * Sorts an array of parsed content items by `publishedAt` descending.
 * Items with a more recent date appear first.
 *
 * @param items - Array of ParsedContent to sort.
 */
function sortByDateDesc<T extends { publishedAt: string }>(
  items: ParsedContent<T>[],
): ParsedContent<T>[] {
  return [...items].sort(
    (a, b) =>
      new Date(b.frontmatter.publishedAt).getTime() -
      new Date(a.frontmatter.publishedAt).getTime(),
  );
}

/**
 * Generic helper that fetches and parses all items in a collection.
 * Handles missing-file errors gracefully by skipping the item and logging
 * a warning, so a single malformed file does not break the entire list.
 *
 * @param collection - The collection name passed to filesystem utilities.
 * @param parseFn    - The parser function for this content type.
 */
async function getAllInCollection<T>(
  collection: Parameters<typeof getSlugsForCollection>[0],
  parseFn: (rawContent: string, slug: string) => ParsedContent<T>,
): Promise<ParsedContent<T>[]> {
  const slugs = await getSlugsForCollection(collection);

  const results = await Promise.allSettled(
    slugs.map(async (slug) => {
      const raw = readContentFile(collection, slug);
      return parseFn(raw, slug);
    }),
  );

  const items: ParsedContent<T>[] = [];

  for (const result of results) {
    if (result.status === "fulfilled") {
      items.push(result.value);
    } else {
      // Log the error without crashing the build or the page.
      console.warn(
        `[repository] Failed to parse content item: ${result.reason instanceof Error ? result.reason.message : String(result.reason)}`,
      );
    }
  }

  return items;
}

/**
 * Generic helper that fetches and parses a single item by slug.
 * Returns null when the slug does not correspond to an existing file,
 * so callers can render a 404 without throwing.
 *
 * @param collection - The collection name passed to filesystem utilities.
 * @param slug       - The slug of the item to retrieve.
 * @param parseFn    - The parser function for this content type.
 */
function getOneBySlug<T>(
  collection: Parameters<typeof readContentFile>[0],
  slug: string,
  parseFn: (rawContent: string, slug: string) => ParsedContent<T>,
): ParsedContent<T> | null {
  try {
    const raw = readContentFile(collection, slug);
    return parseFn(raw, slug);
  } catch {
    return null;
  }
}

// ─── Blog posts ────────────────────────────────────────────────────────────────

/**
 * Returns all published blog posts, sorted by publishedAt descending.
 *
 * @example
 * const posts = await getAllPosts();
 * // posts[0] is the most recent post
 */
export async function getAllPosts(): Promise<ParsedContent<BlogFrontmatter>[]> {
  const items = await getAllInCollection("posts", parseBlogPost);
  return sortByDateDesc(items);
}

/**
 * Returns a single blog post by its slug, or null if not found.
 *
 * @param slug - The post slug (filename without `.mdx`).
 *
 * @example
 * const post = getPostBySlug("building-a-design-system");
 * if (!post) notFound();
 */
export function getPostBySlug(
  slug: string,
): ParsedContent<BlogFrontmatter> | null {
  return getOneBySlug("posts", slug, parseBlogPost);
}

// ─── Projects ──────────────────────────────────────────────────────────────────

/**
 * Returns all projects, sorted by publishedAt descending.
 *
 * @example
 * const projects = await getAllProjects();
 */
export async function getAllProjects(): Promise<
  ParsedContent<ProjectFrontmatter>[]
> {
  const items = await getAllInCollection("projects", parseProject);
  return sortByDateDesc(items);
}

/**
 * Returns a single project by its slug, or null if not found.
 *
 * @param slug - The project slug (filename without `.mdx`).
 *
 * @example
 * const project = getProjectBySlug("sameer-labs");
 * if (!project) notFound();
 */
export function getProjectBySlug(
  slug: string,
): ParsedContent<ProjectFrontmatter> | null {
  return getOneBySlug("projects", slug, parseProject);
}

// ─── Architecture docs ────────────────────────────────────────────────────────

/**
 * Returns all architecture documentation entries, sorted by publishedAt descending.
 *
 * @example
 * const docs = await getArchitectureDocs();
 */
export async function getArchitectureDocs(): Promise<
  ParsedContent<ArchitectureFrontmatter>[]
> {
  const items = await getAllInCollection("architecture", parseArchitectureDoc);
  return sortByDateDesc(items);
}

/**
 * Returns a single architecture doc by its slug, or null if not found.
 *
 * @param slug - The architecture doc slug (filename without `.mdx`).
 */
export function getArchitectureDocBySlug(
  slug: string,
): ParsedContent<ArchitectureFrontmatter> | null {
  return getOneBySlug("architecture", slug, parseArchitectureDoc);
}

// ─── Lab experiments ──────────────────────────────────────────────────────────

/**
 * Returns all lab experiments, sorted by publishedAt descending.
 *
 * @example
 * const experiments = await getLabExperiments();
 */
export async function getLabExperiments(): Promise<
  ParsedContent<LabFrontmatter>[]
> {
  const items = await getAllInCollection("lab", parseLabExperiment);
  return sortByDateDesc(items);
}

/**
 * Returns a single lab experiment by its slug, or null if not found.
 *
 * @param slug - The experiment slug (filename without `.mdx`).
 */
export function getLabExperimentBySlug(
  slug: string,
): ParsedContent<LabFrontmatter> | null {
  return getOneBySlug("lab", slug, parseLabExperiment);
}

// ─── Notes ────────────────────────────────────────────────────────────────────

/**
 * Returns all notes, sorted by publishedAt descending.
 * Notes use the simplified frontmatter schema (title, description,
 * publishedAt, tags).
 *
 * @example
 * const notes = await getNotes();
 */
export async function getNotes(): Promise<ParsedContent<SimpleFrontmatter>[]> {
  const items = await getAllInCollection("notes", parseSimpleContent);
  return sortByDateDesc(items);
}

/**
 * Returns a single note by its slug, or null if not found.
 *
 * @param slug - The note slug (filename without `.mdx`).
 */
export function getNoteBySlug(
  slug: string,
): ParsedContent<SimpleFrontmatter> | null {
  return getOneBySlug("notes", slug, parseSimpleContent);
}

// ─── Snippets ─────────────────────────────────────────────────────────────────

/**
 * Returns all code snippets, sorted by publishedAt descending.
 * Snippets use the simplified frontmatter schema.
 *
 * @example
 * const snippets = await getSnippets();
 */
export async function getSnippets(): Promise<
  ParsedContent<SimpleFrontmatter>[]
> {
  const items = await getAllInCollection("snippets", parseSimpleContent);
  return sortByDateDesc(items);
}

/**
 * Returns a single snippet by its slug, or null if not found.
 *
 * @param slug - The snippet slug (filename without `.mdx`).
 */
export function getSnippetBySlug(
  slug: string,
): ParsedContent<SimpleFrontmatter> | null {
  return getOneBySlug("snippets", slug, parseSimpleContent);
}

// ─── Research ─────────────────────────────────────────────────────────────────

import type { ResearchFrontmatter } from "@/types";
import { parseResearch } from "./parser";

/**
 * Returns all research entries, sorted by `updated` descending.
 *
 * @example
 * const entries = await getAllResearch();
 */
export async function getAllResearch(): Promise<
  ParsedContent<ResearchFrontmatter>[]
> {
  const items = await getAllInCollection("research", parseResearch);
  // Sort by `updated` field (research uses `updated`, not `publishedAt`)
  return [...items].sort(
    (a, b) =>
      new Date(b.frontmatter.updated).getTime() -
      new Date(a.frontmatter.updated).getTime(),
  );
}

/**
 * Returns a single research entry by its slug, or null if not found.
 *
 * @param slug - The research slug (filename without `.mdx`).
 */
export function getResearchBySlug(
  slug: string,
): ParsedContent<ResearchFrontmatter> | null {
  return getOneBySlug("research", slug, parseResearch);
}
