/**
 * config/systems.ts
 *
 * Configuration-driven data model for the Systems Experience section (SL-025).
 *
 * Represents core engineering systems (Astra, PranaQuant, Engineering Drawing
 * Intelligence, and MoveEase) as dynamic, evolving platforms rather than static
 * portfolio projects.
 *
 * Update this file to modify system telemetry, metrics, or architecture highlights.
 */

import type { ResearchLifecycleStage } from "@/types";

/**
 * Operational evolution status of an engineering system.
 */
export type SystemStatus =
  "production" | "active-evolution" | "scaling" | "validating";

/**
 * Quantitative system metric record.
 */
export interface SystemMetric {
  /** Metric label (e.g. "Latency", "Accuracy", "Throughput"). */
  label: string;
  /** Value string (e.g. "18ms", "99.4%", "1.2M events/sec"). */
  value: string;
  /** Optional change indicator or context (e.g. "↓ 80% manual effort"). */
  trend?: string;
}

/**
 * Key architectural decision or design highlight.
 */
export interface SystemArchitectureHighlight {
  title: string;
  description: string;
}

/**
 * Full record for an evolving engineering system.
 */
export interface SystemEntry {
  /** Unique stable identifier. Used as React key. */
  id: string;
  /** Display name of the system. */
  name: string;
  /** High-level system classification or category. */
  systemType: string;
  /** One-line summary tagline. */
  tagline: string;
  /** Current operational status. */
  status: SystemStatus;
  /** Canonical semantic lifecycle stage. */
  lifecycleStage: ResearchLifecycleStage;
  /** Semantic version string. */
  version: string;
  /** Comprehensive system overview and core engineering objective. */
  overview: string;
  /** Key technical architecture highlights. */
  architectureHighlights: readonly SystemArchitectureHighlight[];
  /** Live or benchmarked performance metrics. */
  metrics: readonly SystemMetric[];
  /** Core technology stack components. */
  techStack: readonly string[];
  /** ISO date string of last system update. */
  updatedAt: string;
  /** Optional slug linking to detailed case study page. */
  slug?: string;
}

// ─── Metadata Maps ────────────────────────────────────────────────────────────

export const systemStatusLabels: Record<SystemStatus, string> = {
  production: "Production Live",
  "active-evolution": "Active Evolution",
  scaling: "Scaling Phase",
  validating: "Validation Phase",
} as const;

export const systemStatusVariants: Record<
  SystemStatus,
  "default" | "secondary" | "outline" | "muted"
> = {
  production: "default",
  "active-evolution": "secondary",
  scaling: "outline",
  validating: "muted",
} as const;

// ─── Systems Data ─────────────────────────────────────────────────────────────

/**
 * The 4 core systems featured on the homepage.
 */
