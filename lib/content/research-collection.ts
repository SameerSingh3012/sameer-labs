/**
 * lib/content/research-collection.ts
 *
 * Collection DAL layer for the Research Platform (SL-026).
 *
 * Serves as the single gateway for retrieving, filtering, and grouping
 * Research Entries and Research Programs.
 */

import { getAllResearch, getResearchBySlug } from "./repository";
import type { ParsedContent } from "./parser";
import type { ResearchFrontmatter, ResearchProgram } from "@/types";
import {
  researchPrograms,
  getProgramById,
} from "@/content/research/config/research-programs";

// ─── Types ────────────────────────────────────────────────────────────────────

export type ResearchItem = ParsedContent<ResearchFrontmatter>;

export interface ResearchCollection {
  /** All published research entries, sorted by updated date descending. */
  entries: ResearchItem[];
  /** All defined research programs. */
  programs: readonly ResearchProgram[];
  /** Total count of research entries. */
  totalEntries: number;
  /** Count of active research threads. */
  activeCount: number;
  /** Map of entries grouped by program ID. */
  byProgram: Record<string, ResearchItem[]>;
}

// ─── Public API ───────────────────────────────────────────────────────────────

/**
 * Returns the complete Research Collection with entries, programs, and metrics.
 */
export async function getResearchCollection(): Promise<ResearchCollection> {
  const entries = await getAllResearch();

  const byProgram: Record<string, ResearchItem[]> = {};
  let activeCount = 0;

  for (const entry of entries) {
    const pId = entry.frontmatter.program;
    if (!byProgram[pId]) {
      byProgram[pId] = [];
    }
    byProgram[pId].push(entry);

    if (entry.frontmatter.status === "active") {
      activeCount++;
    }
  }

  return {
    entries,
    programs: researchPrograms,
    totalEntries: entries.length,
    activeCount,
    byProgram,
  };
}

/**
 * Returns research entries filtered by program ID.
 *
 * @param programId - The research program ID (e.g. "ai-systems").
 */
export async function getResearchByProgram(programId: string): Promise<{
  program: ResearchProgram | undefined;
  entries: ResearchItem[];
}> {
  const program = getProgramById(programId);
  const allEntries = await getAllResearch();
  const filtered = allEntries.filter(
    (item) => item.frontmatter.program === programId,
  );

  return {
    program,
    entries: filtered,
  };
}

export { getResearchBySlug, researchPrograms, getProgramById };
