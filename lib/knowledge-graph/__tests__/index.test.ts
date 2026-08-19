/**
 * lib/knowledge-graph/__tests__/index.test.ts
 *
 * Unit tests for the Knowledge Graph Indexer (SL-028 / SL-038).
 *
 * The indexer uses a module-level singleton (cachedGraph). We reset it via
 * resetKnowledgeGraphCache() in beforeEach so each test builds a fresh graph
 * against its own mock return values.
 *
 * systemEntries and labEntries are pure static data — imported directly,
 * no mocking required.
 */

import { describe, it, expect, vi, beforeEach } from "vitest";

// ─── Mock filesystem-dependent modules BEFORE importing the indexer ────────────

vi.mock("@/lib/content/repository", () => ({
  getAllResearch: vi.fn(),
  getArchitectureDocs: vi.fn(),
  getAllPosts: vi.fn(),
}));

import {
  buildKnowledgeGraph,
  resetKnowledgeGraphCache,
} from "@/lib/knowledge-graph/index";
import {
  getAllResearch,
  getArchitectureDocs,
  getAllPosts,
} from "@/lib/content/repository";
import { systemEntries } from "@/config/systems";
import { labEntries } from "@/config/lab";

const mockGetAllResearch = vi.mocked(getAllResearch);
const mockGetArchitectureDocs = vi.mocked(getArchitectureDocs);
const mockGetAllPosts = vi.mocked(getAllPosts);

// ─── Helpers ──────────────────────────────────────────────────────────────────

function makeResearchItem(overrides: {
  slug: string;
  relatedSystems?: string[];
  relatedResearch?: string[];
}) {
  return {
    frontmatter: {
      slug: overrides.slug,
      title: `Research: ${overrides.slug}`,
      program: "ai-systems",
      question: "Test question?",
      hypothesis: "Test hypothesis.",
      lifecycleStage: "experiment" as const,
      confidenceState: "exploring" as const,
      version: "v1.0.0",
      status: "active" as const,
      started: "2025-01-01",
      updated: "2025-07-01",
      relatedSystems: overrides.relatedSystems ?? [],
      relatedResearch: overrides.relatedResearch ?? [],
      relatedThinking: [],
    },
    body: "Test body.",
  };
}

function makeArchItem(overrides: { slug: string; projectSlug?: string }) {
  return {
    frontmatter: {
      slug: overrides.slug,
      title: `Architecture: ${overrides.slug}`,
      description: "Test description.",
      publishedAt: "2025-01-01",
      tags: ["TypeScript"],
      projectSlug: overrides.projectSlug,
      diagramCount: 2,
    },
    body: "Architecture body.",
  };
}

function makePostItem(overrides: {
  slug: string;
  relatedSystems?: string[];
  relatedResearch?: string[];
}) {
  return {
    frontmatter: {
      slug: overrides.slug,
      title: `Article: ${overrides.slug}`,
      description: "Article description.",
      publishedAt: "2025-01-01",
      tags: ["AI Engineering"],
      featured: false,
      lifecycleStage: "engineer" as const,
      relatedSystems: overrides.relatedSystems ?? [],
      relatedResearch: overrides.relatedResearch ?? [],
    },
    body: "Article body.",
  };
}

// ─── Test lifecycle ───────────────────────────────────────────────────────────

beforeEach(() => {
  // Clear the singleton so every test gets a freshly built graph
  resetKnowledgeGraphCache();
  vi.clearAllMocks();
  // Default: no research, architecture, or blog items
  mockGetAllResearch.mockResolvedValue([]);
  mockGetArchitectureDocs.mockResolvedValue([]);
  mockGetAllPosts.mockResolvedValue([]);
});

// ─── Tests ────────────────────────────────────────────────────────────────────

