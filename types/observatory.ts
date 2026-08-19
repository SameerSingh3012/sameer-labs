/**
 * types/observatory.ts
 *
 * Strongly-typed definitions for The Observatory (SL-027).
 *
 * Defines node categories, lifecycle stages, edge relationships, and graph structure.
 */

import type { ResearchLifecycleStage } from "@/types";
export type { ResearchLifecycleStage };

export type ObservatoryNodeType =
  "system" | "research" | "experiment" | "insight";

export type ObservatoryEdgeType =
  "depends-on" | "validates" | "originates-from" | "evolves-to";

/**
 * Representational node in The Observatory knowledge map.
 */
export interface ObservatoryNode {
  /** Unique stable node ID. */
  id: string;
  /** Display label for the node. */
  label: string;
  /** Domain classification. */
  type: ObservatoryNodeType;
  /** Supporting subtitle or description. */
  subtitle: string;
  /** Mandatory evolution lifecycle stage. */
  lifecycleStage: ResearchLifecycleStage;
  /** Evolutionary version string (e.g. "v1.0.0"). */
  version: string;
  /** Additional telemetry indicator or status label. */
  statusOrMetric?: string;
  /** Target link route (e.g. "/projects/pdf-extraction-tool", "/research/document-uncertainty"). */
  href: string;

  // Deterministic SVG Layout Coordinates (Pre-calculated on Server)
  x: number;
  y: number;
  radius: number;
}

/**
 * Directed edge connecting two nodes in The Observatory graph.
 */
export interface ObservatoryEdge {
  id: string;
  source: string; // Source Node ID
  target: string; // Target Node ID
  type: ObservatoryEdgeType;
}

/**
 * Graph dataset containing all nodes, edges, and fast adjacency lookup.
 */
export interface ObservatoryGraphData {
  nodes: ObservatoryNode[];
  edges: ObservatoryEdge[];
  adjacencyMap: Record<string, string[]>;
}
