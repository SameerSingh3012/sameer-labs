/**
 * lib/content/filesystem.ts
 *
 * Low-level filesystem utilities for the content pipeline.
 * This is the ONLY module that reads from disk. All other content
 * modules must import from here — never call `fs` or `fast-glob` directly.
 *
 * Responsibilities:
 *   - Resolve content directory paths.
 *   - Enumerate MDX files by content type.
 *   - Read raw file contents by slug.
 *
 * This module runs exclusively on the server (Node.js). It must never
 * be imported into Client Components.
 */

import fs from "fs";
import path from "path";
import glob from "fast-glob";

// ─── Constants ────────────────────────────────────────────────────────────────

/** Absolute path to the root content directory. */
const CONTENT_ROOT = path.join(process.cwd(), "content");

/**
 * Maps each content collection name to its directory path relative to
 * CONTENT_ROOT. Centralising this here means adding a new collection
 * requires one change in one place.
 */
const COLLECTION_DIRS = {
  posts: "posts",
  projects: "projects",
  architecture: "architecture",
  lab: "lab",
  notes: "notes",
  snippets: "snippets",
  research: "research",
} as const;

export type CollectionName = keyof typeof COLLECTION_DIRS;

// ─── Path helpers ──────────────────────────────────────────────────────────────

/**
 * Returns the absolute path to a content collection directory.
 *
 * @param collection - The name of the collection.
 */
export function getCollectionDir(collection: CollectionName): string {
  return path.join(CONTENT_ROOT, COLLECTION_DIRS[collection]);
}

/**
 * Returns the absolute path to a specific MDX file within a collection.
 *
 * @param collection - The name of the collection.
 * @param slug       - The slug (filename without extension) of the content item.
 */
export function getContentFilePath(
  collection: CollectionName,
  slug: string,
): string {
  return path.join(getCollectionDir(collection), `${slug}.mdx`);
}

// ─── Enumeration ──────────────────────────────────────────────────────────────

/**
 * Returns all `.mdx` file slugs present in a collection directory.
 * The slug is the filename without the `.mdx` extension.
 *
 * Returns an empty array if the directory does not exist, so callers
 * do not need to guard against missing directories during development.
 *
 * @param collection - The name of the collection to enumerate.
 */
export async function getSlugsForCollection(
  collection: CollectionName,
): Promise<string[]> {
  const dir = getCollectionDir(collection);

  if (!fs.existsSync(dir)) {
    return [];
  }

  const files = await glob("*.mdx", {
    cwd: dir,
    onlyFiles: true,
  });

  return files.map((file) => path.basename(file, ".mdx"));
}

// ─── File reading ──────────────────────────────────────────────────────────────

/**
 * Reads and returns the raw string contents of a single MDX file.
 * Throws a descriptive error if the file does not exist.
 *
 * @param collection - The name of the collection.
 * @param slug       - The slug of the content item to read.
 */
export function readContentFile(
  collection: CollectionName,
  slug: string,
): string {
  const filePath = getContentFilePath(collection, slug);

  if (!fs.existsSync(filePath)) {
    throw new Error(
      `Content file not found: collection="${collection}", slug="${slug}", path="${filePath}"`,
    );
  }

  return fs.readFileSync(filePath, "utf-8");
}
