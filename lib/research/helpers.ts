/**
 * lib/research/helpers.ts
 *
 * Pure helper functions for the research data layer.
 *
 * No filesystem access, no Zod validation — operates only on already-parsed
 * `ResearchFrontmatter` objects. Keeps business logic out of components
 * and the repository layer.
 *
 * All functions are pure (no side effects) and synchronous.
 */

import type {
  ResearchFrontmatter,
  ResearchStage,
  ResearchConfidence,
} from "@/types";
import type { ParsedContent } from "@/lib/content/parser";

// ─── Stage helpers ────────────────────────────────────────────────────────────

/**
 * Display label for each research stage.
 */
export const STAGE_LABELS: Record<ResearchStage, string> = {
  exploring: "Exploring",
  hypothesising: "Hypothesising",
  investigating: "Investigating",
  validating: "Validating",
  concluded: "Concluded",
} as const;

/**
 * Whether a stage is considered "active" (in-progress, not concluded).
 * Active entries show a pulsing status indicator.
 */
export const STAGE_IS_ACTIVE: Record<ResearchStage, boolean> = {
  exploring: true,
  hypothesising: true,
  investigating: true,
  validating: true,
  concluded: false,
} as const;

/**
 * Numeric order position for sorting stages.
 * Lower = earlier in the progression.
 */
export const STAGE_ORDER: Record<ResearchStage, number> = {
  exploring: 0,
  hypothesising: 1,
  investigating: 2,
  validating: 3,
  concluded: 4,
} as const;

// ─── Confidence helpers ───────────────────────────────────────────────────────

/**
 * Human-readable label for each confidence level.
 */
export const CONFIDENCE_LABELS: Record<ResearchConfidence, string> = {
  1: "Speculative",
  2: "Tentative",
  3: "Moderate",
  4: "Strong",
  5: "High",
} as const;

/**
 * Returns a string representation of the confidence level for display.
 * e.g. confidenceDisplay(3) → "3 / 5 — Moderate"
 *
 * @param confidence - Numeric confidence value 1–5.
 */
export function confidenceDisplay(confidence: ResearchConfidence): string {
  return `${confidence} / 5 — ${CONFIDENCE_LABELS[confidence]}`;
}

// ─── Filtering helpers ────────────────────────────────────────────────────────

/**
 * Returns only active research entries (status === "active").
 *
 * @param entries - Array of parsed research entries.
 */
export function filterActive(
  entries: ParsedContent<ResearchFrontmatter>[],
): ParsedContent<ResearchFrontmatter>[] {
  return entries.filter((e) => e.frontmatter.status === "active");
}

/**
 * Returns only entries belonging to a specific program.
 *
 * @param entries   - Array of parsed research entries.
 * @param programId - The program id to filter by.
 */
export function filterByProgram(
  entries: ParsedContent<ResearchFrontmatter>[],
  programId: string,
): ParsedContent<ResearchFrontmatter>[] {
  return entries.filter((e) => e.frontmatter.program === programId);
}

/**
 * Returns only non-concluded entries (stage !== "concluded").
 *
 * @param entries - Array of parsed research entries.
 */
export function filterOpen(
  entries: ParsedContent<ResearchFrontmatter>[],
): ParsedContent<ResearchFrontmatter>[] {
  return entries.filter((e) => e.frontmatter.stage !== "concluded");
}

// ─── Sorting helpers ──────────────────────────────────────────────────────────

/**
 * Sorts entries by `updated` date descending (most recently updated first).
 *
 * @param entries - Array of parsed research entries.
 */
export function sortByUpdatedDesc(
  entries: ParsedContent<ResearchFrontmatter>[],
): ParsedContent<ResearchFrontmatter>[] {
  return [...entries].sort(
    (a, b) =>
      new Date(b.frontmatter.updated).getTime() -
      new Date(a.frontmatter.updated).getTime(),
  );
}

/**
 * Sorts entries by stage progression (active stages first, then by stage order).
 * Within the same stage, sorts by `updated` descending.
 *
 * @param entries - Array of parsed research entries.
 */
export function sortByStageAndDate(
  entries: ParsedContent<ResearchFrontmatter>[],
): ParsedContent<ResearchFrontmatter>[] {
  return [...entries].sort((a, b) => {
    const aStage = a.frontmatter.stage ?? "investigating";
    const bStage = b.frontmatter.stage ?? "investigating";

    const aActive = STAGE_IS_ACTIVE[aStage] ? 0 : 1;
    const bActive = STAGE_IS_ACTIVE[bStage] ? 0 : 1;
    if (aActive !== bActive) return aActive - bActive;

    const stageDiff = STAGE_ORDER[aStage] - STAGE_ORDER[bStage];
    if (stageDiff !== 0) return stageDiff;

    return (
      new Date(b.frontmatter.updated).getTime() -
      new Date(a.frontmatter.updated).getTime()
    );
  });
}

// ─── Grouping helpers ─────────────────────────────────────────────────────────

/**
 * Groups entries by their `program` field.
 * Returns a Map from programId to the entries in that program.
 *
 * @param entries - Array of parsed research entries.
 */
export function groupByProgram(
  entries: ParsedContent<ResearchFrontmatter>[],
): Map<string, ParsedContent<ResearchFrontmatter>[]> {
  const groups = new Map<string, ParsedContent<ResearchFrontmatter>[]>();
  for (const entry of entries) {
    const { program } = entry.frontmatter;
    if (!groups.has(program)) groups.set(program, []);
    groups.get(program)!.push(entry);
  }
  return groups;
}
