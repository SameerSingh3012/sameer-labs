/**
 * design/typography.ts
 *
 * Typography design tokens for Sameer Labs.
 *
 * Covers font families, the type scale, font weights, line heights,
 * letter spacing, and the heading/body/mono shorthand groups.
 *
 * All values are authoritative — `globals.css` and Tailwind config
 * should reference these rather than declaring independent values.
 *
 * Framework-agnostic: values are plain strings/numbers, not CSS-specific.
 * Tailwind can consume `fontFamily`, `fontSize`, etc. directly from here.
 */

// ─── Font families ────────────────────────────────────────────────────────────

/**
 * Font family stacks.
 *
 * `sans`  — primary UI and body font (Geist Sans injected by Next.js font)
 * `mono`  — code, labels, and monospace accents (Geist Mono)
 *
 * The CSS variable tokens (`--font-geist-*`) are injected at runtime by
 * `next/font/google`; the fallback stacks ensure correct rendering before
 * the web fonts load.
 */
export const fontFamily = {
  sans: [
    "var(--font-geist-sans)",
    "ui-sans-serif",
    "system-ui",
    "sans-serif",
  ] as const,
  mono: [
    "var(--font-geist-mono)",
    "ui-monospace",
    "Cascadia Code",
    "monospace",
  ] as const,
} as const;

export type FontFamily = typeof fontFamily;

// ─── Font size scale ──────────────────────────────────────────────────────────

/**
 * Font size scale.
 *
 * Values are in `rem`. Each step also carries a default `lineHeight` that
 * can be destructured for use in Tailwind's `fontSize` config format:
 * `[size, { lineHeight }]`.
 *
 * `h1`–`h6` use fluid `clamp()` expressions (see `fluidFontSize`);
 * the values here are the static fallbacks used in non-fluid contexts.
 */
export const fontSize = {
  xs: "0.75rem", // 12px
  sm: "0.875rem", // 14px
  base: "1rem", // 16px
  lg: "1.125rem", // 18px
  xl: "1.25rem", // 20px
  "2xl": "1.5rem", // 24px
  "3xl": "1.875rem", // 30px
  "4xl": "2.25rem", // 36px
  "5xl": "3rem", // 48px
  "6xl": "3.75rem", // 60px
} as const;

export type FontSize = typeof fontSize;

/**
 * Fluid font sizes for heading elements.
 *
 * Uses CSS `clamp()` for viewport-responsive scaling.
 * Values mirror `globals.css` heading declarations exactly.
 */
export const fluidFontSize = {
  h1: "clamp(2rem, 5vw, 3.5rem)",
  h2: "clamp(1.5rem, 3vw, 2.25rem)",
  h3: "clamp(1.25rem, 2.5vw, 1.75rem)",
  h4: "1.25rem",
  h5: "1.125rem",
  h6: "1rem",
} as const;

export type FluidFontSize = typeof fluidFontSize;

// ─── Font weights ─────────────────────────────────────────────────────────────

/**
 * Font weight scale.
 *
 * `normal`   — body text
 * `medium`   — labels, captions, secondary UI
 * `semibold` — headings, buttons, emphasis
 * `bold`     — reserved for rare strong emphasis
 */
export const fontWeight = {
  normal: "400",
  medium: "500",
  semibold: "600",
  bold: "700",
} as const;

export type FontWeight = typeof fontWeight;

// ─── Line heights ─────────────────────────────────────────────────────────────

/**
 * Line height scale.
 *
 * `tight`    — headings and display text
 * `snug`     — compact UI elements, subheadings
 * `normal`   — general body copy
 * `relaxed`  — long-form prose paragraphs
 * `loose`    — spacious layouts, readable at small sizes
 */
export const lineHeight = {
  tight: "1.2",
  snug: "1.35",
  normal: "1.5",
  relaxed: "1.6",
  loose: "1.75",
} as const;

export type LineHeight = typeof lineHeight;

// ─── Letter spacing ───────────────────────────────────────────────────────────

/**
 * Letter spacing (tracking) scale.
 *
 * `tight`   — headings for optical tightening at large sizes
 * `normal`  — body default
 * `wide`    — monospace labels, badges, eyebrow text
 * `widest`  — uppercase micro-labels and section eyebrows
 */
export const letterSpacing = {
  tight: "-0.02em",
  normal: "0em",
  wide: "0.025em",
  widest: "0.08em",
} as const;

export type LetterSpacing = typeof letterSpacing;

// ─── Shorthand groups ─────────────────────────────────────────────────────────

/**
 * Heading text style shorthand.
 *
 * Pre-composed token group for rendering heading elements consistently
 * without assembling individual tokens at each call site.
 */
export const headingStyle = {
  fontWeight: fontWeight.semibold,
  lineHeight: lineHeight.tight,
  letterSpacing: letterSpacing.tight,
  fontFamily: fontFamily.sans,
} as const;

/**
 * Body text style shorthand.
 *
 * Default prose paragraph style.
 */
export const bodyStyle = {
  fontSize: fontSize.base,
  fontWeight: fontWeight.normal,
  lineHeight: lineHeight.relaxed,
  fontFamily: fontFamily.sans,
} as const;

/**
 * Monospace text style shorthand.
 *
 * Used for code, labels, index numbers, and eyebrow text.
 */
export const monoStyle = {
  fontSize: fontSize.sm,
  fontWeight: fontWeight.medium,
  lineHeight: lineHeight.normal,
  fontFamily: fontFamily.mono,
  letterSpacing: letterSpacing.wide,
} as const;

// ─── Composed token object ────────────────────────────────────────────────────

/**
 * Top-level typography token object.
 *
 * @example
 * ```ts
 * import { typography } from "@/design/typography";
 * const heading = typography.fluidFontSize.h1; // "clamp(2rem, 5vw, 3.5rem)"
 * const mono    = typography.fontFamily.mono;   // ["var(--font-geist-mono)", ...]
 * ```
 */
export const typography = {
  fontFamily,
  fontSize,
  fluidFontSize,
  fontWeight,
  lineHeight,
  letterSpacing,
  headingStyle,
  bodyStyle,
  monoStyle,
} as const;

export type Typography = typeof typography;
