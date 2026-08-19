/**
 * design/z-index.ts
 *
 * Z-index stacking layer tokens for Sameer Labs.
 *
 * Establishes an explicit, named stacking context so that overlapping
 * elements across the application are ordered intentionally rather than
 * by accidental specificity.
 *
 * Usage rules:
 *   1. Every `z-[n]` class in the codebase must map to a named layer here.
 *   2. New layers require a comment explaining what they cover.
 *   3. Avoid arbitrary values outside this scale — request a named layer
 *      in this file if a new stacking context is needed.
 *
 * Current usage audit (matched against codebase):
 *   z-10 → `elevated`   — ProjectCard secondary links above card overlay
 *   z-10 → `elevated`   — CopyButton above Shiki-highlighted code
 *   z-40 → `dropdown`   — Navbar mobile menu panel
 *   z-50 → `navbar`     — Fixed navbar header
 */

// ─── Layer definitions ────────────────────────────────────────────────────────

/**
 * Named stacking layer scale.
 *
 * `base`      — 0   — document flow (default)
 * `raised`    — 1   — card hover states, subtle overlaps
 * `elevated`  — 10  — elements that must clear card-level content
 *                      (ProjectCard secondary links, CopyButton)
 * `sticky`    — 20  — sticky table headers, sticky sidebar panels
 * `dropdown`  — 40  — dropdown menus, mobile navigation panels
 * `navbar`    — 50  — fixed site navigation (always above page content)
 * `overlay`   — 60  — modal / drawer backdrops
 * `modal`     — 70  — modal / sheet surfaces (above overlay backdrop)
 * `toast`     — 80  — notification toasts (above modals)
 * `tooltip`   — 90  — tooltips (above toasts)
 * `max`       — 9999 — emergency override (use only for third-party iframes)
 */
export const layerScale = {
  base: 0,
  raised: 1,
  elevated: 10,
  sticky: 20,
  dropdown: 40,
  navbar: 50,
  overlay: 60,
  modal: 70,
  toast: 80,
  tooltip: 90,
  max: 9999,
} as const;

export type LayerScale = typeof layerScale;

// ─── Semantic aliases ─────────────────────────────────────────────────────────

/**
 * Semantic z-index aliases mapped to layer scale values.
 *
 * Provides stable, intent-based names for each UI context so that
 * components declare their intended stacking role rather than a bare number.
 *
 * @example
 * ```tsx
 * // In a component:
 * import { zIndex } from "@/design/z-index";
 * <div style={{ zIndex: zIndex.alias.navbar }} />   // 50
 * <div className={`z-[${zIndex.alias.dropdown}]`} /> // z-[40]
 * ```
 */
export const zIndexAlias = {
  /** Inline content that needs to clear a card's full-surface link overlay. */
  cardContent: layerScale.elevated,
  /** Code block copy button positioned above the highlighted code surface. */
  codeAction: layerScale.elevated,
  /** Sticky column headers and fixed sidebar panels. */
  stickyContent: layerScale.sticky,
  /** Mobile navigation panel and desktop dropdown menus. */
  mobileMenu: layerScale.dropdown,
  /** Fixed site navigation header. */
  siteNavbar: layerScale.navbar,
  /** Modal and sheet backdrop overlay. */
  modalBackdrop: layerScale.overlay,
  /** Modal and sheet surface. */
  modalContent: layerScale.modal,
  /** Notification toasts. */
  notification: layerScale.toast,
  /** Tooltip surfaces. */
  tooltip: layerScale.tooltip,
} as const;

export type ZIndexAlias = typeof zIndexAlias;

// ─── Composed token object ────────────────────────────────────────────────────

/**
 * Top-level z-index token object.
 *
 * @example
 * ```ts
 * import { zIndex } from "@/design/z-index";
 * const navbar = zIndex.scale.navbar;          // 50
 * const btn    = zIndex.alias.cardContent;     // 10
 * ```
 */
export const zIndex = {
  scale: layerScale,
  alias: zIndexAlias,
} as const;

export type ZIndex = typeof zIndex;
