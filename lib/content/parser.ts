/**
 * lib/content/parser.ts
 *
 * Parses raw MDX file contents into validated, typed frontmatter and body.
 *
 * Responsibilities:
 *   - Extract frontmatter from raw MDX strings using gray-matter.
 *   - Validate frontmatter against Zod schemas.
 *   - Return a typed { frontmatter, body } structure.
 *   - Throw a descriptive error when validation fails.
 *
 * This module does NOT read from the filesystem. It accepts raw strings
 * from filesystem.ts and returns typed data to repository.ts.
 */

import matter from "gray-matter";
import { z } from "zod";
import type {
  BlogFrontmatter,
  ProjectFrontmatter,
  ArchitectureFrontmatter,
  LabFrontmatter,
  ResearchFrontmatter,
} from "@/types";

// ─── Parsed content type ───────────────────────────────────────────────────────

/**
 * The result of parsing a single MDX file.
 * `frontmatter` is the validated, typed metadata.
 * `body` is the raw MDX string with the frontmatter block removed.
 */
export interface ParsedContent<T> {
  frontmatter: T;
  body: string;
}

// ─── Shared sub-schemas ────────────────────────────────────────────────────────

const coverImageSchema = z.object({
  src: z.string().min(1),
  alt: z.string().min(1),
  width: z.number().int().positive(),
  height: z.number().int().positive(),
});

const isoDateString = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}/, "Expected ISO date string (YYYY-MM-DD)");

// ─── Per-collection schemas ────────────────────────────────────────────────────

const blogFrontmatterSchema = z.object({
  slug: z.string().min(1),
  title: z.string().min(1),
  description: z.string().min(1),
  publishedAt: isoDateString,
  updatedAt: isoDateString.optional(),
  tags: z.array(z.string()).default([]),
  coverImage: coverImageSchema.optional(),
  featured: z.boolean().default(false),
  draft: z.boolean().default(false),
  lifecycleStage: z
    .enum([
      "observe",
      "question",
      "experiment",
      "discover",
      "engineer",
      "evolve",
    ])
    .optional(),
  relatedSystems: z.array(z.string()).default([]),
  relatedResearch: z.array(z.string()).default([]),
  relatedProjectSlugs: z.array(z.string()).optional(),
  relatedPostSlugs: z.array(z.string()).optional(),
});

const projectFrontmatterSchema = z.object({
  slug: z.string().min(1),
  title: z.string().min(1),
  description: z.string().min(1),
  status: z.enum(["live", "archived", "in-progress"]),
  publishedAt: isoDateString,
  updatedAt: isoDateString.optional(),
  tags: z.array(z.string()).default([]),
  primaryTag: z.string().min(1),
  coverImage: coverImageSchema,
  liveUrl: z.string().url().optional(),
  repoUrl: z.string().url().optional(),
  featured: z.boolean().default(false),
  draft: z.boolean().default(false),
  architectureSlug: z.string().optional(),
  relatedPostSlugs: z.array(z.string()).optional(),

  // ── Case study structured fields ──────────────────────────────────────────

  metrics: z
    .array(
      z.object({
        value: z.string().min(1),
        label: z.string().min(1),
        description: z.string().optional(),
      }),
    )
    .optional(),

  technicalDecisions: z
    .array(
      z.object({
        title: z.string().min(1),
        rationale: z.string().min(1),
        alternative: z.string().optional(),
      }),
    )
    .optional(),

  screenshots: z
    .array(
      z.object({
        src: z.string().min(1),
        alt: z.string().min(1),
        width: z.number().int().positive(),
        height: z.number().int().positive(),
      }),
    )
    .optional(),

  lessonsLearned: z
    .array(
      z.object({
        title: z.string().min(1),
        body: z.string().min(1),
      }),
    )
    .optional(),

  futureWork: z
    .array(
      z.object({
        title: z.string().min(1),
        description: z.string().optional(),
      }),
    )
    .optional(),

  relatedProjects: z
    .array(
      z.object({
        slug: z.string().min(1),
        title: z.string().min(1),
        description: z.string().optional(),
      }),
    )
    .optional(),
});

const architectureFrontmatterSchema = z.object({
  slug: z.string().min(1),
  title: z.string().min(1),
  description: z.string().min(1),
  publishedAt: isoDateString,
  updatedAt: isoDateString.optional(),
  tags: z.array(z.string()).default([]),
  projectSlug: z.string().optional(),
  diagramCount: z.number().int().nonnegative().default(0),
});

/**
 * Schema for Lab experiment frontmatter.
 * Notes and snippets share a simplified schema.
 */
const labFrontmatterSchema = z.object({
  slug: z.string().min(1),
  title: z.string().min(1),
  description: z.string().min(1),
  publishedAt: isoDateString,
  tags: z.array(z.string()).default([]),
  status: z.enum(["active", "archived"]),
  hasInteractiveDemo: z.boolean().default(false),
});

/** Simplified schema for Notes and Snippets collections. */
const simpleFrontmatterSchema = z.object({
  slug: z.string().min(1),
  title: z.string().min(1),
  description: z.string().min(1),
  publishedAt: isoDateString,
  updatedAt: isoDateString.optional(),
  tags: z.array(z.string()).default([]),
});

