/**
 * components/project/project-navigation.tsx
 *
 * Bottom-of-page navigation for a project case study.
 *
 * Renders:
 *   - An optional "Previous project" link (left)
 *   - An optional "Next project" link (right)
 *   - A centred "All projects" link when both prev/next are absent
 *
 * All links are optional. Pass only the ones available at render time.
 * The project listing page (Ticket 3.2) will supply prev/next slugs;
 * for now, only the fallback "All projects" link is used.
 *
 * Server Component — no client JS required.
 */

import Link from "next/link";
import { cn } from "@/lib/utils";

// ─── Inline SVGs ──────────────────────────────────────────────────────────────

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

function ArrowRightIcon() {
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
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  );
}

// ─── Types ────────────────────────────────────────────────────────────────────

interface AdjacentProject {
  /** The project slug used to build the href. */
  slug: string;
  /** The project title shown as the link label. */
  title: string;
}

interface ProjectNavigationProps {
  /** The project that comes before this one (newer by date). */
  previous?: AdjacentProject;
  /** The project that comes after this one (older by date). */
  next?: AdjacentProject;
}

// ─── Component ────────────────────────────────────────────────────────────────

/**
 * Renders bottom-of-page navigation between project case studies.
 *
 * Displays prev/next project links when available. Falls back to a single
 * centred "All projects" link when neither is provided.
 *
 * @param props.previous - Adjacent newer project (optional).
 * @param props.next     - Adjacent older project (optional).
 */
export function ProjectNavigation({ previous, next }: ProjectNavigationProps) {
  const hasSiblings = previous ?? next;

  return (
    <nav
      aria-label="Project navigation"
      className="mt-16 border-t border-[var(--color-border)] pt-10"
    >
      {hasSiblings ? (
        <div className="flex items-start justify-between gap-6">
          {/* Previous (newer) */}
          <div className="flex-1">
            {previous && (
              <Link
                href={`/projects/${previous.slug}`}
                className={cn(
                  "group flex flex-col gap-1",
                  "text-sm text-[var(--color-muted-foreground)]",
                  "transition-colors hover:text-[var(--color-foreground)]",
                )}
              >
                <span className="flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider">
                  <ArrowLeftIcon />
                  Previous
                </span>
                <span className="font-medium text-[var(--color-foreground)] group-hover:underline underline-offset-2">
                  {previous.title}
                </span>
              </Link>
            )}
          </div>

          {/* Next (older) */}
          <div className="flex-1 text-right">
            {next && (
              <Link
                href={`/projects/${next.slug}`}
                className={cn(
                  "group inline-flex flex-col gap-1",
                  "text-sm text-[var(--color-muted-foreground)]",
                  "transition-colors hover:text-[var(--color-foreground)]",
                )}
              >
                <span className="flex items-center justify-end gap-1.5 text-xs font-mono uppercase tracking-wider">
                  Next
                  <ArrowRightIcon />
                </span>
                <span className="font-medium text-[var(--color-foreground)] group-hover:underline underline-offset-2">
                  {next.title}
                </span>
              </Link>
            )}
          </div>
        </div>
      ) : (
        /* Fallback — no siblings available yet */
        <div className="flex justify-center">
          <Link
            href="/projects"
            className={cn(
              "flex items-center gap-2 text-sm",
              "text-[var(--color-muted-foreground)]",
              "transition-colors hover:text-[var(--color-foreground)]",
            )}
          >
            <ArrowLeftIcon />
            All projects
          </Link>
        </div>
      )}
    </nav>
  );
}
