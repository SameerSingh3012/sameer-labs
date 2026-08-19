/**
 * config/identity.ts
 *
 * Content for the Identity Hero section.
 *
 * Single source of truth for the research laboratory framing.
 * Update this file to change hero copy — no component edits required.
 *
 * All strings here are editorial decisions, not design values.
 * Design values (colours, spacing, radii) live in design/*.ts.
 */

// ─── Laboratory identity ──────────────────────────────────────────────────────

/**
 * The primary identity framing shown in the hero left column.
 */
export const laboratoryIdentity = {
  /** Short identifier above the name — mono, uppercase. */
  classification: "Research Laboratory",
  /** Primary name — large display heading. */
  name: "Sameer Labs",
  /** Subtitle rendered beneath the name. */
  discipline: "Engineering Intelligence",
  /**
   * Mission statement — 1–2 sentences. The core purpose.
   * Reads as a research mission, not a CV summary.
   */
  mission:
    "Investigating the boundary where rigorous software engineering meets machine intelligence. Building systems that observe, reason, and adapt.",
} as const;

// ─── Current research ─────────────────────────────────────────────────────────

/**
 * The active investigation shown in the hero right column.
 * Update this when the current focus area changes.
 */
export const currentResearch = {
  /**
   * The central open question being explored.
   * Should feel like a research hypothesis, not a project description.
   */
  question:
    "How do you build document intelligence systems that know what they don't know?",

  /**
   * The active investigation — a short description of current work.
   */
  investigation:
    "Multi-stage LLM extraction with calibrated confidence scoring. When a model is uncertain, the system routes to a secondary strategy rather than silently failing.",

  /**
   * The current technical focus area (domain label).
   */
  focus: "AI Systems Engineering",

  /**
   * Current operational status of the laboratory.
   */
  status: "Active" as const,

  /**
   * ISO date of the last significant update to this research entry.
   * Displayed as a "last updated" signal to show the lab is live.
   */
  updatedAt: "2025-03-15",
} as const;

// ─── Primary CTAs ─────────────────────────────────────────────────────────────

/**
 * Action links rendered below the mission statement.
 * Order determines visual hierarchy — first item is the primary CTA.
 */
export const heroCTAs = [
  {
    label: "Explore the work",
    href: "/projects",
    variant: "default" as const,
  },
  {
    label: "Explore research",
    href: "/research",
    variant: "outline" as const,
  },
] as const;

// ─── Research status labels ───────────────────────────────────────────────────

/**
 * Display labels for research status values.
 * Extend this map when new status types are added to currentResearch.
 */
export const statusLabels: Record<typeof currentResearch.status, string> = {
  Active: "Active investigation",
} as const;
