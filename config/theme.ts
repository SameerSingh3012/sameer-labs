/**
 * config/theme.ts
 *
 * Theme configuration constants for Sameer Labs.
 *
 * These values document the theme engine's configuration. The canonical
 * ThemeProvider at `providers/theme-provider.tsx` uses these values directly
 * as inline props — updating this file updates the documented intent but
 * you must also update `providers/theme-provider.tsx` if you change them.
 *
 * Transition strategy:
 *   `disableTransitionOnChange` is set to `false` in the provider because
 *   colour transitions are managed explicitly by `styles/theme.css` rather
 *   than suppressed. The initial FOUC is prevented by the inline script
 *   injected by ThemeProvider which applies `.no-color-transition` before
 *   the first paint.
 */
export const themeConfig = {
  /** Attribute applied to <html> to activate a theme. */
  attribute: "class" as const,
  /** Theme applied when no user preference is found. */
  defaultTheme: "system" as const,
  /** Enable system preference detection via prefers-color-scheme. */
  enableSystem: true,
  /** localStorage key for persisting the user's theme choice. */
  storageKey: "atlas-theme",
  /**
   * `false` — colour transitions are managed by styles/theme.css.
   * The inline script in ThemeProvider suppresses the initial transition.
   */
  disableTransitionOnChange: false,
  /** Available themes in the toggle cycle. */
  themes: ["light", "dark"] as const,
} as const;

export type Theme = (typeof themeConfig.themes)[number] | "system";
