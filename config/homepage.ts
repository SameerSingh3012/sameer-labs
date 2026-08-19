/**
 * config/homepage.ts
 *
 * Static data for homepage sections that do not come from the content
 * pipeline. These values are hardcoded here (not in MDX or frontmatter)
 * because they represent the site owner's identity and expertise —
 * content that changes infrequently and benefits from TypeScript
 * validation at build time.
 *
 * Update this file to change homepage copy. No component edits required.
 */

// ─── Capabilities ─────────────────────────────────────────────────────────────

export interface Capability {
  /** Short domain label. */
  title: string;
  /** 1–2 sentence description of what this covers. */
  description: string;
  /** Monospace abbreviation shown as a visual accent (e.g. "01"). */
  index: string;
}

/**
 * Engineering capability domains displayed in the Capabilities section.
 * Ordered by strategic importance.
 */
export const capabilities: Capability[] = [
  {
    index: "01",
    title: "AI Systems Engineering",
    description:
      "LLM orchestration pipelines, structured extraction, confidence-scored outputs, and production-grade AI system design.",
  },
  {
    index: "02",
    title: "Full-Stack Architecture",
    description:
      "End-to-end product engineering with Next.js, React, TypeScript, and scalable backend services.",
  },
  {
    index: "03",
    title: "System Design",
    description:
      "Distributed systems, API design, data modelling, and architecture decision records built to last.",
  },
  {
    index: "04",
    title: "Developer Tooling",
    description:
      "CLI tools, workflow automation, and internal platforms that reduce engineering friction at scale.",
  },
  {
    index: "05",
    title: "Technical Writing",
    description:
      "Engineering case studies, architecture documentation, and technical content that communicates decisions clearly.",
  },
  {
    index: "06",
    title: "Performance Engineering",
    description:
      "Profiling, query optimisation, caching strategies, and measured performance improvements in production.",
  },
];

// ─── Philosophy ───────────────────────────────────────────────────────────────

export interface PhilosophyPillar {
  /** Principle title. */
  title: string;
  /** 2–3 sentence explanation. */
  body: string;
}

/**
 * Engineering philosophy pillars for the Philosophy section.
 */
export const philosophyPillars: PhilosophyPillar[] = [
  {
    title: "Measure before you optimise",
    body: "Every performance claim should be backed by a number. Intuition identifies candidates for improvement; measurement identifies which ones actually matter. Profiling before optimising is not optional.",
  },
  {
    title: "Systems over heroics",
    body: "A process that works when you are tired beats a brilliant solution that requires focus to execute correctly. Good engineering builds systems that degrade gracefully, not individuals who never make mistakes.",
  },
  {
    title: "Write for the person who comes next",
    body: "Code is read far more often than it is written. The most valuable thing you can leave in a codebase is not a clever abstraction — it is a clear explanation of why a decision was made.",
  },
  {
    title: "Ship, then improve",
    body: "Perfect is the enemy of shipped. A working system in production with known limitations is more valuable than an ideal design that never launches. Iteration requires something to iterate on.",
  },
];
