// ─── Navigation ──────────────────────────────────────────────────────────────

export interface NavItem {
  label: string;
  href: string;
  description?: string;
}

// ─── Content – shared ────────────────────────────────────────────────────────

export interface Author {
  name: string;
  role?: string;
}

export interface SEOMeta {
  title: string;
  description: string;
  ogImage?: string;
  noIndex?: boolean;
}

// ─── Project ─────────────────────────────────────────────────────────────────

export type ProjectStatus = "live" | "archived" | "in-progress";

// ── Project sub-types ────────────────────────────────────────────────────────

/** A single quantitative outcome metric. */
export interface ProjectMetricEntry {
  /** Prominent value, e.g. "80%", "18s", "$0.034". */
  value: string;
  /** Short label describing the value. */
  label: string;
  /** Optional supporting context shown below the label. */
  description?: string;
}

/** A single engineering decision record. */
export interface TechnicalDecision {
  /** The decision title / short name. */
  title: string;
  /**
   * The trade-off or context.
   * Plain string — rendered as a paragraph (no MDX compile needed).
   */
  rationale: string;
  /** Optional alternative that was considered and rejected. */
  alternative?: string;
}

/** A project screenshot or diagram entry. */
export interface ProjectScreenshot {
  /** Absolute or root-relative image path. */
  src: string;
  /** Accessible alt text — also rendered as the visible caption. */
  alt: string;
  width: number;
  height: number;
}

/** A single lesson learned entry. */
export interface LessonLearned {
  /** Short heading for the lesson. */
  title: string;
  /** Explanation of the lesson. Plain string. */
  body: string;
}

/** A single future work item. */
export interface FutureWorkItem {
  /** Short title / one-liner. */
  title: string;
  /** Why it matters or what it would unlock. Optional. */
  description?: string;
}

/** A reference to a related project for the sidebar cross-link. */
export interface RelatedProjectRef {
  /** Slug of the related project. Used to build the href. */
  slug: string;
  /** Display title — avoids a second repository lookup at render time. */
  title: string;
  /** One-sentence summary for context. */
  description?: string;
}

// ── Main frontmatter interface ───────────────────────────────────────────────

export interface ProjectFrontmatter {
  slug: string;
  title: string;
  description: string;
  status: ProjectStatus;
  publishedAt: string;
  updatedAt?: string;
  tags: string[];
  primaryTag: string;
  coverImage: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
  liveUrl?: string;
  repoUrl?: string;
  featured: boolean;
  /** When true the project is excluded from all listings. Defaults to false. */
  draft?: boolean;
  architectureSlug?: string;
  relatedPostSlugs?: string[];

  // ── Case study structured fields ──────────────────────────────────────────

  /** Quantitative outcome metrics shown in the sidebar. */
  metrics?: ProjectMetricEntry[];
  /** Structured engineering decision records. */
  technicalDecisions?: TechnicalDecision[];
  /** Screenshots and diagrams for the gallery section. */
  screenshots?: ProjectScreenshot[];
  /** Lessons learned — structured for visual rendering. */
  lessonsLearned?: LessonLearned[];
  /** Planned future work items. */
  futureWork?: FutureWorkItem[];
  /** Cross-links to related projects shown in the sidebar. */
  relatedProjects?: RelatedProjectRef[];
}

// ─── Blog ─────────────────────────────────────────────────────────────────────

export interface BlogFrontmatter {
  slug: string;
  title: string;
  description: string;
  publishedAt: string;
  updatedAt?: string;
  tags: string[];
  coverImage?: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
  featured: boolean;
  draft?: boolean;
  lifecycleStage?: ResearchLifecycleStage;
  relatedSystems?: string[];
  relatedResearch?: string[];
  relatedProjectSlugs?: string[];
  relatedPostSlugs?: string[];
}

// ─── Architecture ─────────────────────────────────────────────────────────────

export interface ArchitectureFrontmatter {
  slug: string;
  title: string;
  description: string;
  publishedAt: string;
  updatedAt?: string;
  tags: string[];
  projectSlug?: string;
  diagramCount: number;
}

// ─── Lab ──────────────────────────────────────────────────────────────────────

export type LabStatus = "active" | "archived";

