/**
 * components/core/divider/index.tsx
 *
 * Divider — semantic visual separator between content regions.
 *
 * Built on Radix UI Separator primitive for correct ARIA semantics:
 *   - `role="separator"` when `decorative={false}`
 *   - `aria-orientation="horizontal" | "vertical"` set automatically
 *   - `role="presentation"` when `decorative={true}` (default)
 *
 * Replaces the existing `components/ui/separator.tsx` with an extended
 * API: adds `weight` variant for visual thickness and `spacing` for
 * controlling the surrounding margin.
 *
 * All values reference CSS custom properties — no hardcoded colours.
 */

"use client";

import * as React from "react";
import * as SeparatorPrimitive from "@radix-ui/react-separator";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

// ─── Variants ────────────────────────────────────────────────────────────────

/**
 * CVA variant map for Divider.
 *
 * `weight`      — visual thickness of the line
 * `orientation` — horizontal (full width) or vertical (full height)
 * `spacing`     — vertical (horizontal) or horizontal (vertical) margin
 */
export const dividerVariants = cva(
  [
    "shrink-0",
    // Colour — design/colors.ts → lightColors.border → --color-border
    "bg-[var(--color-border)]",
  ],
  {
    variants: {
      orientation: {
        horizontal: "w-full",
        vertical: "h-full",
      },
      /**
       * Line thickness.
       *
       * `thin`    — 1px (default — most separators)
       * `medium`  — 2px (section-level dividers)
       */
      weight: {
        thin: "",
        medium: "",
      },
      /**
       * Surrounding margin.
       *
       * `none`    — no margin
       * `sm`      — 1rem
       * `default` — 1.5rem
       * `lg`      — 2.5rem
       */
      spacing: {
        none: "",
        sm: "",
        default: "",
        lg: "",
      },
    },
    compoundVariants: [
      // Thickness by orientation
      { orientation: "horizontal", weight: "thin", className: "h-px" },
      { orientation: "horizontal", weight: "medium", className: "h-0.5" },
      { orientation: "vertical", weight: "thin", className: "w-px" },
      { orientation: "vertical", weight: "medium", className: "w-0.5" },

      // Horizontal spacing by orientation
      { orientation: "horizontal", spacing: "sm", className: "my-4" },
      { orientation: "horizontal", spacing: "default", className: "my-6" },
      { orientation: "horizontal", spacing: "lg", className: "my-10" },
      { orientation: "vertical", spacing: "sm", className: "mx-4" },
      { orientation: "vertical", spacing: "default", className: "mx-6" },
      { orientation: "vertical", spacing: "lg", className: "mx-10" },
    ],
    defaultVariants: {
      orientation: "horizontal",
      weight: "thin",
      spacing: "none",
    },
  },
);

// ─── Types ────────────────────────────────────────────────────────────────────

export interface DividerProps
  extends
    Omit<
      React.ComponentPropsWithoutRef<typeof SeparatorPrimitive.Root>,
      "orientation"
    >,
    VariantProps<typeof dividerVariants> {}

// ─── Component ────────────────────────────────────────────────────────────────

/**
 * Divider component.
 *
 * @param orientation - `"horizontal"` (default) or `"vertical"`.
 * @param weight      - Line thickness: `"thin"` (default) or `"medium"`.
 * @param spacing     - Surrounding margin preset. Defaults to `"none"`.
 * @param decorative  - When `true` (default), renders as `role="presentation"`.
 *                      Set `false` for structural separators between named regions.
 * @param ref         - Forwarded to the underlying Radix Separator element.
 *
 * @example
 * ```tsx
 * // Horizontal, no margin (inline spacing control)
 * <Divider />
 *
 * // Horizontal with built-in vertical margin
 * <Divider spacing="default" />
 *
 * // Structural separator (non-decorative)
 * <Divider decorative={false} aria-label="Between sections" />
 *
 * // Vertical in a flex row
 * <div className="flex items-center h-6">
 *   <span>Left</span>
 *   <Divider orientation="vertical" />
 *   <span>Right</span>
 * </div>
 * ```
 */
const Divider = React.forwardRef<
  React.ComponentRef<typeof SeparatorPrimitive.Root>,
  DividerProps
>(
  (
    {
      className,
      orientation = "horizontal",
      weight = "thin",
      spacing = "none",
      decorative = true,
      ...props
    },
    ref,
  ) => {
    // CVA VariantProps allows null; Radix orientation only accepts the string
    // union or undefined. Normalise here so TypeScript is satisfied.
    const resolvedOrientation: "horizontal" | "vertical" =
      orientation === "vertical" ? "vertical" : "horizontal";

    return (
      <SeparatorPrimitive.Root
        ref={ref}
        decorative={decorative}
        orientation={resolvedOrientation}
        className={cn(
          dividerVariants({
            orientation: resolvedOrientation,
            weight,
            spacing,
          }),
          className,
        )}
        {...props}
      />
    );
  },
);

Divider.displayName = "Divider";

export { Divider };
