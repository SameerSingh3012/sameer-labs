"use client";

/**
 * components/navigation/theme-toggle/index.tsx
 *
 * ThemeToggle — icon button that cycles between light and dark themes.
 *
 * Integrates with the Theme Engine via `@/hooks/use-theme`.
 * Uses `isMounted` guard to prevent hydration mismatch — renders a
 * stable placeholder (same dimensions) until the client has mounted.
 *
 * Icon choice: Sun for dark mode (click to go light), Moon for light mode
 * (click to go dark). This is the conventional "show what you'll switch TO"
 * pattern.
 *
 * All values: CSS custom properties only.
 */

import * as React from "react";
import { useTheme } from "@/hooks/use-theme";
import { Button } from "@/components/core/button";

// ─── Inline SVGs ──────────────────────────────────────────────────────────────
// lucide-react Sun and Moon are stable exports in v1.x.

function SunIcon() {
  return (
    <svg
      aria-hidden="true"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg
      aria-hidden="true"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  );
}

// ─── Types ────────────────────────────────────────────────────────────────────

export interface ThemeToggleProps {
  /** Additional class names for the button. */
  className?: string;
}

// ─── Component ────────────────────────────────────────────────────────────────

/**
 * Theme toggle button.
 *
 * Renders a ghost icon button. Shows a stable disabled placeholder before
 * hydration to prevent server/client mismatch.
 *
 * @param className - Additional class names forwarded to Button.
 */
export function ThemeToggle({ className }: ThemeToggleProps) {
  const { isDark, setTheme, isMounted } = useTheme();

  // Stable placeholder — same dimensions as the real button.
  if (!isMounted) {
    return (
      <Button
        variant="ghost"
        size="icon-sm"
        aria-label="Toggle theme"
        disabled
        className={className}
      >
        <SunIcon />
      </Button>
    );
  }

  return (
    <Button
      variant="ghost"
      size="icon-sm"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className={className}
    >
      {isDark ? <SunIcon /> : <MoonIcon />}
    </Button>
  );
}
