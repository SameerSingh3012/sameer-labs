/**
 * components/navigation/breadcrumb/index.tsx
 *
 * Breadcrumb — accessible trail of navigable path segments.
 *
 * WCAG 2.1 SC 2.4.8 (Location) compliant:
 *   - Wrapped in <nav aria-label="Breadcrumb">
 *   - Last item has aria-current="page"
 *   - Separator chevrons are aria-hidden
 *
 * Accepts a flat array of `BreadcrumbItem` objects rather than auto-detecting
 * from the URL — this keeps the component pure and predictable. Pass segments
 * from `usePathname()` parsing at the page level.
 *
 * Server Component — no client JS required.
 * forwardRef on the root <nav> for scroll anchor / measurement use cases.
 */

import * as React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

// ─── Types ────────────────────────────────────────────────────────────────────

export interface BreadcrumbItem {
  /** Visible label. */
  label: string;
  /**
   * Optional href. When absent, the item renders as plain text (current page).
   * The last item in the array should omit `href` — it represents the current page.
   */
  href?: string;
}

export interface BreadcrumbProps extends React.HTMLAttributes<HTMLElement> {
  /** Ordered array of path segments, root → current page. */
  items: BreadcrumbItem[];
  /** Additional class names for the <nav> element. */
  className?: string;
}

// ─── Inline SVG ───────────────────────────────────────────────────────────────

function ChevronRightIcon() {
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
      className="shrink-0 text-[var(--color-border)]"
    >
      <path d="m9 18 6-6-6-6" />
    </svg>
  );
}

// ─── Component ────────────────────────────────────────────────────────────────

/**
 * Breadcrumb navigation component.
 *
 * @param items     - Ordered path segments from root to current page.
 * @param className - Additional class names for the `<nav>` element.
 *
 * @example
 * ```tsx
 * <Breadcrumb
 *   items={[
 *     { label: "Home", href: "/" },
 *     { label: "Projects", href: "/projects" },
 *     { label: "PDF Extraction Tool" },
 *   ]}
 * />
 * ```
 */
export const Breadcrumb = React.forwardRef<HTMLElement, BreadcrumbProps>(
  ({ items, className, ...props }, ref) => {
    if (items.length === 0) return null;

    return (
      <nav
        ref={ref}
        aria-label="Breadcrumb"
        className={cn("flex items-center", className)}
        {...props}
      >
        <ol className="flex flex-wrap items-center gap-1.5" role="list">
          {items.map((item, index) => {
            const isLast = index === items.length - 1;

            return (
              <li
                key={`${item.href ?? item.label}-${index}`}
                className="flex items-center gap-1.5"
              >
                {/* Separator — hidden from screen readers */}
                {index > 0 && <ChevronRightIcon />}

                {isLast || !item.href ? (
                  <span
                    aria-current={isLast ? "page" : undefined}
                    className={cn(
                      "text-sm",
                      isLast
                        ? "font-medium text-[var(--color-foreground)]"
                        : "text-[var(--color-muted-foreground)]",
                    )}
                  >
                    {item.label}
                  </span>
                ) : (
                  <Link
                    href={item.href}
                    className={cn(
                      "text-sm text-[var(--color-muted-foreground)]",
                      "transition-colors duration-[var(--transition-base)]",
                      "hover:text-[var(--color-foreground)]",
                      "focus-visible:outline-none focus-visible:ring-2",
                      "focus-visible:ring-[var(--color-foreground)]",
                      "rounded-[var(--radius-sm)]",
                    )}
                  >
                    {item.label}
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    );
  },
);

Breadcrumb.displayName = "Breadcrumb";
