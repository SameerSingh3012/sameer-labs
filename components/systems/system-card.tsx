/**
 * components/systems/system-card.tsx
 *
 * SystemCard — Renders a single evolving engineering system (SL-031).
 *
 * Enforces the standardized 4-part structure:
 *   1. What — System identity, title, type, and primary overview.
 *   2. Why — Architectural rationale and technical highlights.
 *   3. Current State — Operational telemetry status badge, metric pills grid, and timestamp.
 *   4. Explore — Deep links to System Spec & Observatory Topology Node.
 *
 * Server Component — no client JS required.
 */

import Link from "next/link";
import type { SystemEntry } from "@/config/systems";
import { systemStatusLabels, systemStatusVariants } from "@/config/systems";
import { formatDate, cn } from "@/lib/utils";
import { Badge } from "@/components/core/badge";
import { cardVariants } from "@/components/core/card";

// ─── Inline SVGs ──────────────────────────────────────────────────────────────

function ArrowRightIcon() {
  return (
    <svg
      aria-hidden="true"
      width="12"
      height="12"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  );
}

function TerminalIcon() {
  return (
    <svg
      aria-hidden="true"
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <polyline points="4 17 10 11 4 5" />
      <line x1="12" y1="19" x2="20" y2="19" />
    </svg>
  );
}

function ObservatoryLinkIcon() {
  return (
    <svg
      aria-hidden="true"
      width="12"
      height="12"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <circle cx="12" cy="12" r="10" />
      <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
      <line x1="2" y1="12" x2="22" y2="12" />
    </svg>
  );
}

// ─── Component ────────────────────────────────────────────────────────────────

interface SystemCardProps {
  system: SystemEntry;
}

export function SystemCard({ system }: SystemCardProps) {
  const {
    id,
    name,
    systemType,
    tagline,
    status,
    overview,
    architectureHighlights,
    metrics,
    techStack,
    updatedAt,
    slug,
  } = system;

  const cardTitleId = `system-card-title-${id}`;

  return (
    <article
      aria-labelledby={cardTitleId}
      className={cn(
        cardVariants(),
        "group relative flex flex-col justify-between p-5 sm:p-6 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-card)] transition-colors duration-200 hover:border-[var(--color-foreground)]",
      )}
    >
      <div>
        {/* ── 1. WHAT: System Header, Title & Overview ────────────────────── */}
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[var(--color-border)] pb-3">
          <div className="flex items-center gap-2">
            <span
              className="text-[var(--color-muted-foreground)]"
              aria-hidden="true"
            >
              <TerminalIcon />
            </span>
            <span className="font-mono text-[10px] uppercase tracking-widest text-[var(--color-muted-foreground)]">
              {systemType}
            </span>
          </div>

          <Badge
            variant={systemStatusVariants[status]}
            className="font-mono text-[10px] uppercase tracking-wider"
          >
            {systemStatusLabels[status]}
          </Badge>
        </div>

        <div className="mb-3">
          <h3
            id={cardTitleId}
            className="text-xl font-bold tracking-tight text-[var(--color-foreground)]"
          >
            {slug ? (
              <Link
                href={`/projects/${slug}`}
                className="transition-colors hover:text-[var(--color-muted-foreground)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-foreground)] rounded-[var(--radius-sm)]"
              >
                {name}
              </Link>
            ) : (
              name
            )}
          </h3>
          <p className="mt-1 font-mono text-xs text-[var(--color-muted-foreground)]">
            {tagline}
          </p>
        </div>

        {/* What Overview */}
        <div className="mb-4 text-xs font-mono text-[var(--color-muted-foreground)]">
          <span className="font-semibold uppercase text-[var(--color-foreground)] mr-1">
            What:
          </span>
          <span className="text-sm font-sans leading-relaxed">{overview}</span>
        </div>

        {/* ── 2. WHY: Architectural Rationale & Technical Highlights ─────── */}
        {architectureHighlights.length > 0 && (
          <div className="mb-4 rounded-[var(--radius-sm)] border border-[var(--color-border)] bg-[var(--color-muted)]/30 p-3.5">
            <p className="mb-2 font-mono text-[10px] uppercase tracking-widest text-[var(--color-foreground)] font-semibold">
              Why / Architectural Highlights:
            </p>
            <ul className="flex flex-col gap-2">
              {architectureHighlights.map((highlight) => (
                <li key={highlight.title} className="text-xs">
                  <span className="font-semibold text-[var(--color-foreground)] font-mono">
                    {highlight.title}:{" "}
                  </span>
                  <span className="text-[var(--color-muted-foreground)]">
                    {highlight.description}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* ── 3. CURRENT STATE: Telemetry Metrics & Status ─────────────── */}
        <div className="mb-4 border-t border-[var(--color-border)] pt-3">
          <p className="mb-2 font-mono text-[10px] uppercase tracking-widest text-[var(--color-muted-foreground)]">
            Current State & Telemetry:
          </p>

          {metrics.length > 0 && (
            <div className="grid grid-cols-3 gap-2 py-1">
              {metrics.map((metric) => (
                <div key={metric.label} className="flex flex-col">
                  <span className="font-mono text-[9px] text-[var(--color-muted-foreground)]">
                    {metric.label}
                  </span>
                  <span className="font-mono text-xs font-semibold text-[var(--color-foreground)]">
                    {metric.value}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* ── 4. EXPLORE: Tech Badges & Deep Link Actions ──────────────────── */}
      <div className="border-t border-[var(--color-border)] pt-4">
        {/* Tech Stack */}
        <ul
          className="mb-3 flex flex-wrap gap-1.5"
          aria-label="Technology Stack"
        >
          {techStack.map((tech) => (
            <li key={tech}>
              <Badge variant="muted" className="font-mono text-[10px]">
                {tech}
              </Badge>
            </li>
          ))}
        </ul>

        <div className="flex items-center justify-between text-xs">
          <time
            dateTime={updatedAt}
            className="font-mono text-[10px] text-[var(--color-muted-foreground)]"
          >
            Evolved {formatDate(updatedAt, { year: "numeric", month: "short" })}
          </time>

          <div className="flex items-center gap-3">
            <Link
              href={`/observatory?node=${id}`}
              className="inline-flex items-center gap-1 font-mono text-[10px] text-[var(--color-muted-foreground)] hover:text-[var(--color-foreground)] transition-colors"
            >
              <ObservatoryLinkIcon /> Node
            </Link>

            {slug && (
              <Link
                href={`/projects/${slug}`}
                className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-[var(--color-foreground)] hover:underline"
              >
                System Spec <ArrowRightIcon />
              </Link>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
