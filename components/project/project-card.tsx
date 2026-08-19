/**
 * components/project/project-card.tsx
 *
 * Renders a single project as a card in the project listing.
 *
 * Displays:
 *   - Featured indicator (star icon) when featured === true
 *   - Primary tag label + status badge
 *   - Project title (linked to the detail page)
 *   - Description (truncated to 2 lines via CSS)
 *   - Tag list (first 4 tags, overflow count)
 *   - Published date
 *   - Optional live/repo links
 *
 * Server Component — no client JS required.
 * The entire card surface is a link for accessibility.
 */

import Link from "next/link";
import type { ProjectFrontmatter } from "@/types";
import { formatDate, cn } from "@/lib/utils";
import { Badge } from "@/components/core/badge";

// ─── Constants ────────────────────────────────────────────────────────────────

/** Maximum number of tags to display before showing an overflow count. */
const MAX_VISIBLE_TAGS = 4;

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

function StarIcon() {
  return (
    <svg
      aria-hidden="true"
      width="12"
      height="12"
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
  );
}

function ExternalLinkIcon() {
  return (
    <svg
      aria-hidden="true"
      width="12"
      height="12"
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

function GitHubIcon() {
  return (
    <svg
      aria-hidden="true"
      width="12"
      height="12"
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
    </svg>
  );
}

// ─── Types ────────────────────────────────────────────────────────────────────

interface ProjectCardProps {
  frontmatter: ProjectFrontmatter;
}

// ─── Component ────────────────────────────────────────────────────────────────

/**
 * Project listing card.
 *
 * The card title is an `<h2>` wrapped in a `<Link>`. The entire card has
 * a focusable outline via the title link — secondary links (live, repo)
 * use `tabIndex={0}` and are visually separated.
 *
 * @param props.frontmatter - The validated project frontmatter.
 */
export function ProjectCard({ frontmatter }: ProjectCardProps) {
  const {
    slug,
    title,
    description,
    status,
    primaryTag,
    tags,
    publishedAt,
    featured,
    liveUrl,
    repoUrl,
  } = frontmatter;

  const visibleTags = tags.slice(0, MAX_VISIBLE_TAGS);
  const overflowCount = tags.length - MAX_VISIBLE_TAGS;
  const href = `/projects/${slug}`;

  return (
    <article
      className={cn(
        "group relative flex flex-col",
        "rounded-[var(--radius-lg)] border border-[var(--color-border)]",
        "bg-[var(--color-card)] p-6",
        "transition-colors duration-[var(--transition-base)]",
        "hover:border-[var(--color-foreground)]",
      )}
    >
      {/* Featured indicator */}
      {featured && (
        <span
          className={cn(
            "absolute right-4 top-4",
            "flex items-center gap-1",
            "text-[10px] font-mono font-medium uppercase tracking-wider",
            "text-[var(--color-muted-foreground)]",
          )}
          aria-label="Featured project"
        >
          <StarIcon />
          Featured
        </span>
      )}

      {/* Category + status */}
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <span className="text-[10px] font-mono uppercase tracking-widest text-[var(--color-muted-foreground)]">
          {primaryTag}
        </span>
        <span aria-hidden="true" className="text-[var(--color-border)]">
          /
        </span>
        <Badge variant={STATUS_VARIANTS[status]} className="text-[10px]">
          {STATUS_LABELS[status]}
        </Badge>
      </div>

      {/* Title — primary card link */}
      <h2 className="mb-2 text-base font-semibold leading-snug tracking-tight text-[var(--color-foreground)]">
        <Link
          href={href}
          className={cn(
            "focus-visible:outline-none focus-visible:ring-2",
            "focus-visible:ring-[var(--color-foreground)]",
            "focus-visible:ring-offset-2 rounded-[var(--radius-sm)]",
            // Extend the hit area across the full card
            "after:absolute after:inset-0 after:rounded-[var(--radius-lg)]",
          )}
        >
          {title}
        </Link>
      </h2>

      {/* Description — 3-line clamp */}
      <p className="mb-4 line-clamp-3 flex-1 text-sm leading-relaxed text-[var(--color-muted-foreground)]">
        {description}
      </p>

      {/* Tags */}
      {visibleTags.length > 0 && (
        <ul className="mb-4 flex flex-wrap gap-1.5" aria-label="Technologies">
          {visibleTags.map((tag) => (
            <li key={tag}>
              <Badge variant="muted" className="text-[10px]">
                {tag}
              </Badge>
            </li>
          ))}
          {overflowCount > 0 && (
            <li>
              <Badge variant="muted" className="text-[10px]">
                +{overflowCount}
              </Badge>
            </li>
          )}
        </ul>
      )}

      {/* Footer: date + secondary action links */}
      <div className="flex items-center justify-between gap-4">
        <time
          dateTime={publishedAt}
          className="text-xs text-[var(--color-muted-foreground)]"
        >
          {formatDate(publishedAt, { year: "numeric", month: "short" })}
        </time>

        {/* Secondary links — positioned above the card overlay */}
        {(liveUrl ?? repoUrl) && (
          <div className="relative z-10 flex items-center gap-2">
            {liveUrl && (
              <a
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${title} live (opens in new tab)`}
                className={cn(
                  "flex items-center gap-1 text-xs",
                  "text-[var(--color-muted-foreground)]",
                  "transition-colors hover:text-[var(--color-foreground)]",
                  "focus-visible:outline-none focus-visible:ring-1",
                  "focus-visible:ring-[var(--color-foreground)] rounded",
                )}
              >
                <ExternalLinkIcon />
                Live
              </a>
            )}
            {repoUrl && (
              <a
                href={repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${title} source code on GitHub (opens in new tab)`}
                className={cn(
                  "flex items-center gap-1 text-xs",
                  "text-[var(--color-muted-foreground)]",
                  "transition-colors hover:text-[var(--color-foreground)]",
                  "focus-visible:outline-none focus-visible:ring-1",
                  "focus-visible:ring-[var(--color-foreground)] rounded",
                )}
              >
                <GitHubIcon />
                Code
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
