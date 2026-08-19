/**
 * components/project/project-header.tsx
 *
 * Renders the top-of-page header for a project case study.
 *
 * Displays:
 *   - Status badge (live / in-progress / archived)
 *   - Primary tag / category label
 *   - Project title (h1)
 *   - Description
 *   - Published / updated dates
 *   - Optional live URL and repo URL action buttons
 *
 * Server Component — no client JS required.
 */

import Link from "next/link";
import type { ProjectFrontmatter } from "@/types";
import { formatDate } from "@/lib/utils";
import { Badge } from "@/components/core/badge";
import { Button } from "@/components/core/button";
import { Divider } from "@/components/core/divider";

// ─── Status config ────────────────────────────────────────────────────────────

const STATUS_LABELS: Record<ProjectFrontmatter["status"], string> = {
  live: "Live",
  "in-progress": "In Progress",
  archived: "Archived",
};

const STATUS_VARIANTS: Record<
  ProjectFrontmatter["status"],
  "default" | "secondary" | "outline" | "muted"
> = {
  live: "default",
  "in-progress": "secondary",
  archived: "muted",
};

// ─── Inline SVGs ──────────────────────────────────────────────────────────────

/** External link icon (16×16). */
function ExternalLinkIcon() {
  return (
    <svg
      aria-hidden="true"
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
      <polyline points="15 3 21 3 21 9" />
      <line x1="10" y1="14" x2="21" y2="3" />
    </svg>
  );
}

/** GitHub mark icon (16×16). */
function GitHubIcon() {
  return (
    <svg
      aria-hidden="true"
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
    </svg>
  );
}

/** Back arrow icon (16×16). */
function ArrowLeftIcon() {
  return (
    <svg
      aria-hidden="true"
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <line x1="19" y1="12" x2="5" y2="12" />
      <polyline points="12 19 5 12 12 5" />
    </svg>
  );
}

// ─── Types ────────────────────────────────────────────────────────────────────

interface ProjectHeaderProps {
  frontmatter: ProjectFrontmatter;
}

// ─── Component ────────────────────────────────────────────────────────────────

/**
 * Top-of-page header for a project case study page.
 *
 * Renders project identity, status, dates, and primary action links.
 * Designed to sit above the MDX body content.
 *
 * @param props.frontmatter - The validated project frontmatter from the repository.
 */
export function ProjectHeader({ frontmatter }: ProjectHeaderProps) {
  const {
    title,
    description,
    status,
    primaryTag,
    publishedAt,
    updatedAt,
    liveUrl,
    repoUrl,
  } = frontmatter;

  return (
    <header className="mb-12">
      {/* Back link */}
      <div className="mb-8">
        <Button asChild variant="ghost" size="sm" className="-ml-2">
          <Link href="/projects">
            <ArrowLeftIcon />
            All projects
          </Link>
        </Button>
      </div>

      {/* Category + status row */}
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <span className="text-xs font-mono uppercase tracking-widest text-[var(--color-muted-foreground)]">
          {primaryTag}
        </span>
        <span aria-hidden="true" className="text-[var(--color-border)]">
          /
        </span>
        <Badge variant={STATUS_VARIANTS[status]}>{STATUS_LABELS[status]}</Badge>
      </div>

      {/* Title */}
      <h1 className="mb-4 font-semibold leading-tight tracking-tight text-[var(--color-foreground)]">
        {title}
      </h1>

      {/* Description */}
      <p className="mb-6 max-w-2xl text-lg leading-relaxed text-[var(--color-muted-foreground)]">
        {description}
      </p>

      {/* Dates */}
      <div className="mb-6 flex flex-wrap items-center gap-x-5 gap-y-1 text-sm text-[var(--color-muted-foreground)]">
        <span>
          <span className="font-medium text-[var(--color-foreground)]">
            Published{" "}
          </span>
          <time dateTime={publishedAt}>{formatDate(publishedAt)}</time>
        </span>

        {updatedAt && (
          <span>
            <span className="font-medium text-[var(--color-foreground)]">
              Updated{" "}
            </span>
            <time dateTime={updatedAt}>{formatDate(updatedAt)}</time>
          </span>
        )}
      </div>

      {/* Action links */}
      {(liveUrl ?? repoUrl) && (
        <div className="mb-8 flex flex-wrap items-center gap-3">
          {liveUrl && (
            <Button asChild variant="default" size="sm">
              <a href={liveUrl} target="_blank" rel="noopener noreferrer">
                <ExternalLinkIcon />
                View live
                <span className="sr-only"> (opens in new tab)</span>
              </a>
            </Button>
          )}
          {repoUrl && (
            <Button asChild variant="outline" size="sm">
              <a href={repoUrl} target="_blank" rel="noopener noreferrer">
                <GitHubIcon />
                Source code
                <span className="sr-only"> (opens in new tab)</span>
              </a>
            </Button>
          )}
        </div>
      )}

      <Divider />
    </header>
  );
}
