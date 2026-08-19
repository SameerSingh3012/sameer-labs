/**
 * design/radius.ts
 *
 * Border radius design tokens for Sameer Labs.
 *
 * The scale is intentionally small — four steps plus `none` and `full`.
 * This keeps the visual language consistent across all components.
 *
 * Values mirror the CSS custom properties defined in `globals.css`:
 *   --radius-sm  → `sm`
 *   --radius     → `default`
 *   --radius-lg  → `lg`
 *   --radius-xl  → `xl`
 *
 * Each token includes a `cssVar` reference for use in CSS-in-JS contexts
 * where the CSS custom property is preferred over the raw value.
 */

// ─── Token definitions ────────────────────────────────────────────────────────

/**
 * Border radius scale.
 *
 * `none`    — 0, used to explicitly remove rounding
 * `sm`      — 0.25rem (4px)  — inline code, badges, small chips
 * `default` — 0.5rem  (8px)  — buttons, inputs, cards
 * `lg`      — 0.75rem (12px) — larger cards, modals, panels
 * `xl`      — 1rem    (16px) — hero blocks, image containers
 * `full`    — 9999px         — pills, avatars, circular icons
 */
export const radiusScale = {
  none: "0rem",
  sm: "0.25rem",
  default: "0.5rem",
  lg: "0.75rem",
  xl: "1rem",
  full: "9999px",
} as const;

export type RadiusScale = typeof radiusScale;

// ─── CSS variable references ──────────────────────────────────────────────────

/**
 * CSS custom property references for border radius tokens.
 *
 * Use these when applying radius inside a component's `style` prop or a
 * CSS-in-JS expression where the CSS variable is preferred over the literal.
 *
 * @example
 * ```tsx
 * <div style={{ borderRadius: radiusCssVars.default }} />
 * // → borderRadius: "var(--radius)"
 * ```
 */
export const radiusCssVars = {
  sm: "var(--radius-sm)",
  default: "var(--radius)",
  lg: "var(--radius-lg)",
  xl: "var(--radius-xl)",
} as const;

export type RadiusCssVars = typeof radiusCssVars;

// ─── Semantic aliases ─────────────────────────────────────────────────────────

/**
 * Semantic radius aliases mapped to their scale tokens.
 *
 * Provides a stable, intent-based API that decouples consumers from the
 * raw scale values. If the overall rounding style changes, only this
 * mapping needs updating — not every component.
 */
export const radiusAlias = {
  /** Interactive controls: buttons, inputs, select triggers. */
  control: radiusScale.default,
  /** Content cards and bordered panels. */
  card: radiusScale.lg,
  /** Small inline elements: badges, code spans, chips. */
  inline: radiusScale.sm,
  /** Large containment blocks: image wrappers, hero surfaces. */
  container: radiusScale.xl,
  /** Pill-shaped elements: tags, avatar backgrounds. */
  pill: radiusScale.full,
} as const;

export type RadiusAlias = typeof radiusAlias;

// ─── Composed token object ────────────────────────────────────────────────────

/**
 * Top-level radius token object.
 *
 * @example
 * ```ts
 * import { radius } from "@/design/radius";
 * const cardRadius  = radius.scale.lg;        // "0.75rem"
 * const cssVar      = radius.cssVars.default;  // "var(--radius)"
 * const btn         = radius.alias.control;    // "0.5rem"
 * ```
 */
export const radius = {
  scale: radiusScale,
  cssVars: radiusCssVars,
  alias: radiusAlias,
} as const;

export type Radius = typeof radius;
