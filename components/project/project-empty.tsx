/**
 * components/project/project-empty.tsx
 *
 * Empty state for the project listing page.
 *
 * Shown when:
 *   a) No project MDX files exist in content/projects/
 *   b) All existing projects are marked as drafts
 *
 * Designed to be informative without being alarming — it communicates
 * that content is coming rather than that something broke.
 *
 * Server Component — no client JS required.
 */

// ─── Inline SVG ───────────────────────────────────────────────────────────────

function FolderIcon() {
  return (
    <svg
      aria-hidden="true"
      width="40"
      height="40"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="text-[var(--color-border)]"
    >
      <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
    </svg>
  );
}

// ─── Types ────────────────────────────────────────────────────────────────────

interface ProjectEmptyProps {
  /** Optional custom message override. */
  message?: string;
}

// ─── Component ────────────────────────────────────────────────────────────────

/**
 * Renders the empty state for the project listing.
 *
 * Displayed when no published projects are available. The message is
 * configurable so future filter-based empty states can provide context
 * (e.g. "No projects tagged AI Engineering").
 *
 * @param props.message - Optional override for the body copy.
 */
export function ProjectEmpty({
  message = "No projects published yet. Check back soon.",
}: ProjectEmptyProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={[
        "flex flex-col items-center justify-center",
        "rounded-[var(--radius-lg)] border border-dashed border-[var(--color-border)]",
        "px-8 py-20 text-center",
      ].join(" ")}
    >
      <FolderIcon />
      <p className="mt-4 text-sm text-[var(--color-muted-foreground)]">
        {message}
      </p>
    </div>
  );
}
