/**
 * lib/research/repository.ts
 *
 * Research-specific query layer.
 *
 * Sits between the content repository (lib/content/repository.ts) and the UI.
 * Applies research-specific business rules: filtering, sorting, and
 * composed queries that the generic content repository cannot know about.
 *
 * Architecture:
 *   lib/content/repository.ts  ← raw parsed entries, no business rules
 *       ↓
 *   lib/research/repository.ts ← this file: filtered, sorted, enriched
 *       ↓
 *   components/research/*      ← consumes typed, ready-to-render data
 *
 * Server-only. Never import into Client Components.
 */

import { getAllResearch, getResearchBySlug } from "@/lib/content/repository";
import type { ParsedContent } from "@/lib/content/parser";
import type { ResearchFrontmatter } from "@/types";
import {
  filterActive,
  filterOpen,
  filterByProgram,
  sortByStageAndDate,
  sortByUpdatedDesc,
  groupByProgram,
} from "./helpers";
import {
  researchPrograms,
  getProgramById,
} from "@/content/research/config/research-programs";

// ─── Re-exports for consumers ─────────────────────────────────────────────────

export type { ParsedContent };
export { researchPrograms, getProgramById };

// ─── Public query API ─────────────────────────────────────────────────────────

/**
 * Returns all research entries, sorted by updated date descending.
 * Includes all statuses and stages.
 *
 * @example
 * const all = await getResearchFeed();
 */
export async function getResearchFeed(): Promise<
  ParsedContent<ResearchFrontmatter>[]
> {
  const all = await getAllResearch();
  return sortByUpdatedDesc(all);
}

/**
 * Returns only currently active research entries, sorted by stage then date.
 * Active = status "active", stage not "concluded".
 *
 * Used for the homepage Research section and the Identity Hero.
 *
 * @example
 * const active = await getActiveResearch();
 */
export async function getActiveResearch(): Promise<
  ParsedContent<ResearchFrontmatter>[]
> {
  const all = await getAllResearch();
  const active = filterActive(filterOpen(all));
  return sortByStageAndDate(active);
}

/**
 * Returns the single most recently updated active research entry.
 * Used for the Identity Hero "Current Investigation" card.
 *
 * Returns null if no active research exists.
 *
 * @example
 * const current = await getCurrentResearch();
 */
export async function getCurrentResearch(): Promise<ParsedContent<ResearchFrontmatter> | null> {
  const active = await getActiveResearch();
  return active[0] ?? null;
}

/**
 * Returns all active research entries grouped by program.
 * Useful for the research program overview page.
 *
 * @example
 * const byProgram = await getResearchByProgram();
 * byProgram.get("ai-systems"); // entries for that program
 */
export async function getResearchByProgram(): Promise<
  Map<string, ParsedContent<ResearchFrontmatter>[]>
> {
  const active = await getActiveResearch();
  return groupByProgram(active);
}

/**
 * Returns all research entries for a specific program, sorted by stage then date.
 *
 * @param programId - The program id to filter by.
 */
export async function getResearchForProgram(
  programId: string,
): Promise<ParsedContent<ResearchFrontmatter>[]> {
  const all = await getAllResearch();
  const filtered = filterByProgram(all, programId);
  return sortByStageAndDate(filtered);
}

/**
 * Returns a single research entry by slug, or null if not found.
 * Wraps the content repository function for consistency.
 *
 * @param slug - The research entry slug.
 */
export { getResearchBySlug };
