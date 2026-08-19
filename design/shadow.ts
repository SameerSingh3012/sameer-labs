/**
 * design/shadow.ts
 *
 * Box shadow design tokens for Sameer Labs.
 *
 * The project's visual language is intentionally flat — shadows are used
 * sparingly for elevation and focus affordances only. The scale is minimal
 * by design; new shadow values require deliberate justification.
 *
 * Values are CSS `box-shadow` strings, usable directly in:
 *   - Tailwind's `boxShadow` theme extension
 *   - CSS custom properties
 *   - `style` props in React components
 *
 * Each token also carries a `description` to make intent explicit for
 * Storybook documentation and design review.
 */

// ─── Shadow scale ─────────────────────────────────────────────────────────────

/**
 * Raw shadow value scale.
 *
 * Mirrors Tailwind's `shadow-sm`, `shadow-md`, `shadow-lg` semantics but
 * uses values tuned for the project's dark/light palette.
 *
 * The shadow color uses a semi-transparent black rather than a design token
 * color because shadows must look correct on both light and dark backgrounds.
 * At opacity 0.05–0.15 the black reads as neutral on both themes.
 */
export const shadowScale = {
  none: "none",
  sm: "0 1px 2px 0 rgba(0, 0, 0, 0.05)",
  md: "0 4px 6px -1px rgba(0, 0, 0, 0.08), 0 2px 4px -2px rgba(0, 0, 0, 0.05)",
  lg: "0 10px 15px -3px rgba(0, 0, 0, 0.08), 0 4px 6px -4px rgba(0, 0, 0, 0.05)",
  xl: "0 20px 25px -5px rgba(0, 0, 0, 0.08), 0 8px 10px -6px rgba(0, 0, 0, 0.04)",
} as const;

export type ShadowScale = typeof shadowScale;

// ─── Semantic shadows ─────────────────────────────────────────────────────────

/**
 * Semantic shadow aliases.
 *
 * Maps elevation roles to shadow scale values. Consuming components should
 * reference these aliases rather than the raw scale so that the entire
 * visual elevation system can be adjusted from one place.
 *
 * `overlay`   — floating elements (dropdowns, tooltips, popovers)
 * `card`      — bordered card surfaces with slight lift
 * `modal`     — dialog and sheet overlays
 * `focus`     — keyboard focus ring shadow (paired with `outline`)
 * `skip`      — skip-link focus affordance (matches existing usage in skip-link.tsx)
 */
export const shadowAlias = {
  /** Inline / flat — no shadow. Use for default card rest state. */
  flat: shadowScale.none,
  /** Subtle lift for hovered or focused cards. */
  card: shadowScale.sm,
  /** Floating UI elements: dropdowns, tooltips, combobox panels. */
  overlay: shadowScale.md,
  /** Dialog and sheet overlays. */
  modal: shadowScale.lg,
  /** Accessibility skip link and similar prominence-on-focus elements. */
  skip: shadowScale.md,
} as const;

export type ShadowAlias = typeof shadowAlias;

// ─── Inner shadows ────────────────────────────────────────────────────────────

/**
 * Inset shadow tokens.
 *
 * Used for depressed / active states and scrollable region affordances.
 */
export const shadowInset = {
  sm: "inset 0 1px 2px 0 rgba(0, 0, 0, 0.05)",
  md: "inset 0 2px 4px 0 rgba(0, 0, 0, 0.08)",
} as const;

export type ShadowInset = typeof shadowInset;

// ─── Composed token object ────────────────────────────────────────────────────

/**
 * Top-level shadow token object.
 *
 * @example
 * ```ts
 * import { shadow } from "@/design/shadow";
 * const cardHover = shadow.scale.sm;        // "0 1px 2px 0 rgba(0,0,0,0.05)"
 * const skipLink  = shadow.alias.skip;      // "0 4px 6px -1px ..."
 * const pressed   = shadow.inset.sm;        // "inset 0 1px 2px ..."
 * ```
 */
export const shadow = {
  scale: shadowScale,
  alias: shadowAlias,
  inset: shadowInset,
} as const;

export type Shadow = typeof shadow;
