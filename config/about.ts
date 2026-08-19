/**
 * config/about.ts
 *
 * Canonical configuration for the About page (/about).
 *
 * Contains verified creator identity, laboratory philosophy, the 6-stage
 * research & engineering lifecycle, and core engineering principles.
 */

import type { ResearchLifecycleStage } from "@/types";
import { siteConfig } from "./site";

export interface EngineeringPrinciple {
  id: string;
  number: string;
  title: string;
  thesis: string;
  description: string;
}

export interface LifecycleStageInfo {
  stage: ResearchLifecycleStage;
  label: string;
  icon: string;
  description: string;
  destination: string;
  destinationLabel: string;
}

export interface PlatformAreaInfo {
  name: string;
  href: string;
  badge: string;
  summary: string;
  role: string;
}

export const creatorIdentity = {
  name: siteConfig.author.name,
  role: siteConfig.author.role,
  email: siteConfig.author.email,
  organization: siteConfig.name,
  tagline: siteConfig.tagline,
  summary:
    "Software engineer and systems researcher focused on AI systems engineering, deterministic data pipelines, and high-reliability platform architecture.",
} as const;

export const laboratoryPhilosophy = {
  mission:
    "Sameer Labs is an open engineering and research space investigating the boundary where rigorous software engineering meets machine intelligence.",
  whyItExists:
    "Modern AI applications often rely on unconstrained generation and fragile prompt scripts. Sameer Labs exists to explore how deterministic software invariants, calibrated confidence scoring, and typed architectures turn probabilistic models into production-grade systems.",
  howItThinks:
    "We treat architecture as an empirical discipline: every technical decision begins with an observation, proceeds through structured experimentation, and is validated through reproducible benchmarks and open source artifacts.",
} as const;

export const lifecycleStages: LifecycleStageInfo[] = [
  {
    stage: "observe",
    label: "Observe",
    icon: "🔭",
    description:
      "Monitoring production signals, failure topologies, and latent system constraints across the ecosystem.",
    destination: "/observatory",
    destinationLabel: "Explore Observatory",
  },
  {
    stage: "question",
    label: "Question",
    icon: "❓",
    description:
      "Framing precise engineering hypotheses around uncertainty, latency, and extraction fidelity.",
    destination: "/research",
    destinationLabel: "View Inquiries",
  },
  {
    stage: "experiment",
    label: "Experiment",
    icon: "🧪",
    description:
      "Building focused proof-of-concepts, token benchmarks, and empirical test harnesses.",
    destination: "/lab",
    destinationLabel: "Enter Lab",
  },
  {
    stage: "discover",
    label: "Discover",
    icon: "💡",
    description:
      "Isolating reproducible patterns, optimal confidence thresholds, and architectural insights.",
    destination: "/research",
    destinationLabel: "Review Discoveries",
  },
  {
    stage: "engineer",
    label: "Engineer",
    icon: "⚙️",
    description:
      "Codifying findings into production systems, type-safe APIs, and zero-overhead design systems.",
    destination: "/projects",
    destinationLabel: "Inspect Projects",
  },
  {
    stage: "evolve",
    label: "Evolve",
    icon: "🔄",
    description:
      "Feeding production metrics back into the Knowledge Graph to inform the next cycle of investigation.",
    destination: "/observatory",
    destinationLabel: "Track Evolution",
  },
];

export const engineeringPrinciples: EngineeringPrinciple[] = [
  {
    id: "empirical-verification",
    number: "01",
    title: "Empirical Verification over Assertion",
    thesis: "Architectural claims must be backed by measurable telemetry.",
    description:
      "Rather than relying on theoretical assumptions, we evaluate systems through repeatable benchmarks, latency histograms, and field-level accuracy audits.",
  },
  {
    id: "deterministic-bounds",
    number: "02",
    title: "Deterministic Bounds for Probabilistic Systems",
    thesis: "Constrain model generation with strict type invariants.",
    description:
      "Language models are reasoning components, not unstructured databases. We enclose probabilistic outputs with schema validation, geometric bounding, and invariant checks.",
  },
  {
    id: "transparent-failure-routing",
    number: "03",
    title: "Calibrated Uncertainty & Transparent Routing",
    thesis:
      "Silent hallucinations are failures; explicit uncertainty is actionable.",
    description:
      "Systems should calculate confidence at the field level, auto-accepting high-certainty paths while routing ambiguous outputs to secondary arbitration or targeted review.",
  },
  {
    id: "zero-runtime-overhead",
    number: "04",
    title: "Zero-Runtime Overhead by Design",
    thesis: "Compile specifications to native browser primitives.",
    description:
      "By bridging TypeScript token constants into standard CSS custom properties at build time, UI architecture eliminates runtime library bloat and layout shift.",
  },
];

export const platformAreas: PlatformAreaInfo[] = [
  {
    name: "Projects",
    href: "/projects",
    badge: "Production",
    summary:
      "Complete production case studies with quantitative metrics and architectural decision records.",
    role: "Where engineered systems run at scale.",
  },
  {
    name: "Research",
    href: "/research",
    badge: "Inquiry",
    summary:
      "Structured laboratory programs tracking central questions, hypotheses, and evolutions.",
    role: "Where engineering questions are formulated.",
  },
  {
    name: "Engineering Lab",
    href: "/lab",
    badge: "Experimental",
    summary:
      "Interactive trials, 4-quadrant notebook empirical records, and runtime benchmarks.",
    role: "Where hypotheses are empirically tested.",
  },
  {
    name: "Observatory",
    href: "/observatory",
    badge: "Interactive Graph",
    summary:
      "Interactive SVG knowledge map surfacing multi-hop relationships across the platform.",
    role: "Where system topology is mapped and navigated.",
  },
  {
    name: "Engineering Blog",
    href: "/blog",
    badge: "Writing",
    summary:
      "Long-form technical articles detailing multi-stage extraction, tokens, and system design.",
    role: "Where discoveries and methodologies are published.",
  },
];
