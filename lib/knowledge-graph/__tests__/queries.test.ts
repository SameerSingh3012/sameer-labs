/**
 * lib/knowledge-graph/__tests__/queries.test.ts
 *
 * Unit tests for the Knowledge Graph query primitives (SL-028 / SL-038).
 * Tests: getEntity(), getRelatedEntities(), getNeighborhood()
 *
 * buildKnowledgeGraph() is mocked to return a controlled 5-node, 3-relation
 * graph, allowing all query behaviours to be tested deterministically.
 */

import { describe, it, expect, vi, beforeEach } from "vitest";

// ─── Mock the indexer before importing queries ─────────────────────────────────

vi.mock("@/lib/knowledge-graph/index", () => ({
  buildKnowledgeGraph: vi.fn(),
}));

import {
  getEntity,
  getRelatedEntities,
  getNeighborhood,
} from "@/lib/knowledge-graph/queries";
import { buildKnowledgeGraph } from "@/lib/knowledge-graph/index";
import type {
  GraphEntityNode,
  KnowledgeRelation,
} from "@/lib/knowledge-graph/types";

// ─── Controlled test graph ────────────────────────────────────────────────────

/**
 * Graph topology:
 *
 *   system-a  ←[validates]─  research-a  ─[evolves-to]→  research-b
 *   system-b  (isolated)
 *   experiment-a (isolated)
 *
 * Direct neighbors of research-a: system-a, research-b
 * Direct neighbors of system-a:   research-a
 * Second-hop from system-a (depth 2): research-b
 */
function makeNode(id: string, kind: GraphEntityNode["kind"]): GraphEntityNode {
  return {
    id,
    kind,
    title: `Title: ${id}`,
    subtitle: `Subtitle: ${id}`,
    lifecycleStage: "experiment",
    version: "v1.0.0",
    lastEvolution: "2025-01-01",
    href: `/${kind}/${id}`,
    tags: [],
  };
}

const NODES: Map<string, GraphEntityNode> = new Map([
  ["system-a", makeNode("system-a", "system")],
  ["system-b", makeNode("system-b", "system")],
  ["research-a", makeNode("research-a", "research")],
  ["research-b", makeNode("research-b", "research")],
  ["experiment-a", makeNode("experiment-a", "experiment")],
]);

const RELATIONS: KnowledgeRelation[] = [
  {
    id: "research-a:validates:system-a",
    subjectId: "research-a",
    predicate: "validates",
    objectId: "system-a",
  },
  {
    id: "research-a:evolves-to:research-b",
    subjectId: "research-a",
    predicate: "evolves-to",
    objectId: "research-b",
  },
];

const mockBuildKnowledgeGraph = vi.mocked(buildKnowledgeGraph);

beforeEach(() => {
  mockBuildKnowledgeGraph.mockResolvedValue({
    nodes: NODES,
    relations: RELATIONS,
  });
});

// ─── getEntity ────────────────────────────────────────────────────────────────

describe("getEntity()", () => {
  it("returns the node when a known ID is provided", async () => {
    const node = await getEntity("system-a");
    expect(node).toBeDefined();
    expect(node?.id).toBe("system-a");
    expect(node?.kind).toBe("system");
  });

  it("returns null when the ID does not exist in the graph", async () => {
    const node = await getEntity("does-not-exist");
    expect(node).toBeNull();
  });
});

// ─── getRelatedEntities ───────────────────────────────────────────────────────

describe("getRelatedEntities()", () => {
  it("returns both direct neighbors of research-a", async () => {
    const neighbors = await getRelatedEntities("research-a");
    const ids = neighbors.map((n) => n.id).sort();
    // research-a validates system-a AND evolves-to research-b
    expect(ids).toEqual(["research-b", "system-a"].sort());
  });

  it("returns the neighbor when the node appears as the objectId in a relation", async () => {
    // system-a appears as objectId in research-a:validates:system-a
    // so getRelatedEntities("system-a") should return research-a
    const neighbors = await getRelatedEntities("system-a");
    expect(neighbors.map((n) => n.id)).toContain("research-a");
  });

  it("returns an empty array for a node with no relations", async () => {
    const neighbors = await getRelatedEntities("system-b");
    expect(neighbors).toEqual([]);
  });

  it("returns an empty array for an ID that does not exist", async () => {
    const neighbors = await getRelatedEntities("nonexistent");
    expect(neighbors).toEqual([]);
  });
});

// ─── getNeighborhood ──────────────────────────────────────────────────────────

describe("getNeighborhood()", () => {
  describe("depth = 1 (default)", () => {
    it("returns the root node correctly", async () => {
      const result = await getNeighborhood("research-a");
      expect(result.rootNode.id).toBe("research-a");
    });

    it("returns the direct neighbors of research-a", async () => {
      const result = await getNeighborhood("research-a");
      const neighborIds = result.directNeighbors.map((n) => n.id).sort();
      expect(neighborIds).toEqual(["research-b", "system-a"].sort());
    });

    it("returns the direct relations of research-a", async () => {
      const result = await getNeighborhood("research-a");
      expect(result.relations).toHaveLength(2);
    });

    it("returns an empty secondHopNeighbors array at depth 1", async () => {
      const result = await getNeighborhood("research-a", 1);
      expect(result.secondHopNeighbors).toEqual([]);
    });
  });

  describe("depth = 2", () => {
    it("returns second-hop neighbors at depth 2", async () => {
      // system-a → (via research-a) → research-b
      const result = await getNeighborhood("system-a", 2);
      const secondHopIds = result.secondHopNeighbors.map((n) => n.id);
      expect(secondHopIds).toContain("research-b");
    });

    it("does not include the root node in secondHopNeighbors", async () => {
      const result = await getNeighborhood("system-a", 2);
      const secondHopIds = result.secondHopNeighbors.map((n) => n.id);
      expect(secondHopIds).not.toContain("system-a");
    });

    it("does not include direct neighbors in secondHopNeighbors", async () => {
      const result = await getNeighborhood("system-a", 2);
      const directIds = result.directNeighbors.map((n) => n.id);
      const secondHopIds = result.secondHopNeighbors.map((n) => n.id);
      for (const id of directIds) {
        expect(secondHopIds).not.toContain(id);
      }
    });
  });

  describe("error handling", () => {
    it("throws when the root entity ID does not exist", async () => {
      await expect(getNeighborhood("nonexistent-id")).rejects.toThrow(
        /nonexistent-id/,
      );
    });
  });
});
