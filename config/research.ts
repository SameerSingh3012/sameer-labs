/**
 * config/research.ts
 *
 * Research feed entries for Sameer Labs.
 *
 * Each entry represents an active or completed research thread.
 * The feed is ordered newest first — most recent entry at index 0.
 *
 * Stages follow a linear progression:
 *   exploring → hypothesising → investigating → validating → concluded
 *
 * Update this file to add, edit, or archive research entries.
 * No component edits required.
 */

// ─── Types ────────────────────────────────────────────────────────────────────

/**
 * The stage of a research investigation.
 * Ordered from open inquiry to resolved conclusion.
 */
export type ResearchStage =
  "exploring" | "hypothesising" | "investigating" | "validating" | "concluded";

/**
 * A single research entry in the feed.
 */
export interface ResearchEntry {
  /** Unique, stable identifier. Used as React key. */
  id: string;

  /** Target route for the thread or program. */
  href?: string;

  /**
   * The central open question driving this thread.
   * Should read as a genuine research question, not a project title.
   */
  question: string;

  /**
   * The current working hypothesis or framing.
   * What the investigation currently believes to be true.
   */
  hypothesis: string;

  /**
   * Current stage in the research progression.
   */
  currentStage: ResearchStage;

  /**
   * ISO date string of the last meaningful update to this entry.
   * Displayed as a relative or formatted date in the feed.
   */
  updatedAt: string;

  /**
   * Systems, frameworks, or technologies directly involved.
   * Rendered as inline tags.
   */
  relatedSystems: readonly string[];

  /**
   * Slugs or identifiers of related research entries.
   * Used to render cross-reference links.
   */
  relatedResearch: readonly string[];
}

// ─── Stage display metadata ───────────────────────────────────────────────────

/**
 * Display label for each research stage.
 * Used in `ResearchStatus` and `ResearchItem`.
 */
export const stageLabels: Record<ResearchStage, string> = {
  exploring: "Exploring",
  hypothesising: "Hypothesising",
  investigating: "Investigating",
  validating: "Validating",
  concluded: "Concluded",
} as const;

/**
 * Whether a stage is considered "active" (in progress, not concluded).
 * Active entries show the pulsing status indicator.
 */
export const stageIsActive: Record<ResearchStage, boolean> = {
  exploring: true,
  hypothesising: true,
  investigating: true,
  validating: true,
  concluded: false,
} as const;

// ─── Research entries ─────────────────────────────────────────────────────────

/**
 * The complete research feed.
 * Ordered newest first.
 */
export const researchEntries: readonly ResearchEntry[] = [
  {
    id: "document-uncertainty",
    href: "/research/document-uncertainty",
    question:
      "How do you build document intelligence systems that know what they don't know?",
    hypothesis:
      "Calibrated confidence scoring at the field level — not model-level softmax — allows selective routing to secondary strategies. A system that quantifies its own uncertainty is more reliable than one that always returns an answer.",
    currentStage: "investigating",
    updatedAt: "2025-03-15",
    relatedSystems: ["LangChain", "OpenAI", "Zod", "FastAPI"],
    relatedResearch: ["llm-output-schemas"],
  },
  {
    id: "llm-output-schemas",
    href: "/research/llm-output-schemas",
    question:
      "Can structured output schemas eliminate the need for post-hoc validation in LLM pipelines?",
    hypothesis:
      "When the schema is part of the prompt contract rather than a downstream assertion, the model aligns its output format to the schema constraints during generation, reducing extraction errors by moving validation upstream.",
    currentStage: "validating",
    updatedAt: "2025-02-08",
    relatedSystems: ["OpenAI", "Zod", "TypeScript"],
    relatedResearch: ["document-uncertainty"],
  },
  {
    id: "observability-ai-systems",
    href: "/research/program/ai-systems",
    question:
      "What does meaningful observability look like for non-deterministic AI systems?",
    hypothesis:
      "Traditional metrics (latency, error rate) are necessary but insufficient. AI systems require distribution-aware observability — tracking confidence drift, output entropy, and semantic consistency over time.",
    currentStage: "exploring",
    updatedAt: "2025-01-20",
    relatedSystems: ["OpenTelemetry", "PostgreSQL", "Python"],
    relatedResearch: ["document-uncertainty"],
  },
  {
    id: "content-pipeline-architecture",
    href: "/research/program/content-infrastructure",
    question:
      "What is the minimal correct architecture for a type-safe content pipeline in Next.js?",
    hypothesis:
      "Three layers — filesystem, parser, repository — with Zod validation at the boundary and no cross-layer imports. The repository is the only public gateway; pages never touch the filesystem directly.",
    currentStage: "concluded",
    updatedAt: "2024-12-01",
    relatedSystems: ["Next.js", "TypeScript", "Zod", "gray-matter"],
    relatedResearch: [],
  },
] as const;