export const systemEntries: readonly SystemEntry[] = [
  {
    id: "astra",
    name: "Astra",
    systemType: "Autonomous Workflow Engine",
    tagline:
      "Deterministic AI agent orchestration and fault-tolerant state machine engine.",
    status: "production",
    lifecycleStage: "engineer",
    version: "v1.2.0",
    overview:
      "A production-grade agent execution system designed for reliable multi-step AI workflows. Features field-level confidence validation, automatic retry fallback loops, and dynamic task scheduling.",
    architectureHighlights: [
      {
        title: "Deterministic State Machines",
        description:
          "Replaces arbitrary chain execution with explicit state transition graphs and strict Zod schema validation boundaries.",
      },
      {
        title: "Calibrated Uncertainty Routing",
        description:
          "Quantifies field-level extraction confidence to trigger secondary validation passes prior to human-in-the-loop escalation.",
      },
    ],
    metrics: [
      {
        label: "Execution Latency",
        value: "18s",
        trend: "↓ 80% processing time",
      },
      {
        label: "Extraction Accuracy",
        value: "98.6%",
        trend: "↑ 14% vs single-pass",
      },
      {
        label: "Manual Review",
        value: "1.4%",
        trend: "↓ 80% human intervention",
      },
    ],
    techStack: [
      "Python",
      "FastAPI",
      "LangChain",
      "OpenAI",
      "Redis",
      "PostgreSQL",
      "Docker",
    ],
    updatedAt: "2025-08-02",
    slug: "astra",
  },
  {
    id: "pranaquant",
    name: "PranaQuant",
    systemType: "Quantitative Signal Platform",
    tagline:
      "High-frequency physiological signal analysis & real-time telemetry streaming pipeline.",
    status: "active-evolution",
    lifecycleStage: "evolve",
    version: "v0.8.0",
    overview:
      "A quantitative bio-signal processor capable of ingesting high-rate sensor streams, applying adaptive digital filtering, and surfacing predictive health risk indicators in real time.",
    architectureHighlights: [
      {
        title: "Streaming Signal Filters",
        description:
          "Low-latency Butterworth and wavelet transformation pipelines running on continuous time-series data streams.",
      },
      {
        title: "Event-Driven Telemetry",
        description:
          "Decoupled ingestion layer using Redis Streams and WebSockets to broadcast low-jitter metrics to monitoring dashboards.",
      },
    ],
    metrics: [
      {
        label: "Ingestion Rate",
        value: "50k/s",
        trend: "Zero buffer drop rate",
      },
      {
        label: "Stream Latency",
        value: "<12ms",
        trend: "Real-time edge delivery",
      },
      { label: "Filter Precision", value: "99.2%", trend: "Noise suppression" },
    ],
    techStack: [
      "TypeScript",
      "Next.js",
      "Node.js",
      "Redis Streams",
      "TimescaleDB",
      "TailwindCSS",
    ],
    updatedAt: "2025-07-28",
  },
  {
    id: "engineering-drawing-intelligence",
    name: "Engineering Drawing Intelligence",
    systemType: "Computer Vision CAD Engine",
    tagline:
      "Automated vector & raster blueprint parsing with structural bill-of-materials extraction.",
    status: "scaling",
    lifecycleStage: "engineer",
    version: "v1.0.0",
    overview:
      "A spatial computer vision system designed to parse high-resolution engineering schematics, segment geometric elements, and construct structured hierarchical component manifests.",
    architectureHighlights: [
      {
        title: "Hierarchical Spatial Segmentation",
        description:
          "Combines contour analysis with deep vision models to isolate title blocks, annotations, and spatial schematics.",
      },
      {
        title: "Graph-Based BOM Generation",
        description:
          "Transforms spatial relationships between component vectors into unified relational dependency graphs.",
      },
    ],
    metrics: [
      {
        label: "Parse Resolution",
        value: "12,000px",
        trend: "Ultra-HD engineering PDF support",
      },
      {
        label: "BOM Extraction",
        value: "96.4%",
        trend: "Automated component indexing",
      },
      { label: "Speedup", value: "15x", trend: "Vs manual CAD audit" },
    ],
    techStack: ["Python", "PyTorch", "OpenCV", "FastAPI", "Zod", "Docker"],
    updatedAt: "2025-07-15",
    slug: "engineering-drawing-intelligence",
  },
  {
    id: "moveease",
    name: "MoveEase",
    systemType: "Kinematics & Motion Platform",
    tagline:
      "Real-time pose estimation and adaptive movement mechanics evaluation system.",
    status: "validating",
    lifecycleStage: "experiment",
    version: "v0.4.0",
    overview:
      "A biomechanical kinematics engine analyzing human movement patterns via mobile video streams, computing joint angles, acceleration profiles, and physical strain indices on the fly.",
    architectureHighlights: [
      {
        title: "Client-Side Motion Estimation",
        description:
          "Runs lightweight pose estimation models in-browser using WebAssembly to eliminate latency and preserve privacy.",
      },
      {
        title: "Kinematic Angle Calculation",
        description:
          "Transforms 2D joint landmark coordinates into 3D vectors to detect anatomical alignment deviations.",
      },
    ],
    metrics: [
      {
        label: "Inference Latency",
        value: "16ms",
        trend: "60 FPS browser inference",
      },
      {
        label: "Privacy Rating",
        value: "100%",
        trend: "Zero server video transmission",
      },
      {
        label: "Angle Error Margin",
        value: "<1.5°",
        trend: "Validated against goniometry",
      },
    ],
    techStack: [
      "TypeScript",
      "React",
      "MediaPipe",
      "Wasm",
      "Canvas API",
      "CSS Modules",
    ],
    updatedAt: "2025-06-30",
  },
] as const;
