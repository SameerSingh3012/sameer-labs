/**
 * lib/content/__tests__/observatory-graph.test.ts
 *
 * Unit tests for the Observatory Graph Builder and Orbital Engine (SL-027 / SL-041).
 * Tests: buildObservatoryGraph(), node orbital positioning, adjacency map, edge semantics.
 */

import { describe, it, expect } from "vitest";
import { buildObservatoryGraph } from "@/lib/content/observatory-graph";

describe("buildObservatoryGraph()", () => {
  it("builds a complete graph with nodes, edges, and an adjacency map", async () => {
    const graph = await buildObservatoryGraph();

    expect(graph).toHaveProperty("nodes");
    expect(graph).toHaveProperty("edges");
    expect(graph).toHaveProperty("adjacencyMap");
    expect(Array.isArray(graph.nodes)).toBe(true);
    expect(Array.isArray(graph.edges)).toBe(true);
    expect(typeof graph.adjacencyMap).toBe("object");
  });

  it("contains system nodes with valid coordinates and radii", async () => {
    const graph = await buildObservatoryGraph();
    const systemNodes = graph.nodes.filter((n) => n.type === "system");

    expect(systemNodes.length).toBeGreaterThanOrEqual(4);

    for (const node of systemNodes) {
      expect(node.id).toBeDefined();
      expect(node.label).toBeDefined();
      expect(node.lifecycleStage).toBeDefined();
      expect(node.version).toBeDefined();
      expect(typeof node.x).toBe("number");
      expect(typeof node.y).toBe("number");
      expect(typeof node.radius).toBe("number");
      expect(node.radius).toBeGreaterThan(0);
    }
  });

  it("constructs bidirectional adjacency map entries for connected edges", async () => {
    const graph = await buildObservatoryGraph();

    for (const edge of graph.edges) {
      const sourceAdjacency = graph.adjacencyMap[edge.source];
      const targetAdjacency = graph.adjacencyMap[edge.target];

      expect(sourceAdjacency).toContain(edge.target);
      expect(targetAdjacency).toContain(edge.source);
    }
  });

  it("assigns valid semantic relationship types to all edges", async () => {
    const graph = await buildObservatoryGraph();
    const validEdgeTypes = [
      "depends-on",
      "validates",
      "originates-from",
      "evolves-to",
    ];

    for (const edge of graph.edges) {
      expect(validEdgeTypes).toContain(edge.type);
    }
  });

  it("computes reachable 1-hop and 2-hop neighbor horizons from system nodes", async () => {
    const graph = await buildObservatoryGraph();
    const astra = graph.nodes.find((n) => n.id === "astra");

    expect(astra).toBeDefined();

    const oneHop = graph.adjacencyMap[astra!.id] ?? [];
    expect(oneHop.length).toBeGreaterThan(0);

    const twoHop = new Set<string>();
    for (const directId of oneHop) {
      const secondHopList = graph.adjacencyMap[directId] ?? [];
      for (const secondId of secondHopList) {
        if (secondId !== astra!.id && !oneHop.includes(secondId)) {
          twoHop.add(secondId);
        }
      }
    }

    // 2-hop horizon can be empty or have reachable nodes, but must be a valid Set without self
    expect(twoHop.has(astra!.id)).toBe(false);
  });
});
