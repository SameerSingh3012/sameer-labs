/**
 * design/index.ts
 *
 * Barrel export for the Sameer Labs design token layer.
 *
 * Import individual token modules for tree-shaking in most cases:
 *   import { colors }     from "@/design/colors";
 *   import { typography } from "@/design/typography";
 *
 * Import from this barrel when you need multiple token groups together
 * (e.g., a Tailwind config file or a Storybook theme adapter):
 *   import { colors, spacing, radius } from "@/design";
 */

export { colors, lifecycleColors } from "./colors";
export { typography } from "./typography";
export { spacing } from "./spacing";
export { radius } from "./radius";
export { motionTokens } from "./motion";
export { shadow } from "./shadow";
export { zIndex } from "./z-index";
export { breakpoints } from "./breakpoints";

// Named type re-exports for consumers that need just the types
export type { Colors, LifecycleColors } from "./colors";
export type { Typography } from "./typography";
export type { Spacing } from "./spacing";
export type { Radius } from "./radius";
export type { MotionTokens } from "./motion";
export type { Shadow } from "./shadow";
export type { ZIndex } from "./z-index";
export type { Breakpoints } from "./breakpoints";