export type SimpleFrontmatter = z.infer<typeof simpleFrontmatterSchema>;

// ─── Generic parser ────────────────────────────────────────────────────────────

/**
 * Parses a raw MDX string against a Zod schema.
 * Injects the slug into the parsed data so frontmatter files do not need
 * to repeat the slug — the filename is the canonical source of truth.
 *
 * @param rawContent - The full contents of an MDX file, including frontmatter.
 * @param slug       - The slug derived from the filename.
 * @param schema     - The Zod schema to validate the frontmatter data against.
 *
 * @throws {Error} When frontmatter validation fails. Includes the Zod
 *   error path and message for easy debugging.
 */
function parseContent<TSchema extends z.ZodTypeAny>(
  rawContent: string,
  slug: string,
  schema: TSchema,
): ParsedContent<z.infer<TSchema>> {
  const { data, content: body } = matter(rawContent);

  // Inject slug from the filename — the file is the authoritative source.
  const dataWithSlug = { ...data, slug };

  const result = schema.safeParse(dataWithSlug);

  if (!result.success) {
    const issues = result.error.issues
      .map((issue) => `  ${issue.path.join(".")}: ${issue.message}`)
      .join("\n");
    throw new Error(
      `Frontmatter validation failed for slug "${slug}":\n${issues}`,
    );
  }

  return {
    frontmatter: result.data as z.infer<TSchema>,
    body: body.trim(),
  };
}

// ─── Public parsers ────────────────────────────────────────────────────────────

/**
 * Parses a raw blog post MDX string into validated frontmatter and body.
 *
 * @param rawContent - The full contents of the MDX file.
 * @param slug       - The slug derived from the filename.
 */
export function parseBlogPost(
  rawContent: string,
  slug: string,
): ParsedContent<BlogFrontmatter> {
  return parseContent(rawContent, slug, blogFrontmatterSchema);
}

/**
 * Parses a raw project MDX string into validated frontmatter and body.
 *
 * @param rawContent - The full contents of the MDX file.
 * @param slug       - The slug derived from the filename.
 */
export function parseProject(
  rawContent: string,
  slug: string,
): ParsedContent<ProjectFrontmatter> {
  return parseContent(rawContent, slug, projectFrontmatterSchema);
}

/**
 * Parses a raw architecture note MDX string into validated frontmatter and body.
 *
 * @param rawContent - The full contents of the MDX file.
 * @param slug       - The slug derived from the filename.
 */
export function parseArchitectureDoc(
  rawContent: string,
  slug: string,
): ParsedContent<ArchitectureFrontmatter> {
  return parseContent(rawContent, slug, architectureFrontmatterSchema);
}

/**
 * Parses a raw lab experiment MDX string into validated frontmatter and body.
 *
 * @param rawContent - The full contents of the MDX file.
 * @param slug       - The slug derived from the filename.
 */
export function parseLabExperiment(
  rawContent: string,
  slug: string,
): ParsedContent<LabFrontmatter> {
  return parseContent(rawContent, slug, labFrontmatterSchema);
}

/**
 * Parses a raw note or snippet MDX string into validated frontmatter and body.
 * Notes and snippets share the same simplified schema.
 *
 * @param rawContent - The full contents of the MDX file.
 * @param slug       - The slug derived from the filename.
 */
export function parseSimpleContent(
  rawContent: string,
  slug: string,
): ParsedContent<SimpleFrontmatter> {
  return parseContent(rawContent, slug, simpleFrontmatterSchema);
}

// ─── Research ─────────────────────────────────────────────────────────────────

const researchFrontmatterSchema = z.object({
  slug: z.string().min(1),
  title: z.string().min(1),
  program: z.string().min(1),
  question: z.string().min(1),
  hypothesis: z.string().min(1),
  lifecycleStage: z
    .enum([
      "observe",
      "question",
      "experiment",
      "discover",
      "engineer",
      "evolve",
    ])
    .default("experiment"),
  confidenceState: z
    .enum(["exploring", "emerging", "supported", "validated"])
    .default("exploring"),
  version: z.string().default("v1.0.0"),
  stage: z
    .enum([
      "exploring",
      "hypothesising",
      "investigating",
      "validating",
      "concluded",
    ])
    .optional(),
  status: z.enum(["active", "paused", "archived", "concluded"]),
  confidence: z
    .union([
      z.literal(1),
      z.literal(2),
      z.literal(3),
      z.literal(4),
      z.literal(5),
    ])
    .optional(),
  started: isoDateString,
  updated: isoDateString,
  relatedSystems: z.array(z.string()).default([]),
  relatedResearch: z.array(z.string()).default([]),
  relatedThinking: z.array(z.string()).default([]),
});

/**
 * Parses a raw research MDX string into validated frontmatter and body.
 *
 * @param rawContent - The full contents of the MDX file.
 * @param slug       - The slug derived from the filename.
 */
export function parseResearch(
  rawContent: string,
  slug: string,
): ParsedContent<ResearchFrontmatter> {
  return parseContent(rawContent, slug, researchFrontmatterSchema);
}
