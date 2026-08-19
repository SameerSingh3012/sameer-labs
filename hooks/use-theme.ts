"use client";

/**
 * hooks/use-theme.ts
 *
 * Typed wrapper around next-themes `useTheme` for Sameer Labs.
 *
 * Why wrap?
 *   - Narrows the `theme` and `resolvedTheme` strings to the project's
 *     known `Theme` union type, eliminating `string | undefined` handling
 *     at every call site.
 *   - Adds `isDark` and `isLight` boolean shortcuts derived from
 *     `resolvedTheme` (which always reflects the OS preference when "system"
 *     is active, unlike `theme` which would be "system").
 *   - Exposes `isMounted` so components can guard against hydration mismatch
 *     without implementing their own `useState` + `useEffect` pattern.
 *   - Provides `cycleTheme` — steps through light → dark → system in order.
 *
 * Hydration note:
 *   `isMounted` starts as `false` on the server and becomes `true` after the
 *   first `useEffect`. Components that render theme-dependent UI should either:
 *     a) Render a neutral placeholder when `!isMounted` (preferred), or
 *     b) Use `suppressHydrationWarning` on the element (acceptable for icons).
 *
 * Usage:
 * ```tsx
 * "use client";
 * import { useTheme } from "@/hooks/use-theme";
 *
 * function MyComponent() {
 *   const { isDark, setTheme, isMounted } = useTheme();
 *   if (!isMounted) return <Skeleton />;
 *   return <button onClick={() => setTheme(isDark ? "light" : "dark")}>Toggle</button>;
 * }
 * ```
 */

import * as React from "react";
import { useTheme as useNextTheme } from "next-themes";

// ─── Types ────────────────────────────────────────────────────────────────────

/** The set of themes supported by this project. */
export type Theme = "light" | "dark" | "system";

/**
 * Return value of the `useTheme` hook.
 */
export interface UseThemeReturn {
  /**
   * The currently selected theme preference.
   * `"system"` means the user has not made an explicit choice and the
   * OS preference is being followed.
   * `undefined` before hydration (server render).
   */
  theme: Theme | undefined;

  /**
   * The resolved (actual) theme being applied — always `"light"` or `"dark"`,
   * never `"system"`. Reads the OS `prefers-color-scheme` when `theme` is
   * `"system"`.
   * `undefined` before hydration.
   */
  resolvedTheme: "light" | "dark" | undefined;

  /**
   * Sets the active theme. Pass `"system"` to follow the OS preference.
   *
   * @param theme - The theme to activate.
   */
  setTheme: (theme: Theme) => void;

  /**
   * `true` when the resolved theme is `"dark"`. Safe to use only after
   * `isMounted` is `true`.
   */
  isDark: boolean;

  /**
   * `true` when the resolved theme is `"light"`. Safe to use only after
   * `isMounted` is `true`.
   */
  isLight: boolean;

  /**
   * `true` after the first client-side render.
   *
   * Use this to guard theme-dependent UI from hydration mismatches.
   * Render a neutral placeholder when `false`.
   */
  isMounted: boolean;

  /**
   * Cycles through themes in order: light → dark → system → light → …
   *
   * Useful for a single-button "cycle themes" control.
   */
  cycleTheme: () => void;
}

// ─── Implementation ───────────────────────────────────────────────────────────

/** Ordered cycle for `cycleTheme`. */
const THEME_CYCLE: Theme[] = ["light", "dark", "system"];

/**
 * Typed theme hook for Sameer Labs.
 *
 * Wraps next-themes `useTheme` with narrow types, boolean shortcuts,
 * a mounted guard, and a `cycleTheme` helper.
 *
 * @returns `UseThemeReturn` — the current theme state and control functions.
 */
export function useTheme(): UseThemeReturn {
  const {
    theme: rawTheme,
    resolvedTheme: rawResolved,
    setTheme: rawSetTheme,
  } = useNextTheme();

  const [isMounted, setIsMounted] = React.useState(false);

  React.useEffect(() => {
    setIsMounted(true);
  }, []);

  // Narrow next-themes' `string | undefined` to the project's `Theme | undefined`.
  const theme = (rawTheme as Theme | undefined) ?? undefined;
  const resolvedTheme =
    (rawResolved as "light" | "dark" | undefined) ?? undefined;

  const isDark = resolvedTheme === "dark";
  const isLight = resolvedTheme === "light";

  const setTheme = React.useCallback(
    (next: Theme) => rawSetTheme(next),
    [rawSetTheme],
  );

  const cycleTheme = React.useCallback(() => {
    const current = theme ?? "system";
    const currentIndex = THEME_CYCLE.indexOf(current);
    const nextIndex = (currentIndex + 1) % THEME_CYCLE.length;
    rawSetTheme(THEME_CYCLE[nextIndex]);
  }, [theme, rawSetTheme]);

  return {
    theme,
    resolvedTheme,
    setTheme,
    isDark,
    isLight,
    isMounted,
    cycleTheme,
  };
}
