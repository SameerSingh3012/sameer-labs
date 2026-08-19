/**
 * lib/search/score.ts
 *
 * Search helper module for Intelligence Search (SL-029).
 *
 * Reuses SL-028 Knowledge Graph directly — zero index duplication.
 * Computes live relationship counts (Research, Experiments, Insights, Systems) for every node.
 */

import { buildKnowledgeGraph } from "@/lib/knowledge-graph";
import type { GraphEntityNode } from "@/lib/knowledge-graph/types";

// ─── Types ────────────────────────────────────────────────────────────────────

export interface SearchResultItem extends GraphEntityNode {
  /** Count of connected research nodes. */
  researchCount: number;
  /** Count of connected experiment nodes. */
  experimentCount: number;
  /** Count of connected architecture / insight nodes. */
  insightCount: number;
  /** Count of connected system nodes. */
  systemCount: number;
  /** Count of connected article nodes. */
  articleCount: number;
  /** Calculated relevance score. */
  score: number;
}

// ─── Search Gateway ───────────────────────────────────────────────────────────

/**
 * Searches the Knowledge Graph directly and returns enriched results with relationship counts.
 *
 * @param query - Raw search query string.
 */
export async function searchKnowledgeGraph(
  query: string,
): Promise<SearchResultItem[]> {
  const { nodes, relations } = await buildKnowledgeGraph();
  const normalizedQuery = query.toLowerCase().trim();

  const results: SearchResultItem[] = [];

  for (const node of nodes.values()) {
    // 1. Calculate connected neighbor kinds from relations
    let researchCount = 0;
    let experimentCount = 0;
    let insightCount = 0;
    let systemCount = 0;
    let articleCount = 0;

    for (const rel of relations) {
      let targetId: string | null = null;
      if (rel.subjectId === node.id) targetId = rel.objectId;
      else if (rel.objectId === node.id) targetId = rel.subjectId;

      if (targetId) {
        const neighbor = nodes.get(targetId);
        if (neighbor) {
          if (neighbor.kind === "research") researchCount++;
          else if (neighbor.kind === "experiment") experimentCount++;
          else if (neighbor.kind === "architecture") insightCount++;
          else if (neighbor.kind === "system") systemCount++;
          else if (neighbor.kind === "article") articleCount++;
        }
      }
    }

    // 2. Score search relevance
    let score = 0;
    if (!normalizedQuery) {
      score = 1; // Return all items when query is empty
    } else {
      const titleLower = node.title.toLowerCase();
      const subtitleLower = node.subtitle.toLowerCase();
      const kindLower = node.kind.toLowerCase();
      const stageLower = node.lifecycleStage.toLowerCase();
      const tagsString = node.tags.join(" ").toLowerCase();

      if (titleLower === normalizedQuery) score += 100;
      else if (titleLower.startsWith(normalizedQuery)) score += 60;
      else if (titleLower.includes(normalizedQuery)) score += 40;

      if (subtitleLower.includes(normalizedQuery)) score += 20;
      if (kindLower.includes(normalizedQuery)) score += 15;
      if (stageLower.includes(normalizedQuery)) score += 10;
      if (tagsString.includes(normalizedQuery)) score += 15;
    }

    if (score > 0) {
      results.push({
        ...node,
        researchCount,
        experimentCount,
        insightCount,
        systemCount,
        articleCount,
        score,
      });
    }
  }

  // Sort by score descending, then by title
  return results.sort(
    (a, b) => b.score - a.score || a.title.localeCompare(b.title),
  );
}
