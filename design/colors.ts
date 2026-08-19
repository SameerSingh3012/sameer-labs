/**
 * design/colors.ts
 *
 * Color design tokens for Sameer Labs.
 *
 * Architecture:
 *   - `rawColors`   — primitive palette (hex values, no semantic meaning)
 *   - `lightColors` — semantic color map for light mode
 *   - `darkColors`  — semantic color map for dark mode
 *   - `colors`      — composed token object: { raw, light, dark }
 *
 * Consumers:
 *   - `globals.css`   references these values as CSS custom properties
 *   - Tailwind config can reference `colors.light` / `colors.dark`
 *   - Storybook docs can import this file directly for palette documentation
 *
 * Rule: every hex value in the codebase must trace back to `rawColors`.
 * Semantic aliases in `lightColors` / `darkColors` must only reference
 * entries from `rawColors`, not introduce new hex literals.
 */

// ─── Primitive palette ────────────────────────────────────────────────────────

/**
 * Raw (primitive) color palette.
 *
 * These are the atomic hex values. No component should reference these
 * directly — always use a semantic alias from `lightColors` or `darkColors`.
 */
export const rawColors = {
  // Zinc scale (primary neutral)
  zinc50: "#fafafa",
  zinc100: "#f4f4f5",
  zinc200: "#e4e4e7",
  zinc300: "#d4d4d8",
  zinc400: "#a1a1aa",
  zinc500: "#71717a",
  zinc600: "#52525b",
  zinc700: "#3f3f46",
  zinc800: "#27272a",
  zinc900: "#18181b",
  zinc950: "#09090b",

  // Neutral scale (background / surface)
  neutral50: "#fafafa",
  neutral100: "#f5f5f5",
  neutral200: "#e5e5e5",
  neutral300: "#d4d4d4",
  neutral400: "#a3a3a3",
  neutral500: "#737373",
  neutral600: "#525252",
  neutral700: "#404040",
  neutral800: "#262626",
  neutral900: "#171717",
  neutral950: "#0a0a0a",

  // Absolute
  white: "#ffffff",
  black: "#000000",

  // Semantic — destructive
  red500: "#ef4444",
  red900: "#7f1d1d",

  // ── Lifecycle stage accent palette ──────────────────────────────────────
  // Each accent maps to one stage of the Sameer Labs research lifecycle:
  //   Observe → Question → Experiment → Discover → Engineer → Evolve
  //
  // Light mode: full-saturation Tailwind 600/700 values.
  // Dark mode:  desaturated (~20%) equivalents to prevent glow effects.

  // observe  — indigo-600 / indigo-400 (dark)
  indigo600: "#4f46e5",
  indigo400: "#818cf8",

  // question — violet-600 / violet-400 (dark)
  violet600: "#7c3aed",
  violet400: "#a78bfa",

  // experiment — amber-600 / amber-400 (dark)
  amber600: "#d97706",
  amber400: "#fbbf24",

  // discover — emerald-700 / emerald-600 / emerald-400 (dark)
  emerald700: "#047857",
  emerald600: "#059669",
  emerald400: "#34d399",

  // engineer — zinc-700 (neutral, same in both modes)
  // (zinc-700 already present in the zinc scale above)

  // evolve — sky-500 / sky-400 (dark)
  sky500: "#0ea5e9",
  sky400: "#38bdf8",
} as const;

export type RawColors = typeof rawColors;

// ─── Lifecycle stage accent tokens ───────────────────────────────────────────

/**
 * Semantic color tokens for the Sameer Labs research lifecycle stages.
 *
 * Each stage carries a unique, desaturated tint used exclusively for:
 *   - Left-border accent strokes (4px) on publication sections
 *   - Lifecycle stepper step indicators
 *   - Badge fills for research confidence / stage indicators
 *
 * Rule: Accents are NEVER used as surface fills — only as strokes,
 * small indicator dots (6px), or badge borders.
 *
 * CSS custom property mapping:
 *   --color-stage-observe, --color-stage-question, …  (see styles/variables.css)
 */
export const lifecycleColors = {
  light: {
    observe: rawColors.indigo600, // #4f46e5 — curiosity, openness
    question: rawColors.violet600, // #7c3aed — inquiry, investigation
    experiment: rawColors.amber600, // #d97706 — heat, trial, energy
    discover: rawColors.emerald700, // #047857 — clarity, finding (accessible 5.5:1 contrast)
    engineer: rawColors.zinc700, // #3f3f46 — precision, construction
    evolve: rawColors.sky500, // #0ea5e9 — expansion, horizon
  },
  dark: {
    // Desaturated ~20% to prevent glow effects in dark mode
    observe: rawColors.indigo400, // #818cf8
    question: rawColors.violet400, // #a78bfa
    experiment: rawColors.amber400, // #fbbf24
    discover: rawColors.emerald400, // #34d399
    engineer: rawColors.zinc700, // #3f3f46 (neutral, mode-independent)
    evolve: rawColors.sky400, // #38bdf8
  },
} as const;

export type LifecycleColors = typeof lifecycleColors;

// ─── Semantic — light mode ────────────────────────────────────────────────────

/**
 * Semantic color tokens for light mode.
 *
 * Each token maps a UI role to a primitive value from `rawColors`.
 * These values are mirrored 1:1 with the CSS custom properties in
 * `globals.css` under `:root`.
 */
export const lightColors = {
  background: rawColors.white,
  foreground: rawColors.neutral950,

  muted: rawColors.neutral100,
  mutedForeground: rawColors.neutral600,

  border: rawColors.neutral200,
  input: rawColors.neutral200,

  accent: rawColors.zinc900,
  accentForeground: rawColors.zinc50,

  card: rawColors.white,
  cardForeground: rawColors.neutral950,

  primary: rawColors.zinc900,
  primaryForeground: rawColors.zinc50,

  secondary: rawColors.zinc100,
  secondaryForeground: rawColors.zinc900,

  destructive: rawColors.red500,
  destructiveForeground: rawColors.zinc50,
} as const;

export type LightColors = typeof lightColors;

// ─── Semantic — dark mode ─────────────────────────────────────────────────────

/**
 * Semantic color tokens for dark mode.
 *
 * Mirrors the CSS custom properties defined under `.dark` in `globals.css`.
 */
export const darkColors = {
  background: rawColors.zinc950,
  foreground: rawColors.zinc50,

  muted: rawColors.zinc900,
  mutedForeground: rawColors.zinc400,

  border: rawColors.zinc800,
  input: rawColors.zinc800,

  accent: rawColors.zinc50,
  accentForeground: rawColors.zinc900,

  card: rawColors.zinc950,
  cardForeground: rawColors.zinc50,

  primary: rawColors.zinc50,
  primaryForeground: rawColors.zinc900,

  secondary: rawColors.zinc800,
  secondaryForeground: rawColors.zinc50,

  destructive: rawColors.red900,
  destructiveForeground: rawColors.zinc50,
} as const;

export type DarkColors = typeof darkColors;

// ─── Composed token object ────────────────────────────────────────────────────

/**
 * Top-level color token object.
 *
 * @example
 * ```ts
 * import { colors } from "@/design/colors";
 * const bg = colors.light.background; // "#ffffff"
 * const raw = colors.raw.zinc900;     // "#18181b"
 * ```
 */
export const colors = {
  raw: rawColors,
  light: lightColors,
  dark: darkColors,
  lifecycle: lifecycleColors,
} as const;

export type Colors = typeof colors;
