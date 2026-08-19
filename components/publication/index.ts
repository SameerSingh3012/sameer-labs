/**
 * components/publication/index.ts
 *
 * SL-035 — Barrel export for publication primitive components.
 *
 * All six publication primitives are exported from this file.
 * Import individually for tree-shaking or from this barrel for convenience.
 *
 * Usage in MDX (via mdx-components.tsx custom components):
 *   import { PublicationCallout, EvidenceBlock } from "@/components/publication";
 *
 * RSC-compatible: all components in this directory are server components.
 */

export { PublicationCallout } from "./publication-callout";
export type {
  PublicationCalloutProps,
  CalloutVariant,
} from "./publication-callout";

export { EvidenceBlock } from "./evidence-block";
export type {
  EvidenceBlockProps,
  EvidenceClassification,
  EvidenceType,
} from "./evidence-block";

export { ADRCard } from "./adr-card";
export type { ADRCardProps } from "./adr-card";

export { BenchmarkCard } from "./benchmark-card";
export type {
  BenchmarkCardProps,
  BenchmarkClassification,
} from "./benchmark-card";

export { EngineeringTimeline } from "./engineering-timeline";
export type {
  EngineeringTimelineProps,
  TimelineStage,
  LifecycleStage,
} from "./engineering-timeline";

export { ResearchNote } from "./research-note";
export type { ResearchNoteProps } from "./research-note";
