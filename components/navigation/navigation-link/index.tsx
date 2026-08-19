"use client";

/**
 * components/navigation/navigation-link/index.tsx
 *
 * NavigationLink — active-aware anchor for use in nav lists.
 *
 * Features:
 *   - Reads `usePathname()` to determine the active state.
 *   - Renders a shared Framer Motion `layoutId` node-indicator dot when active.
 *     The dot is positioned below the label, creating the connected-node motif.
 *   - Forwards the ref to the underlying `<a>` element.
 *   - All colours and radii from CSS custom properties.
 *
 * The `layoutId` prop must be shared across all `NavigationLink` instances
 * in the same nav group so the indicator animates between them.
 */

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

// ─── Types ────────────────────────────────────────────────────────────────────

export interface NavigationLinkProps {
  /** The route to navigate to. */
  href: string;
  /** Link label. */
  children: React.ReactNode;
  /**
   * Shared Framer Motion layout ID for the active-state node indicator.
   * All NavigationLinks in the same nav group must share the same value.
   * @default "nav-node"
   */
  indicatorId?: string;
  /** Additional class names for the anchor element. */
  className?: string;
  /** Called after the link is clicked — use to close mobile menus. */
  onClick?: () => void;
  /**
   * Layout variant.
   * - `"desktop"` — inline horizontal, node indicator below label
   * - `"mobile"` — block stacked, full-width, no dot indicator
   */
  variant?: "desktop" | "mobile";
  /** Optional description shown beneath the label in mobile layout. */
  description?: string;
}

// ─── Component ────────────────────────────────────────────────────────────────

/**
 * Active-aware navigation link with a shared-layout node indicator.
 *
 * The node indicator (a small filled dot) is the active-state motif.
 * It uses `motion.span` with `layoutId` so it smoothly translates between
 * links as the user navigates — no underline, no background pill.
 *
 * @param href        - Destination route.
 * @param indicatorId - Shared layoutId for Framer Motion. Defaults to "nav-node".
 * @param variant     - "desktop" (dot indicator) or "mobile" (full-width row).
 */
export const NavigationLink = React.forwardRef<
  HTMLAnchorElement,
  NavigationLinkProps
>(
  (
    {
      href,
      children,
      indicatorId = "nav-node",
      className,
      onClick,
      variant = "desktop",
      description,
    },
    ref,
  ) => {
    const pathname = usePathname();
    const isActive =
      href === "/" ? pathname === "/" : pathname.startsWith(href);

    if (variant === "mobile") {
      return (
        <Link
          ref={ref}
          href={href}
          onClick={onClick}
          aria-current={isActive ? "page" : undefined}
          className={cn(
            "flex flex-col gap-0.5",
            "rounded-[var(--radius)] px-3 py-3",
            "transition-colors duration-[var(--transition-base)]",
            "focus-visible:outline-none focus-visible:ring-2",
            "focus-visible:ring-[var(--color-foreground)]",
            isActive
              ? "bg-[var(--color-muted)] text-[var(--color-foreground)]"
              : "text-[var(--color-muted-foreground)] hover:bg-[var(--color-muted)] hover:text-[var(--color-foreground)]",
            className,
          )}
        >
          <span className="text-sm font-medium">{children}</span>
          {description && (
            <span className="text-xs text-[var(--color-muted-foreground)]">
              {description}
            </span>
          )}
        </Link>
      );
    }

    // Desktop: inline pill with node-dot indicator beneath label
    return (
      <Link
        ref={ref}
        href={href}
        onClick={onClick}
        aria-current={isActive ? "page" : undefined}
        className={cn(
          "relative flex flex-col items-center gap-1",
          "px-3 py-2",
          "text-sm rounded-[var(--radius)]",
          "transition-colors duration-[var(--transition-base)]",
          "focus-visible:outline-none focus-visible:ring-2",
          "focus-visible:ring-[var(--color-foreground)] focus-visible:ring-offset-1",
          isActive
            ? "text-[var(--color-foreground)] font-medium"
            : "text-[var(--color-muted-foreground)] hover:text-[var(--color-foreground)]",
          className,
        )}
      >
        <span>{children}</span>

        {/* Node indicator — shared layoutId creates animated transition */}
        <span className="h-1 w-full flex items-center justify-center">
          {isActive && (
            <motion.span
              layoutId={indicatorId}
              className="block h-1 w-1 rounded-full bg-[var(--color-foreground)]"
              transition={{
                type: "spring",
                stiffness: 380,
                damping: 30,
              }}
            />
          )}
        </span>
      </Link>
    );
  },
);

NavigationLink.displayName = "NavigationLink";
