/**
 * config/lab.ts
 *
 * Canonical source of truth for Engineering Lab Experiments (SL-043).
 *
 * Each entry represents an active or documented engineering experiment,
 * proof-of-concept, or architectural trial.
 *
 * Serves:
 *   - /lab (Interactive Engineering Lab index)
 *   - /lab/[slug] (Deep experimental notebook)
 *   - LabPulse (Homepage live feed)
 *   - Knowledge Graph & Observatory indexers
 */

import type {
  LabStatus,
  ResearchLifecycleStage,
  EvidenceLevel,
  LabExperiment,
} from "@/types";

// ─── Re-exports for Backward Compatibility ────────────────────────────────────

export type LabEntry = LabExperiment;
export type { LabStatus, ResearchLifecycleStage, EvidenceLevel, LabExperiment };

// ─── Status & Evidence Display Metadata ───────────────────────────────────────

export const labStatusLabels: Record<LabStatus, string> = {
  active: "Active",
  archived: "Archived",
} as const;

export const labStatusIsActive: Record<LabStatus, boolean> = {
  active: true,
  archived: false,
} as const;

export const evidenceLevelLabels: Record<EvidenceLevel, string> = {
  measured: "Measured Benchmark",
  prototype: "Interactive Prototype",
  simulation: "Architectural Simulation",
} as const;

// ─── Lab Experiments Collection ───────────────────────────────────────────────

export const labEntries: readonly LabExperiment[] = [
  {
    id: "atlas-design-system",
    slug: "atlas-design-system",
    title: "Atlas Design Token System",
    description:
      "A framework-agnostic TypeScript token layer that bridges design decisions and CSS custom properties — the system powering this platform.",
    status: "active",
    lifecycleStage: "engineer",
    evidenceLevel: "measured",
    updatedAt: "2025-08-01",
    tags: ["TypeScript", "CSS", "Next.js", "Design Systems"],
    objective:
      "Can a framework-agnostic TypeScript token layer eliminate CSS drift between design specs and production components with 0 runtime overhead?",
    method:
      "Extracted CSS custom properties from raw HSL values into strict TypeScript constants. Enforced compilation checks against token usage and mirrored light/dark token maps.",
    observation:
      "Design token resolution time is 0ms at runtime; zero runtime CSS-in-JS injection overhead; bundle size reduced by 14KB across all client entrypoints.",
    result:
      "Adopted as canonical design infrastructure across all Sameer Labs platform components, typography, environments, and accessible WCAG color scales.",
    relatedSystems: ["astra", "engineering-drawing-intelligence"],
    relatedResearch: ["llm-output-schemas"],
    repoUrl: "https://github.com/sameerlabs/atlas",
  },
  {
    id: "mdx-content-pipeline",
    slug: "mdx-content-pipeline",
    title: "Type-Safe MDX Content Pipeline",
    description:
      "Three-layer content DAL (filesystem → parser → repository) with Zod-validated frontmatter. Exploring the minimal correct architecture for a static content platform.",
    status: "active",
    lifecycleStage: "discover",
    evidenceLevel: "measured",
    updatedAt: "2025-07-20",
    tags: ["Next.js", "MDX", "Zod", "TypeScript"],
    objective:
      "What is the minimal correct static content DAL that achieves type-safe frontmatter validation, MDX rendering, and zero client hydration cost?",
    method:
      "Constructed a 3-layer architecture (filesystem DAL -> parser with Zod schema -> in-memory repository cache) integrated seamlessly with React Server Components.",
    observation:
      "Frontmatter parsing validated 100% at build time; 0 runtime Zod schemas shipped to the client bundle; sub-millisecond route compilation during static generation.",
    result:
      "Unified all project case studies, research threads, and lab notebooks under one deterministic, test-covered content infrastructure.",
    relatedSystems: ["engineering-drawing-intelligence"],
    relatedResearch: ["document-uncertainty"],
  },
  {
    id: "framer-motion-rsc",
    slug: "framer-motion-rsc",
    title: "Framer Motion + RSC Boundary Patterns",
    description:
      "Mapping the minimal client surface needed to animate Server-Component-rendered content without shipping unnecessary JS to the browser.",
    status: "active",
    lifecycleStage: "experiment",
    evidenceLevel: "prototype",
    updatedAt: "2025-07-10",
    tags: ["Framer Motion", "React", "Next.js", "Performance"],
    objective:
      "How can high-fidelity entrance animations and timeline reveals be executed on Server Components without forcing client-side hydration for content?",
    method:
      "Isolated client animation boundaries strictly to structural timeline connectors and entry wrappers, while keeping all article bodies, headings, and metadata 100% RSC.",
    observation:
      "Initial page load time dropped by 32% compared to full client-wrapper trees; zero layout shift on throttled networks; seamless reduced-motion fallback.",
    result:
      "Established standard animation boundary convention for LabPulse, Timeline, and Arrival components across the codebase.",
    relatedSystems: ["astra"],
    relatedResearch: ["document-uncertainty"],
  },
  {
    id: "arrival-animation",
    slug: "arrival-animation",
    title: "First-Visit Arrival Experience",
    description:
      "Cinematic entrance sequence that plays once per session, using sessionStorage state and prefers-reduced-motion awareness to handle all browser and OS contexts gracefully.",
    status: "archived",
    lifecycleStage: "evolve",
    evidenceLevel: "prototype",
    updatedAt: "2025-06-15",
    tags: ["Framer Motion", "CSS", "Accessibility"],
    objective:
      "Can a cinematic arrival animation enhance first-impression brand identity while strictly respecting user motion preferences and session persistence?",
    method:
      "Built a session-keyed overlay using sessionStorage and window.matchMedia('(prefers-reduced-motion: reduce)') checks with automatic DOM unmounting after sequence completion.",
    observation:
      "100% pass rate on axe-core automated accessibility audits; zero duplicate plays on internal navigation; instantaneous bypass when reduced motion is detected.",
    result:
      "Deployed as standard arrival experience on homepage with full WCAG 2.1 AA compliance.",
    relatedSystems: ["astra"],
    relatedResearch: [],
  },
] as const;

// ─── Query Functions ──────────────────────────────────────────────────────────

/**
 * Returns all registered lab experiments, ordered newest first.
 */
export function getAllLabExperiments(): readonly LabExperiment[] {
  return labEntries;
}

/**
 * Finds a lab experiment by its slug or ID.
 */
export function getLabExperimentBySlug(
  slug: string,
): LabExperiment | undefined {
  return labEntries.find((e) => e.slug === slug || e.id === slug);
}
