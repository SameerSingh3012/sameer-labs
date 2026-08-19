/**
 * lib/knowledge-graph/queries.ts
 *
 * Query Gateway for the Knowledge Graph Infrastructure (SL-028).
 *
 * Designed around three core primitives:
 *   1. getEntity(id)
 *   2. getRelatedEntities(id)
 *   3. getNeighborhood(id, depth)
 *
 * Server Component / RSC ready — pure async query functions.
 */

import type {
  GraphEntityNode,
  KnowledgeRelation,
  NeighborhoodResult,
} from "./types";
import { buildKnowledgeGraph } from "./index";

// ─── Query Primitives ─────────────────────────────────────────────────────────

/**
 * Retrieves a single Knowledge Graph entity by ID.
 *
 * @param id - Entity ID (e.g. "astra", "document-uncertainty").
 * @returns The entity node, or null if not found.
 */
export async function getEntity(id: string): Promise<GraphEntityNode | null> {
  const { nodes } = await buildKnowledgeGraph();
  return nodes.get(id) ?? null;
}

/**
 * Retrieves all direct (1-hop) related entities connected to the given entity.
 *
 * @param id - Entity ID.
 * @returns Array of direct neighbor entity nodes.
 */
export async function getRelatedEntities(
  id: string,
): Promise<GraphEntityNode[]> {
  const { nodes, relations } = await buildKnowledgeGraph();
  const neighborIds = new Set<string>();

  for (const rel of relations) {
    if (rel.subjectId === id) {
      neighborIds.add(rel.objectId);
    } else if (rel.objectId === id) {
      neighborIds.add(rel.subjectId);
    }
  }

  const result: GraphEntityNode[] = [];
  for (const nId of neighborIds) {
    const node = nodes.get(nId);
    if (node) {
      result.push(node);
    }
  }

  return result;
}

/**
 * Retrieves the full graph neighborhood (root entity, direct relations, 1-hop, and optional 2-hop neighbors)
 * for contextual rendering in pages and subgraphs.
 *
 * @param id    - Root entity ID.
 * @param depth - Traversal depth (default: 1).
 */
export async function getNeighborhood(
  id: string,
  depth: number = 1,
): Promise<NeighborhoodResult> {
  const { nodes, relations } = await buildKnowledgeGraph();
  const rootNode = nodes.get(id);

  if (!rootNode) {
    throw new Error(`[knowledge-graph] Entity with id "${id}" not found.`);
  }

  const directNeighborIds = new Set<string>();
  const directRelations: KnowledgeRelation[] = [];

  for (const rel of relations) {
    if (rel.subjectId === id) {
      directNeighborIds.add(rel.objectId);
      directRelations.push(rel);
    } else if (rel.objectId === id) {
      directNeighborIds.add(rel.subjectId);
      directRelations.push(rel);
    }
  }

  const directNeighbors: GraphEntityNode[] = [];
  for (const nId of directNeighborIds) {
    const node = nodes.get(nId);
    if (node) {
      directNeighbors.push(node);
    }
  }

  const secondHopNeighbors: GraphEntityNode[] = [];

  if (depth >= 2) {
    const secondHopIds = new Set<string>();
    for (const dId of directNeighborIds) {
      for (const rel of relations) {
        if (
          rel.subjectId === dId &&
          rel.objectId !== id &&
          !directNeighborIds.has(rel.objectId)
        ) {
          secondHopIds.add(rel.objectId);
        } else if (
          rel.objectId === dId &&
          rel.subjectId !== id &&
          !directNeighborIds.has(rel.subjectId)
        ) {
          secondHopIds.add(rel.subjectId);
        }
      }
    }

    for (const sId of secondHopIds) {
      const node = nodes.get(sId);
      if (node) {
        secondHopNeighbors.push(node);
      }
    }
  }

  return {
    rootNode,
    directNeighbors,
    relations: directRelations,
    secondHopNeighbors,
  };
}
