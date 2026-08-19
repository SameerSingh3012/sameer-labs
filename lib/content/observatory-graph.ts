/**
 * lib/content/observatory-graph.ts
 *
 * Server-side Graph Builder & Deterministic Orbital Layout Engine for The Observatory (SL-027).
 *
 * Pre-calculates node positions (x, y) on the server in a fixed 1200x800 SVG canvas
 * using deterministic concentric orbital rings.
 *
 * Pure math & zero runtime client-side physics simulation.
 */

import type {
  ObservatoryNode,
  ObservatoryEdge,
  ObservatoryGraphData,
  ObservatoryNodeType,
} from "@/types/observatory";
import { systemEntries } from "@/config/systems";
import { labEntries } from "@/config/lab";
import { getAllResearch } from "./repository";

// ─── Constants ────────────────────────────────────────────────────────────────

const CANVAS_WIDTH = 1200;
const CANVAS_HEIGHT = 800;
const CENTER_X = CANVAS_WIDTH / 2;
const CENTER_Y = CANVAS_HEIGHT / 2;

// Orbital Radii presets
const ORBIT_SYSTEMS = 170;
const ORBIT_RESEARCH = 320;
const ORBIT_EXPERIMENTS_INSIGHTS = 475;

// Node size radii per type
const NODE_RADII: Record<ObservatoryNodeType, number> = {
  system: 32,
  research: 26,
  experiment: 22,
  insight: 20,
};

// ─── Deterministic Layout Builder ─────────────────────────────────────────────

/**
 * Builds the complete Observatory Graph with deterministic orbital coordinates.
 */
