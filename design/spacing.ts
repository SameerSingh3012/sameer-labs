/**
 * design/spacing.ts
 *
 * Spacing design tokens for Sameer Labs.
 *
 * Three tiers:
 *   1. `scale`    — base 4px grid, covers 0–96 (raw rem values)
 *   2. `section`  — page-level vertical rhythm tokens
 *   3. `layout`   — fixed structural dimensions (navbar height, sidebar width)
 *
 * All values use `rem` to respect the user's browser font-size preference.
 * The base unit is 4px (0.25rem), matching Tailwind's default spacing scale.
 *
 * Framework-agnostic: plain string values that Tailwind, CSS-in-JS,
 * or vanilla CSS can all consume without transformation.
 */

// ─── Base scale ───────────────────────────────────────────────────────────────

/**
 * Base 4px-grid spacing scale.
 *
 * Keys match Tailwind's default spacing keys for drop-in compatibility.
 * Values are in `rem` (1 unit = 0.25rem = 4px at 16px root font size).
 *
 * Common usage:
 *   `scale[4]`  → 1rem  → 16px  — standard component padding
 *   `scale[6]`  → 1.5rem → 24px — card gap
 *   `scale[8]`  → 2rem  → 32px  — section header margin
 *   `scale[16]` → 4rem  → 64px  — section vertical padding (sm)
 */
export const scale = {
  px: "1px",
  0: "0rem",
  0.5: "0.125rem",
  1: "0.25rem",
  1.5: "0.375rem",
  2: "0.5rem",
  2.5: "0.625rem",
  3: "0.75rem",
  3.5: "0.875rem",
  4: "1rem",
  5: "1.25rem",
  6: "1.5rem",
  7: "1.75rem",
  8: "2rem",
  9: "2.25rem",
  10: "2.5rem",
  11: "2.75rem",
  12: "3rem",
  14: "3.5rem",
  16: "4rem",
  20: "5rem",
  24: "6rem",
  28: "7rem",
  32: "8rem",
  36: "9rem",
  40: "10rem",
  44: "11rem",
  48: "12rem",
  52: "13rem",
  56: "14rem",
  60: "15rem",
  64: "16rem",
  72: "18rem",
  80: "20rem",
  96: "24rem",
} as const;

export type Scale = typeof scale;

// ─── Section rhythm ───────────────────────────────────────────────────────────

/**
 * Page-level vertical rhythm tokens.
 *
 * Used by the `Section` component's `spacing` prop and the CSS custom
 * properties `--space-section` / `--space-section-sm` in `globals.css`.
 *
 * `sm`      — compact sections (py-10 md:py-14)
 * `default` — standard content sections (py-16 md:py-24)
 * `lg`      — hero and prominent sections (py-24 md:py-32)
 */
export const section = {
  sm: {
    mobile: scale[10], // 2.5rem
    desktop: scale[14], // 3.5rem
  },
  default: {
    mobile: scale[16], // 4rem
    desktop: scale[24], // 6rem
  },
  lg: {
    mobile: scale[24], // 6rem
    desktop: scale[32], // 8rem
  },
} as const;

export type Section = typeof section;

// ─── Layout dimensions ────────────────────────────────────────────────────────

/**
 * Fixed structural layout dimensions.
 *
 * These values are referenced in layout components and must match the
 * corresponding Tailwind utility values used in the codebase:
 *   - `navbar.height`  → `h-16` (pt-16 in layout.tsx main element)
 *   - `sidebar.width`  → `280px` (lg:grid-cols-[1fr_280px] in project page)
 *   - `container.*`    → max-width breakpoints for the `Container` component
 */
export const layout = {
  navbar: {
    height: scale[16], // 4rem = 64px — matches h-16 / pt-16
  },
  sidebar: {
    width: "280px", // matches the project detail page sidebar column
  },
  container: {
    narrow: "48rem", // max-w-3xl (768px)
    default: "80rem", // max-w-screen-xl (1280px)
    wide: "96rem", // max-w-screen-2xl (1536px)
  },
  scrollbar: {
    width: "6px",
    height: "6px",
  },
} as const;

export type Layout = typeof layout;

// ─── Composed token object ────────────────────────────────────────────────────

/**
 * Top-level spacing token object.
 *
 * @example
 * ```ts
 * import { spacing } from "@/design/spacing";
 * const gap    = spacing.scale[6];              // "1.5rem"
 * const sectionPy = spacing.section.default.desktop; // "6rem"
 * const navH   = spacing.layout.navbar.height;  // "4rem"
 * ```
 */
export const spacing = {
  scale,
  section,
  layout,
} as const;

export type Spacing = typeof spacing;
