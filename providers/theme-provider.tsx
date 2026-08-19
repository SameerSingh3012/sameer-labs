"use client";

/**
 * providers/theme-provider.tsx
 *
 * Canonical theme provider for Sameer Labs.
 *
 * Responsibilities:
 *   1. Wraps next-themes `ThemeProvider` with project configuration.
 *   2. Injects a blocking inline script before hydration that applies
 *      `.no-color-transition` to `<html>` during the initial theme
 *      resolution, preventing a flash of wrong theme colours on load.
 *   3. Removes `.no-color-transition` after the first paint via
 *      `requestAnimationFrame` so subsequent theme switches animate.
 *
 * Hydration strategy:
 *   - `<html suppressHydrationWarning>` in layout.tsx absorbs the
 *     server/client class mismatch (server renders no class, client
 *     may add "dark") — this is the standard next-themes pattern.
 *   - `disableTransitionOnChange: false` — we manage transitions ourselves
 *     via styles/theme.css rather than letting next-themes inject a blanket
 *     "transition: none" rule, which would suppress our colour animations.
 *
 * Theme support:
 *   - "light"  — explicit light mode
 *   - "dark"   — explicit dark mode
 *   - "system" — follows OS prefers-color-scheme (default)
 */

import * as React from "react";
import { ThemeProvider as NextThemesProvider } from "next-themes";

// ─── Types ────────────────────────────────────────────────────────────────────

interface ThemeProviderProps {
  children: React.ReactNode;
}

// ─── Inline script ────────────────────────────────────────────────────────────

/**
 * Blocking inline script string injected into the document before hydration.
 *
 * Applies `.no-color-transition` immediately so the initial theme paint
 * has no transition delay. Removes the class after the first animation
 * frame so subsequent theme switches can animate via styles/theme.css.
 *
 * This script runs synchronously in the browser before React hydrates,
 * which is why it must be a plain string rendered via dangerouslySetInnerHTML.
 * It is safe: no user data is interpolated.
 */
const SUPPRESS_INITIAL_TRANSITION_SCRIPT = `
(function () {
  var html = document.documentElement;
  html.classList.add('no-color-transition');
  requestAnimationFrame(function () {
    requestAnimationFrame(function () {
      html.classList.remove('no-color-transition');
    });
  });
})();
`.trim();

// ─── Component ────────────────────────────────────────────────────────────────

/**
 * Root theme provider.
 *
 * Renders a blocking inline script that prevents initial theme flash,
 * then wraps children with next-themes `ThemeProvider`.
 *
 * @param props.children - The application tree to provide theming to.
 */
export function ThemeProvider({ children }: ThemeProviderProps) {
  return (
    <>
      {/*
       * Blocking script — must run before React hydration to prevent FOUC.
       * `dangerouslySetInnerHTML` is safe here: content is a static string
       * with no user input interpolation.
       */}
      <script
        dangerouslySetInnerHTML={{ __html: SUPPRESS_INITIAL_TRANSITION_SCRIPT }}
      />

      <NextThemesProvider
        attribute="class"
        defaultTheme="system"
        enableSystem={true}
        storageKey="atlas-theme"
        disableTransitionOnChange={false}
        themes={["light", "dark"]}
      >
        {children}
      </NextThemesProvider>
    </>
  );
}
