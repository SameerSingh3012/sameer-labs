/**
 * lib/search/__tests__/score.test.ts
 *
 * Unit tests for searchKnowledgeGraph() (SL-029 / SL-038).
 *
 * buildKnowledgeGraph() is mocked to return a controlled 4-node graph
 * (one of each EntityKind) with 2 known relations, allowing scoring and
 * ranking logic to be tested deterministically.
 */

import { describe, it, expect, vi, beforeEach } from "vitest";

// ─── Mock the indexer ──────────────────────────────────────────────────────────

vi.mock("@/lib/knowledge-graph/index", () => ({
  buildKnowledgeGraph: vi.fn(),
}));

import { searchKnowledgeGraph } from "@/lib/search/score";
import { buildKnowledgeGraph } from "@/lib/knowledge-graph/index";
import type {
  GraphEntityNode,
  KnowledgeRelation,
} from "@/lib/knowledge-graph/types";

// ─── Controlled test graph ─────────────────────────────────────────────────────

/**
 * 4-node graph:
 *   system-node     (kind: system,       title: "Astra Engine")
 *   research-node   (kind: research,     title: "Document Uncertainty")
 *   experiment-node (kind: experiment,   title: "Motion Experiment")
 *   arch-node       (kind: architecture, title: "Astra Architecture")
 *
 * Relations:
 *   research-node  → [validates]   → system-node
 *   arch-node      → [documents]   → system-node
 */
function makeNode(
  id: string,
  kind: GraphEntityNode["kind"],
  title: string,
  subtitle = "Test subtitle",
  tags: string[] = [],
): GraphEntityNode {
  return {
    id,
    kind,
    title,
    subtitle,
    lifecycleStage: "experiment",
    version: "v1.0.0",
    lastEvolution: "2025-01-01",
    href: `/${kind}/${id}`,
    tags,
  };
}

const TEST_NODES: Map<string, GraphEntityNode> = new Map([
  [
    "system-node",
    makeNode(
      "system-node",
      "system",
      "Astra Engine",
      "Autonomous Workflow Engine",
      ["Python", "FastAPI"],
    ),
  ],
  [
    "research-node",
    makeNode(
      "research-node",
      "research",
      "Document Uncertainty",
      "AI Systems",
      ["LLM", "Confidence"],
    ),
  ],
  [
    "experiment-node",
    makeNode(
      "experiment-node",
      "experiment",
      "Motion Experiment",
      "Kinematics",
      ["MediaPipe"],
    ),
  ],
  [
    "arch-node",
    makeNode(
      "arch-node",
      "architecture",
      "Astra Architecture",
      "System Design",
      ["Next.js"],
    ),
  ],
]);

const TEST_RELATIONS: KnowledgeRelation[] = [
  {
    id: "research-node:validates:system-node",
    subjectId: "research-node",
    predicate: "validates",
    objectId: "system-node",
  },
  {
    id: "arch-node:documents:system-node",
    subjectId: "arch-node",
    predicate: "documents",
    objectId: "system-node",
  },
];

const mockBuildKnowledgeGraph = vi.mocked(buildKnowledgeGraph);

beforeEach(() => {
  mockBuildKnowledgeGraph.mockResolvedValue({
    nodes: TEST_NODES,
    relations: TEST_RELATIONS,
  });
});

// ─── Tests ────────────────────────────────────────────────────────────────────

