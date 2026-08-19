/**
 * design/breakpoints.ts
 *
 * Responsive breakpoint design tokens for Sameer Labs.
 *
 * Breakpoints follow Tailwind CSS v4's default scale, which is also the
 * scale used throughout the component codebase (`sm:`, `md:`, `lg:`, etc.).
 *
 * Three representations are exported for different consumer contexts:
 *
 *   `breakpointValues` — raw pixel numbers for use in JS media query logic,
 *                        `window.matchMedia`, and ResizeObserver comparisons.
 *
 *   `breakpointPx`     — string px values for CSS `min-width` media queries
 *                        and Tailwind theme extension.
 *
 *   `mediaQuery`       — full `@media` query strings for CSS-in-JS consumers
 *                        (e.g., `styled-components`, emotion, or vanilla-extract).
 *
 * All three representations are kept in sync by deriving `breakpointPx` and
 * `mediaQuery` from `breakpointValues` — there is a single source of truth.
 */

// ─── Raw values ───────────────────────────────────────────────────────────────

/**
 * Breakpoint values in pixels (numbers).
 *
 * Matches Tailwind CSS v4's default breakpoint scale exactly.
 * Numeric values allow arithmetic in JS (e.g. `breakpointValues.lg - 1`).
 */
export const breakpointValues = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  "2xl": 1536,
} as const;

export type BreakpointValues = typeof breakpointValues;
export type BreakpointKey = keyof BreakpointValues;

// ─── String px values ─────────────────────────────────────────────────────────

/**
 * Breakpoint values as `"Npx"` strings.
 *
 * Suitable for Tailwind theme extension and CSS `min-width` values.
 *
 * @example
 * ```ts
 * // tailwind.config.ts
 * import { breakpointPx } from "@/design/breakpoints";
 * export default { theme: { screens: breakpointPx } };
 * ```
 */
export const breakpointPx = {
  sm: `${breakpointValues.sm}px`,
  md: `${breakpointValues.md}px`,
  lg: `${breakpointValues.lg}px`,
  xl: `${breakpointValues.xl}px`,
  "2xl": `${breakpointValues["2xl"]}px`,
} as const;

export type BreakpointPx = typeof breakpointPx;

// ─── Media query strings ──────────────────────────────────────────────────────

/**
 * Full `@media` query strings for CSS-in-JS consumers.
 *
 * All queries use `min-width` (mobile-first), matching the Tailwind convention
 * used throughout the codebase.
 *
 * @example
 * ```ts
 * import { mediaQuery } from "@/design/breakpoints";
 * const styles = css`
 *   ${mediaQuery.lg} { display: grid; }
 * `;
 * ```
 */
export const mediaQuery = {
  sm: `@media (min-width: ${breakpointPx.sm})`,
  md: `@media (min-width: ${breakpointPx.md})`,
  lg: `@media (min-width: ${breakpointPx.lg})`,
  xl: `@media (min-width: ${breakpointPx.xl})`,
  "2xl": `@media (min-width: ${breakpointPx["2xl"]})`,
} as const;

export type MediaQuery = typeof mediaQuery;

// ─── Utility helpers ──────────────────────────────────────────────────────────

/**
 * Returns the `min-width` media query string for a given breakpoint key.
 *
 * Identical to indexing `mediaQuery[key]` but provides a function signature
 * for contexts where the key is computed dynamically.
 *
 * @param key - A breakpoint key (e.g., "lg").
 * @returns The full `@media (min-width: Npx)` string.
 *
 * @example
 * ```ts
 * const mq = up("lg"); // "@media (min-width: 1024px)"
 * ```
 */
export function up(key: BreakpointKey): string {
  return mediaQuery[key];
}

/**
 * Returns a `max-width` media query string for targeting viewports narrower
 * than the given breakpoint (i.e., "below this breakpoint").
 *
 * Subtracts 1px from the breakpoint value to avoid overlap with the
 * `min-width` query at the same breakpoint.
 *
 * @param key - A breakpoint key (e.g., "md").
 * @returns The full `@media (max-width: (N-1)px)` string.
 *
 * @example
 * ```ts
 * const mq = down("md"); // "@media (max-width: 767px)"
 * ```
 */
export function down(key: BreakpointKey): string {
  return `@media (max-width: ${breakpointValues[key] - 1}px)`;
}

// ─── Composed token object ────────────────────────────────────────────────────

/**
 * Top-level breakpoints token object.
 *
 * @example
 * ```ts
 * import { breakpoints } from "@/design/breakpoints";
 * const lgPx  = breakpoints.values.lg;         // 1024
 * const lgStr = breakpoints.px.lg;             // "1024px"
 * const lgMq  = breakpoints.media.lg;          // "@media (min-width: 1024px)"
 * const above = breakpoints.up("lg");          // "@media (min-width: 1024px)"
 * const below = breakpoints.down("md");        // "@media (max-width: 767px)"
 * ```
 */
export const breakpoints = {
  values: breakpointValues,
  px: breakpointPx,
  media: mediaQuery,
  up,
  down,
} as const;

export type Breakpoints = typeof breakpoints;
