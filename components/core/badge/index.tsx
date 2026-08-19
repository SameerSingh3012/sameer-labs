/**
 * components/core/badge/index.tsx
 *
 * Badge — compact inline label for status, category, and metadata display.
 *
 * Built with CVA for variant composition.
 * forwardRef applied so parent components can attach refs for measurements
 * or popover anchoring.
 *
 * All visual values reference CSS custom properties — no hardcoded values.
 */

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

// ─── Variants ────────────────────────────────────────────────────────────────

/**
 * CVA variant map for Badge.
 *
 * Base styles apply consistent layout and typography. Variant classes
 * apply colour and border exclusively via CSS custom properties.
 */
export const badgeVariants = cva(
  [
    // Layout
    "inline-flex items-center gap-1",
    // Shape — design/radius.ts → radiusAlias.inline → --radius-sm
    "rounded-[var(--radius-sm)]",
    // Spacing
    "px-2 py-0.5",
    // Typography
    "text-[10px] font-mono uppercase tracking-wider",
    // Border slot (colour set per variant)
    "border",
    // Transition — colour only (background + text animate on theme switch)
    "transition-colors",
  ],
  {
    variants: {
      /**
       * Visual treatment.
       *
       * `default`   — filled with primary colour (high-emphasis status)
       * `secondary` — filled with secondary colour (neutral metadata)
       * `outline`   — bordered, transparent background (low-emphasis label)
       * `muted`     — filled with muted colour (de-emphasised tag)
       */
      variant: {
        default:
          "border-transparent bg-[var(--color-primary)] text-[color:var(--color-primary-foreground)]",
        secondary:
          "border-transparent bg-[var(--color-secondary)] text-[color:var(--color-secondary-foreground)]",
        outline:
          "border-[var(--color-border)] bg-transparent text-[color:var(--color-muted-foreground)]",
        muted:
          "border-transparent bg-[var(--color-muted)] text-[color:var(--color-muted-foreground)]",
      },
    },
    defaultVariants: {
      variant: "secondary",
    },
  },
);

// ─── Types ────────────────────────────────────────────────────────────────────

export interface BadgeProps
  extends
    React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

// ─── Component ────────────────────────────────────────────────────────────────

/**
 * Badge component.
 *
 * Renders a `<span>` element. Not interactive — for interactive chips
 * or tag filters, wrap in a `<button>` or use `asChild` on Button.
 *
 * @param variant - Visual treatment. Defaults to `"secondary"`.
 * @param ref     - Forwarded to the underlying `<span>`.
 *
 * @example
 * ```tsx
 * <Badge>Live</Badge>
 * <Badge variant="outline">TypeScript</Badge>
 * <Badge variant="muted">AI Engineering</Badge>
 * ```
 */
const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className, variant, ...props }, ref) => (
    <span
      ref={ref}
      className={cn(badgeVariants({ variant }), className)}
      {...props}
    />
  ),
);

Badge.displayName = "Badge";

export { Badge };