describe("searchKnowledgeGraph()", () => {
  describe("empty query", () => {
    it("returns all nodes when query is an empty string", async () => {
      const results = await searchKnowledgeGraph("");
      expect(results).toHaveLength(TEST_NODES.size);
    });

    it("returns all nodes when query is only whitespace", async () => {
      const results = await searchKnowledgeGraph("   ");
      expect(results).toHaveLength(TEST_NODES.size);
    });
  });

  describe("scoring — title exact match", () => {
    it("assigns score >= 100 to an exact title match and ranks it first", async () => {
      const results = await searchKnowledgeGraph("astra engine");
      expect(results.length).toBeGreaterThan(0);
      expect(results[0].id).toBe("system-node");
      expect(results[0].score).toBeGreaterThanOrEqual(100);
    });
  });

  describe("scoring — title prefix match", () => {
    it("assigns score >= 60 to a prefix title match", async () => {
      // "Astra" is a prefix of "Astra Engine" AND "Astra Architecture"
      const results = await searchKnowledgeGraph("astra");
      const withPrefixScore = results.filter((r) => r.score >= 60);
      expect(withPrefixScore.length).toBeGreaterThanOrEqual(1);
    });
  });

  describe("scoring — partial title match", () => {
    it("includes nodes where the query appears as a substring of the title", async () => {
      // "engine" is a substring of "Astra Engine"
      const results = await searchKnowledgeGraph("engine");
      const ids = results.map((r) => r.id);
      expect(ids).toContain("system-node");
    });
  });

  describe("scoring — tag match", () => {
    it("includes nodes where the query matches a tag", async () => {
      // "mediapipe" matches experiment-node's "MediaPipe" tag
      const results = await searchKnowledgeGraph("mediapipe");
      const ids = results.map((r) => r.id);
      expect(ids).toContain("experiment-node");
    });

    it("assigns score >= 15 to a tag-only match", async () => {
      const results = await searchKnowledgeGraph("mediapipe");
      const expResult = results.find((r) => r.id === "experiment-node");
      expect(expResult?.score).toBeGreaterThanOrEqual(15);
    });
  });

  describe("scoring — no match", () => {
    it("returns an empty array when the query matches nothing", async () => {
      const results = await searchKnowledgeGraph("zzzznonexistentkeyword");
      expect(results).toHaveLength(0);
    });
  });

  describe("relationship counts", () => {
    it("computes researchCount correctly for system-node (connected to research-node)", async () => {
      const results = await searchKnowledgeGraph("");
      const systemResult = results.find((r) => r.id === "system-node");
      // research-node validates system-node → researchCount should be 1
      expect(systemResult?.researchCount).toBe(1);
    });

    it("computes insightCount correctly for system-node (connected to arch-node)", async () => {
      const results = await searchKnowledgeGraph("");
      const systemResult = results.find((r) => r.id === "system-node");
      // arch-node documents system-node → insightCount should be 1
      expect(systemResult?.insightCount).toBe(1);
    });

    it("returns 0 for experimentCount on system-node (no experiment relations)", async () => {
      const results = await searchKnowledgeGraph("");
      const systemResult = results.find((r) => r.id === "system-node");
      expect(systemResult?.experimentCount).toBe(0);
    });

    it("computes systemCount correctly for research-node (connected to system-node)", async () => {
      const results = await searchKnowledgeGraph("");
      const researchResult = results.find((r) => r.id === "research-node");
      expect(researchResult?.systemCount).toBe(1);
    });
  });

  describe("sorting", () => {
    it("sorts results by score descending", async () => {
      // "astra" matches both system-node (title: "Astra Engine") and
      // arch-node (title: "Astra Architecture") — both have the same prefix match
      // but "astra engine" contains "astra" as a prefix, so score ≥ 60 for both
      const results = await searchKnowledgeGraph("astra");
      for (let i = 0; i < results.length - 1; i++) {
        expect(results[i].score).toBeGreaterThanOrEqual(results[i + 1].score);
      }
    });

    it("sorts by title alphabetically when scores are equal", async () => {
      // Empty query gives all nodes score = 1, so sorting falls back to title
      const results = await searchKnowledgeGraph("");
      const scores = results.map((r) => r.score);
      const allSame = scores.every((s) => s === scores[0]);
      if (allSame) {
        const titles = results.map((r) => r.title);
        const sorted = [...titles].sort((a, b) => a.localeCompare(b));
        expect(titles).toEqual(sorted);
      }
    });
  });
});
