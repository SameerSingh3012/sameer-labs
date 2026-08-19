/**
 * components/project/project-filter.tsx
 *
 * UI-only filter bar for the project listing page.
 *
 * Renders the available primary tags as a horizontal scrollable pill row.
 * An "All" pill is always present and shown as active when no tag filter
 * is applied.
 *
 * SCOPE — Ticket 3.2:
 *   This component is UI-only. It renders the correct structure and
 *   accessible markup but filter interactivity (URL param-based filtering)
 *   is deferred to Ticket 3.3. When interactivity is added, this component
 *   will be converted to a Client Component with an `activeTag` prop wired
 *   to `useSearchParams` / `useRouter`.
 *
 * Server Component — no interactivity in this ticket.
 */

// ─── Types ────────────────────────────────────────────────────────────────────

interface ProjectFilterProps {
  /**
   * Deduplicated list of `primaryTag` values from `getProjectCollection()`.
   * Rendered as individual filter pills alongside the always-present "All".
   */
  availableTags: string[];
  /** Count of all visible projects — shown in the "All" pill label. */
  totalCount: number;
}

// ─── Component ────────────────────────────────────────────────────────────────

/**
 * Renders a horizontal scrollable pill row of category filter options.
 *
 * The "All" pill is always active in this ticket. Tag pills are rendered
 * but non-interactive until Ticket 3.3 wires up URL-based filtering.
 *
 * Accessible: the filter group is wrapped in a `<nav>` with an aria-label.
 * The active pill has `aria-current="true"` to communicate its state to
 * screen readers.
 *
 * @param props.availableTags - Primary tag values to render as pills.
 * @param props.totalCount    - Total project count shown in the "All" pill.
 */
export function ProjectFilter({
  availableTags,
  totalCount,
}: ProjectFilterProps) {
  if (availableTags.length === 0) return null;

  return (
    <nav
      aria-label="Filter projects by category"
      className="mb-8 overflow-x-auto"
    >
      <ul className="flex items-center gap-2 pb-1" role="list">
        {/* "All" pill — always active in this ticket */}
        <li>
          <span
            role="button"
            aria-current="true"
            aria-label={`All projects, ${totalCount} total`}
            className={[
              "inline-flex items-center gap-1.5",
              "rounded-full px-3.5 py-1.5",
              "text-xs font-medium whitespace-nowrap",
              "border border-[var(--color-foreground)]",
              "bg-[var(--color-foreground)] text-[var(--color-background)]",
              "cursor-default select-none",
            ].join(" ")}
          >
            All
            <span className="tabular-nums opacity-70">{totalCount}</span>
          </span>
        </li>

        {/* Category pills */}
        {availableTags.map((tag) => (
          <li key={tag}>
            <span
              role="button"
              aria-label={`Filter by ${tag}`}
              aria-current="false"
              className={[
                "inline-flex items-center",
                "rounded-full px-3.5 py-1.5",
                "text-xs font-medium whitespace-nowrap",
                "border border-[var(--color-border)]",
                "bg-transparent text-[color:var(--color-muted-foreground)]",
                // Hover style — ready for Ticket 3.3 interactivity
                "hover:border-[var(--color-foreground)]",
                "hover:text-[color:var(--color-foreground)]",
                "transition-colors duration-[var(--transition-base)]",
                "cursor-not-allowed select-none",
              ].join(" ")}
              title="Tag filtering coming soon"
            >
              {tag}
            </span>
          </li>
        ))}
      </ul>
    </nav>
  );
}
