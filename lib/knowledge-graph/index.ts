/**
 * lib/knowledge-graph/index.ts
 *
 * Unified Indexer Engine for the Knowledge Graph (SL-028).
 *
 * Cross-indexes all platform entities (Systems, Research, Lab Experiments, Architecture ADRs)
 * into a single unified in-memory graph.
 *
 * Runs exclusively on the server (RSC / Server-first architecture).
 */

import type { GraphEntityNode, KnowledgeRelation, EntityKind } from "./types";
import type { ResearchLifecycleStage } from "@/types";
import { systemEntries } from "@/config/systems";
import { labEntries } from "@/config/lab";
import {
  getAllResearch,
  getArchitectureDocs,
  getAllPosts,
} from "@/lib/content/repository";

// ─── Indexer Engine ───────────────────────────────────────────────────────────

export interface KnowledgeGraphData {
  nodes: Map<string, GraphEntityNode>;
  relations: KnowledgeRelation[];
}

let cachedGraph: KnowledgeGraphData | null = null;

/**
 * Resets the in-memory Knowledge Graph cache.
 *
 * @internal — for use in tests only. Do not call in production code.
 * Allows test suites to obtain a fresh graph build on each test without
 * reloading the module (which is not possible in Vitest's ESM environment).
 */
export function resetKnowledgeGraphCache(): void {
  cachedGraph = null;
}

/**
 * Builds and caches the complete unified Knowledge Graph.
 */
export async function buildKnowledgeGraph(): Promise<KnowledgeGraphData> {
  if (cachedGraph) {
    return cachedGraph;
  }

  const nodes = new Map<string, GraphEntityNode>();
  const relations: KnowledgeRelation[] = [];

  const addRelation = (
    subjectId: string,
    predicate: KnowledgeRelation["predicate"],
    objectId: string,
  ) => {
    const id = `${subjectId}:${predicate}:${objectId}`;
    if (!relations.some((r) => r.id === id)) {
      relations.push({ id, subjectId, predicate, objectId });
    }
  };

  // 1. Index Systems (config/systems.ts)
  for (const sys of systemEntries) {
    const node: GraphEntityNode = {
      id: sys.id,
      kind: "system" as EntityKind,
      title: sys.name,
      subtitle: sys.systemType,
      lifecycleStage: sys.lifecycleStage,
      version: sys.version,
      lastEvolution: sys.updatedAt,
      statusOrMetric: sys.metrics[0]?.value ?? sys.status,
      href: sys.slug ? `/projects/${sys.slug}` : "/projects",
      tags: [...sys.techStack],
    };
    nodes.set(sys.id, node);
  }

  // 2. Index Research Entries (content/research/*.mdx)
  const researchItems = await getAllResearch();
  for (const item of researchItems) {
    const fm = item.frontmatter;
    const node: GraphEntityNode = {
      id: fm.slug,
      kind: "research" as EntityKind,
      title: fm.title,
      subtitle: fm.program,
      lifecycleStage: fm.lifecycleStage ?? "experiment",
      version: fm.version ?? "v1.0.0",
      lastEvolution: fm.updated,
      statusOrMetric: fm.confidenceState ?? fm.status,
      href: `/research/${fm.slug}`,
      tags: [...fm.relatedSystems],
    };
    nodes.set(fm.slug, node);

    // Build relations to systems
    for (const sysId of fm.relatedSystems) {
      const lower = sysId.toLowerCase();
      const sysMatch = systemEntries.find(
        (s) => s.id === lower || s.name.toLowerCase().includes(lower),
      );
      if (sysMatch) {
        addRelation(fm.slug, "validates", sysMatch.id);
      }
    }

    // Build relations to related research
    for (const refSlug of fm.relatedResearch) {
      addRelation(fm.slug, "evolves-to", refSlug);
    }
  }

  // 3. Index Lab Experiments (config/lab.ts)
  for (const lab of labEntries) {
    const node: GraphEntityNode = {
      id: lab.id,
      kind: "experiment" as EntityKind,
      title: lab.title,
      subtitle: "Lab Experiment",
      lifecycleStage: lab.lifecycleStage,
      version: "v0.9.0",
      lastEvolution: lab.updatedAt,
      statusOrMetric: lab.status,
      href: `/lab/${lab.slug || lab.id}`,
      tags: [...lab.tags],
    };
    nodes.set(lab.id, node);

    // Build relations to systems
    for (const sysId of lab.relatedSystems) {
      const lower = sysId.toLowerCase();
      const sysMatch = systemEntries.find(
        (s) => s.id === lower || s.name.toLowerCase().includes(lower),
      );
      if (sysMatch) {
        addRelation(lab.id, "depends-on", sysMatch.id);
      }
    }

    // Build relations to research
    for (const resSlug of lab.relatedResearch) {
      addRelation(lab.id, "originates-from", resSlug);
    }
  }

  // 4. Index Architecture Docs (content/architecture/*.mdx)
  const archItems = await getArchitectureDocs();
  for (const item of archItems) {
    const fm = item.frontmatter;
    const node: GraphEntityNode = {
      id: fm.slug,
      kind: "architecture" as EntityKind,
      title: fm.title,
      subtitle: fm.description,
      lifecycleStage: "engineer" as ResearchLifecycleStage,
      version: "v1.0.0",
      lastEvolution: fm.updatedAt ?? fm.publishedAt,
      statusOrMetric: `${fm.diagramCount} diagrams`,
      href: fm.projectSlug
        ? `/projects/${fm.projectSlug}#architecture`
        : `/projects/${fm.slug}`,
      tags: [...fm.tags],
    };
    nodes.set(fm.slug, node);

    if (fm.projectSlug) {
      addRelation(fm.slug, "documents", fm.projectSlug);
    }
  }

  // 5. Index Technical Articles / Blog Posts (content/posts/*.mdx)
  const postItems = await getAllPosts();
  for (const item of postItems) {
    const fm = item.frontmatter;
    if (fm.draft) continue;

    const node: GraphEntityNode = {
      id: fm.slug,
      kind: "article" as EntityKind,
      title: fm.title,
      subtitle: fm.description,
      lifecycleStage: (fm.lifecycleStage ??
        "discover") as ResearchLifecycleStage,
      version: "v1.0.0",
      lastEvolution: fm.updatedAt ?? fm.publishedAt,
      statusOrMetric: "Article",
      href: `/blog/${fm.slug}`,
      tags: [...fm.tags],
    };
    nodes.set(fm.slug, node);

    // Build relations to systems
    if (fm.relatedSystems) {
      for (const sysId of fm.relatedSystems) {
        const lower = sysId.toLowerCase();
        const sysMatch = systemEntries.find(
          (s) => s.id === lower || s.name.toLowerCase().includes(lower),
        );
        if (sysMatch) {
          addRelation(fm.slug, "documents", sysMatch.id);
        }
      }
    }

    // Build relations to research
    if (fm.relatedResearch) {
      for (const resSlug of fm.relatedResearch) {
        addRelation(fm.slug, "originates-from", resSlug);
      }
    }
  }

  cachedGraph = { nodes, relations };
  return cachedGraph;
}
