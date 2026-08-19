/**
 * lib/knowledge-graph/types.ts
 *
 * Strongly-typed definitions for the Knowledge Graph Infrastructure (SL-028).
 *
 * Defines entity kinds, relations, nodes, and neighborhood query outputs.
 */

import type { ResearchLifecycleStage } from "@/types";

/**
 * Supported entity classifications in Sameer Labs.
 */
export type EntityKind =
  "system" | "research" | "experiment" | "architecture" | "article";

/**
 * Predicate relationship type connecting subject entity to object entity.
 */
export type PredicateType =
  "validates" | "originates-from" | "depends-on" | "evolves-to" | "documents";

/**
 * A directed semantic relation connecting two entities in the laboratory.
 * Replaces GraphEdgeTriple.
 */
export interface KnowledgeRelation {
  id: string;
  subjectId: string; // Source Entity ID
  predicate: PredicateType;
  objectId: string; // Target Entity ID
  weight?: number;
}

/**
 * Unified representation of a node in the Knowledge Graph.
 * Every entity includes lifecycleStage, version, and lastEvolution.
 */
export interface GraphEntityNode {
  /** Unique stable entity ID. */
  id: string;
  /** Entity classification. */
  kind: EntityKind;
  /** Display title. */
  title: string;
  /** Supporting subtitle or tagline. */
  subtitle: string;
  /** Mandatory evolution lifecycle stage (observe → question → experiment → discover → engineer → evolve). */
  lifecycleStage: ResearchLifecycleStage;
  /** Evolutionary version string (e.g. "v1.0.0"). */
  version: string;
  /** ISO date string of last evolution. */
  lastEvolution: string;
  /** Optional operational status or benchmark metric. */
  statusOrMetric?: string;
  /** Target link route. */
  href: string;
  /** Associated technology / system tags. */
  tags: string[];
}

/**
 * Output of a neighborhood graph query for contextual rendering.
 */
export interface NeighborhoodResult {
  rootNode: GraphEntityNode;
  directNeighbors: GraphEntityNode[];
  relations: KnowledgeRelation[];
  secondHopNeighbors: GraphEntityNode[];
}