describe("buildKnowledgeGraph()", () => {
  it("returns a KnowledgeGraphData object with nodes (Map) and relations (Array)", async () => {
    const graph = await buildKnowledgeGraph();

    expect(graph).toHaveProperty("nodes");
    expect(graph).toHaveProperty("relations");
    expect(graph.nodes).toBeInstanceOf(Map);
    expect(Array.isArray(graph.relations)).toBe(true);
  });

  it("indexes all system entries from config/systems.ts as 'system' nodes", async () => {
    const graph = await buildKnowledgeGraph();

    for (const sys of systemEntries) {
      const node = graph.nodes.get(sys.id);
      expect(node).toBeDefined();
      expect(node?.kind).toBe("system");
      expect(node?.title).toBe(sys.name);
    }
  });

  it("indexes all lab entries from config/lab.ts as 'experiment' nodes", async () => {
    const graph = await buildKnowledgeGraph();

    for (const lab of labEntries) {
      const node = graph.nodes.get(lab.id);
      expect(node).toBeDefined();
      expect(node?.kind).toBe("experiment");
    }
  });

  it("indexes research items as 'research' nodes", async () => {
    mockGetAllResearch.mockResolvedValue([
      makeResearchItem({ slug: "test-research" }),
    ]);

    const graph = await buildKnowledgeGraph();

    const node = graph.nodes.get("test-research");
    expect(node).toBeDefined();
    expect(node?.kind).toBe("research");
    expect(node?.href).toBe("/research/test-research");
  });

  it("creates a 'validates' relation when relatedSystems matches a known system id", async () => {
    mockGetAllResearch.mockResolvedValue([
      makeResearchItem({ slug: "astra-research", relatedSystems: ["astra"] }),
    ]);

    const graph = await buildKnowledgeGraph();

    const rel = graph.relations.find(
      (r) =>
        r.subjectId === "astra-research" &&
        r.predicate === "validates" &&
        r.objectId === "astra",
    );
    expect(rel).toBeDefined();
  });

  it("creates an 'evolves-to' relation when relatedResearch references another slug", async () => {
    mockGetAllResearch.mockResolvedValue([
      makeResearchItem({ slug: "research-a", relatedResearch: ["research-b"] }),
    ]);

    const graph = await buildKnowledgeGraph();

    const rel = graph.relations.find(
      (r) =>
        r.subjectId === "research-a" &&
        r.predicate === "evolves-to" &&
        r.objectId === "research-b",
    );
    expect(rel).toBeDefined();
  });

  it("indexes architecture docs as 'architecture' nodes", async () => {
    mockGetArchitectureDocs.mockResolvedValue([
      makeArchItem({ slug: "astra-arch", projectSlug: "astra" }),
    ]);

    const graph = await buildKnowledgeGraph();

    const node = graph.nodes.get("astra-arch");
    expect(node).toBeDefined();
    expect(node?.kind).toBe("architecture");
  });

  it("creates a 'documents' relation when architecture doc has a projectSlug", async () => {
    mockGetArchitectureDocs.mockResolvedValue([
      makeArchItem({ slug: "astra-arch", projectSlug: "astra" }),
    ]);

    const graph = await buildKnowledgeGraph();

    const rel = graph.relations.find(
      (r) =>
        r.subjectId === "astra-arch" &&
        r.predicate === "documents" &&
        r.objectId === "astra",
    );
    expect(rel).toBeDefined();
  });

  it("returns the cached graph on a second call (referential equality)", async () => {
    const first = await buildKnowledgeGraph();
    const second = await buildKnowledgeGraph();
    expect(first).toBe(second);
  });

  it("deduplicates relations — the same triple appears at most once", async () => {
    // Two research items that produce the same r1:validates:astra triple
    mockGetAllResearch.mockResolvedValue([
      makeResearchItem({ slug: "r1", relatedSystems: ["astra"] }),
      makeResearchItem({ slug: "r1", relatedSystems: ["astra"] }),
    ]);

    const graph = await buildKnowledgeGraph();

    const matches = graph.relations.filter(
      (r) =>
        r.subjectId === "r1" &&
        r.predicate === "validates" &&
        r.objectId === "astra",
    );
    expect(matches.length).toBeLessThanOrEqual(1);
  });

  it("indexes blog posts as 'article' nodes with documents relations", async () => {
    mockGetAllPosts.mockResolvedValue([
      makePostItem({
        slug: "designing-llm-extraction-pipelines",
        relatedSystems: ["astra"],
      }),
    ]);

    const graph = await buildKnowledgeGraph();

    const node = graph.nodes.get("designing-llm-extraction-pipelines");
    expect(node).toBeDefined();
    expect(node?.kind).toBe("article");
    expect(node?.href).toBe("/blog/designing-llm-extraction-pipelines");

    const rel = graph.relations.find(
      (r) =>
        r.subjectId === "designing-llm-extraction-pipelines" &&
        r.predicate === "documents" &&
        r.objectId === "astra",
    );
    expect(rel).toBeDefined();
  });
});