export async function buildObservatoryGraph(): Promise<ObservatoryGraphData> {
  const nodes: ObservatoryNode[] = [];
  const edges: ObservatoryEdge[] = [];
  const adjacencyMap: Record<string, string[]> = {};

  const addEdge = (
    source: string,
    target: string,
    type: ObservatoryEdge["type"],
  ) => {
    const edgeId = `${source}->${target}`;
    if (!edges.some((e) => e.id === edgeId)) {
      edges.push({ id: edgeId, source, target, type });

      if (!adjacencyMap[source]) adjacencyMap[source] = [];
      if (!adjacencyMap[target]) adjacencyMap[target] = [];
      if (!adjacencyMap[source].includes(target))
        adjacencyMap[source].push(target);
      if (!adjacencyMap[target].includes(source))
        adjacencyMap[target].push(source);
    }
  };

  // 1. Systems Nodes (Inner Orbit)
  const systemNodes = systemEntries.map((sys, idx) => {
    const angle = (idx / systemEntries.length) * 2 * Math.PI - Math.PI / 2;
    const x = Math.round(CENTER_X + ORBIT_SYSTEMS * Math.cos(angle));
    const y = Math.round(CENTER_Y + ORBIT_SYSTEMS * Math.sin(angle));

    return {
      id: sys.id,
      label: sys.name,
      type: "system" as const,
      subtitle: sys.systemType,
      lifecycleStage: sys.lifecycleStage,
      version: sys.version,
      statusOrMetric: sys.metrics[0]?.value ?? sys.status,
      href: sys.slug ? `/projects/${sys.slug}` : "/projects",
      x,
      y,
      radius: NODE_RADII.system,
    };
  });
  nodes.push(...systemNodes);

  // 2. Research Nodes (Mid Orbit)
  const researchData = await getAllResearch();
  const researchNodes = researchData.map((res, idx) => {
    const angle =
      (idx / Math.max(researchData.length, 1)) * 2 * Math.PI - Math.PI / 3;
    const x = Math.round(CENTER_X + ORBIT_RESEARCH * Math.cos(angle));
    const y = Math.round(CENTER_Y + ORBIT_RESEARCH * Math.sin(angle));

    // Connect research node to matching related systems
    const fm = res.frontmatter;
    for (const sysId of fm.relatedSystems) {
      const lower = sysId.toLowerCase();
      const matchedSystem = systemEntries.find(
        (s) => s.id === lower || s.name.toLowerCase().includes(lower),
      );
      if (matchedSystem) {
        addEdge(fm.slug, matchedSystem.id, "validates");
      }
    }

    // Connect to related research cross links
    for (const refSlug of fm.relatedResearch) {
      addEdge(fm.slug, refSlug, "evolves-to");
    }

    return {
      id: fm.slug,
      label: fm.title,
      type: "research" as const,
      subtitle: fm.program,
      lifecycleStage: fm.lifecycleStage ?? "experiment",
      version: fm.version ?? "v1.0.0",
      statusOrMetric: fm.confidenceState ?? fm.status,
      href: `/research/${fm.slug}`,
      x,
      y,
      radius: NODE_RADII.research,
    };
  });
  nodes.push(...researchNodes);

  // 3. Experiment & Insight Nodes (Outer Orbit)
  const rawExperiments = labEntries.map((lab, idx) => {
    const angle =
      (idx / Math.max(labEntries.length, 1)) * Math.PI + Math.PI / 4;
    const x = Math.round(
      CENTER_X + ORBIT_EXPERIMENTS_INSIGHTS * Math.cos(angle),
    );
    const y = Math.round(
      CENTER_Y + ORBIT_EXPERIMENTS_INSIGHTS * Math.sin(angle),
    );

    // Edges to related systems
    for (const sysId of lab.relatedSystems) {
      addEdge(lab.id, sysId, "depends-on");
    }

    // Edges to related research
    for (const resSlug of lab.relatedResearch) {
      addEdge(lab.id, resSlug, "originates-from");
    }

    return {
      id: lab.id,
      label: lab.title,
      type: "experiment" as const,
      subtitle: "Lab Experiment",
      lifecycleStage: lab.lifecycleStage,
      version: "v0.9.0",
      statusOrMetric: lab.status,
      href: `/lab/${lab.slug || lab.id}`,
      x,
      y,
      radius: NODE_RADII.experiment,
    };
  });
  nodes.push(...rawExperiments);

  // Static Insight Nodes (Renamed from Discovery)
  const insightNodes: ObservatoryNode[] = [
    {
      id: "insight-confidence-routing",
      label: "Field-Level Uncertainty Routing",
      type: "insight",
      subtitle: "Architectural Decision Record",
      lifecycleStage: "discover",
      version: "v1.1.0",
      statusOrMetric: "98.6% Accuracy",
      href: "/research/document-uncertainty",
      x: Math.round(
        CENTER_X + ORBIT_EXPERIMENTS_INSIGHTS * Math.cos(-Math.PI / 6),
      ),
      y: Math.round(
        CENTER_Y + ORBIT_EXPERIMENTS_INSIGHTS * Math.sin(-Math.PI / 6),
      ),
      radius: NODE_RADII.insight,
    },
    {
      id: "insight-rsc-boundaries",
      label: "Minimal Client Surface Patterns",
      type: "insight",
      subtitle: "Architecture Pattern Record",
      lifecycleStage: "engineer",
      version: "v2.0.0",
      statusOrMetric: "Zero Bundle Drift",
      href: "/lab/framer-motion-rsc",
      x: Math.round(
        CENTER_X + ORBIT_EXPERIMENTS_INSIGHTS * Math.cos(-Math.PI / 1.5),
      ),
      y: Math.round(
        CENTER_Y + ORBIT_EXPERIMENTS_INSIGHTS * Math.sin(-Math.PI / 1.5),
      ),
      radius: NODE_RADII.insight,
    },
  ];

  nodes.push(...insightNodes);

  // Connect insights to Astra & LLM output schemas
  addEdge("insight-confidence-routing", "astra", "validates");
  addEdge(
    "insight-confidence-routing",
    "document-uncertainty",
    "originates-from",
  );
  addEdge("insight-rsc-boundaries", "astra", "depends-on");

  // Ensure every node exists in adjacencyMap
  for (const n of nodes) {
    if (!adjacencyMap[n.id]) {
      adjacencyMap[n.id] = [];
    }
  }

  return {
    nodes,
    edges,
    adjacencyMap,
  };
}