export type EvidenceLevel = "measured" | "prototype" | "simulation";

export interface LabExperiment {
  id: string;
  slug: string;
  title: string;
  description: string;
  status: LabStatus;
  lifecycleStage: ResearchLifecycleStage;
  evidenceLevel?: EvidenceLevel;
  updatedAt: string;
  tags: readonly string[];
  objective: string;
  method: string;
  observation: string;
  result: string;
  relatedSystems: readonly string[];
  relatedResearch: readonly string[];
  demoUrl?: string;
  repoUrl?: string;
}

export interface LabFrontmatter {
  slug: string;
  title: string;
  description: string;
  publishedAt: string;
  tags: string[];
  status: LabStatus;
  hasInteractiveDemo: boolean;
}

// ─── Timeline ─────────────────────────────────────────────────────────────────

export type TimelineEventType =
  "role" | "project" | "achievement" | "publication";

export interface TimelineEntry {
  id: string;
  date: string;
  title: string;
  description: string;
  type: TimelineEventType;
}

// ─── Research ─────────────────────────────────────────────────────────────────

/**
 * Semantic confidence level in the research hypothesis/findings.
 */
export type ResearchConfidenceState =
  "exploring" | "emerging" | "supported" | "validated";

/**
 * Mandatory Sameer Labs lifecycle stage progression.
 * observe → question → experiment → discover → engineer → evolve
 */
export type ResearchLifecycleStage =
  "observe" | "question" | "experiment" | "discover" | "engineer" | "evolve";

/**
 * Research stage — ordered from open inquiry to resolved conclusion.
 * Retained for backward compatibility with stage display maps.
 */
export type ResearchStage =
  "exploring" | "hypothesising" | "investigating" | "validating" | "concluded";

/**
 * Operational status of a research entry.
 * `active`   — currently being worked on
 * `paused`   — temporarily halted
 * `archived` — closed without conclusion
 * `concluded`— resolved
 */
export type ResearchStatus = "active" | "paused" | "archived" | "concluded";

/**
 * Researcher's confidence level in the current hypothesis (numeric alias).
 */
export type ResearchConfidence = 1 | 2 | 3 | 4 | 5;

/**
 * Frontmatter schema for research MDX files.
 * Located at content/research/*.mdx.
 */
export interface ResearchFrontmatter {
  slug: string;
  /** Short descriptive title for the research thread. */
  title: string;
  /**
   * The research program this thread belongs to.
   * Must match a program id from content/research/config/research-programs.ts.
   */
  program: string;
  /** The central open question driving this thread. */
  question: string;
  /** The current working hypothesis. */
  hypothesis: string;
  /** Mandatory lifecycle stage (observe → question → experiment → discover → engineer → evolve). */
  lifecycleStage: ResearchLifecycleStage;
  /** Semantic confidence state (exploring | emerging | supported | validated). */
  confidenceState: ResearchConfidenceState;
  /** Version string representing the evolutionary iteration (e.g. "v1.2.0"). */
  version: string;
  /** Legacy stage mapping for backward compatibility. */
  stage?: ResearchStage;
  /** Operational status. */
  status: ResearchStatus;
  /** Optional legacy numeric confidence. */
  confidence?: ResearchConfidence;
  /** ISO date string when the research thread was started. */
  started: string;
  /** ISO date string of the last meaningful update / evolution. */
  updated: string;
  /** Technologies, frameworks, or systems directly involved. */
  relatedSystems: string[];
  /** Slugs of related research entries (cross-references). */
  relatedResearch: string[];
  /**
   * Slugs of related thinking/writing entries.
   * Future-ready for Knowledge Graph linking.
   */
  relatedThinking?: string[];
}

/**
 * A research program groups related research threads under a named domain.
 */
export interface ResearchProgram {
  /** Unique stable identifier. */
  id: string;
  /** Display name of the program. */
  name: string;
  /** One-sentence description of the program's focus. */
  description: string;
  /** Whether the program is actively receiving new threads. */
  active: boolean;
}

// ─── Skills ───────────────────────────────────────────────────────────────────

export type SkillProficiency = "proficient" | "expert";

export interface Skill {
  name: string;
  category: string;
  proficiency: SkillProficiency;
}
