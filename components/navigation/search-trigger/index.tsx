"use client";

/**
 * components/navigation/search-trigger/index.tsx
 *
 * SearchTrigger — button that opens the command palette.
 *
 * Displays the keyboard shortcut hint (⌘K / Ctrl+K) inline.
 * Calls `onOpen` when clicked — the command palette state is owned by
 * the parent (Navbar), not this component.
 *
 * Server-safe: renders correctly without JS (placeholder button shape).
 * No hardcoded colours — all CSS custom properties.
 */

import * as React from "react";
import { cn } from "@/lib/utils";

// ─── Inline SVG ───────────────────────────────────────────────────────────────

function SearchIcon() {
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
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.35-4.35" />
    </svg>
  );
}

// ─── Types ────────────────────────────────────────────────────────────────────

export interface SearchTriggerProps {
  /** Called when the trigger is clicked. */
  onOpen: () => void;
  /** Additional class names. */
  className?: string;
}

// ─── Component ────────────────────────────────────────────────────────────────

/**
 * Search trigger button.
 *
 * Shows a search icon and keyboard shortcut hint. Calls `onOpen` on click.
 * The command palette itself is rendered by `CommandPalette`.
 *
 * @param onOpen    - Handler to open the command palette.
 * @param className - Additional class names.
 */
export function SearchTrigger({ onOpen, className }: SearchTriggerProps) {
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label="Open command palette (Ctrl+K)"
      className={cn(
        "hidden items-center gap-2 md:inline-flex",
        "h-8 rounded-[var(--radius)] px-3",
        "text-xs text-[var(--color-muted-foreground)]",
        "border border-[var(--color-border)] bg-transparent",
        "transition-colors duration-[var(--transition-base)]",
        "hover:border-[var(--color-foreground)] hover:text-[var(--color-foreground)]",
        "focus-visible:outline-none focus-visible:ring-2",
        "focus-visible:ring-[var(--color-foreground)] focus-visible:ring-offset-1",
        className,
      )}
    >
      <SearchIcon />
      <span>Search</span>
      {/* Keyboard shortcut hint */}
      <kbd
        className={cn(
          "inline-flex h-5 items-center gap-0.5",
          "rounded-[var(--radius-sm)] border border-[var(--color-border)]",
          "bg-[var(--color-muted)] px-1.5",
          "font-mono text-[10px] text-[var(--color-muted-foreground)]",
        )}
        aria-hidden="true"
      >
        <span>⌘</span>
        <span>K</span>
      </kbd>
    </button>
  );
}
