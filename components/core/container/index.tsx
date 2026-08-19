/**
 * components/core/container/index.tsx
 *
 * Container — horizontal layout constraint and centring wrapper.
 *
 * Constrains content to a max-width and centres it horizontally.
 * Three size presets map to the container widths defined in
 * design/spacing.ts → layout.container.
 *
 * Supports `asChild` for polymorphic rendering — useful when the semantic
 * element (e.g., `<main>`, `<article>`) should carry the container's layout.
 *
 * forwardRef applied for layout measurement use cases.
 */

import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

// ─── Variants ────────────────────────────────────────────────────────────────

/**
 * CVA variant map for Container size.
 *
 * Values map to design/spacing.ts → layout.container:
 *   `narrow`  → 48rem  (768px)  — max-w-3xl — long-form reading width
 *   `default` → 80rem  (1280px) — max-w-screen-xl — standard content
 *   `wide`    → 96rem  (1536px) — max-w-screen-2xl — full-bleed sections
 */
export const containerVariants = cva(
  [
    "mx-auto w-full",
    // Horizontal padding — responsive gutter
    "px-4 sm:px-6 lg:px-8",
  ],
  {
    variants: {
      size: {
        narrow: "max-w-3xl",
        default: "max-w-screen-xl",
        wide: "max-w-screen-2xl",
      },
    },
    defaultVariants: {
      size: "default",
    },
  },
);

// ─── Types ────────────────────────────────────────────────────────────────────

export interface ContainerProps
  extends
    React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof containerVariants> {
  /**
   * When `true`, renders as a Radix Slot so the container's layout classes
   * are applied to the child element rather than wrapping it in a `<div>`.
   *
   * @example
   * ```tsx
   * <Container asChild size="narrow">
   *   <article>Long-form content</article>
   * </Container>
   * ```
   */
  asChild?: boolean;
}

// ─── Component ────────────────────────────────────────────────────────────────

/**
 * Container component.
 *
 * Centres content and constrains its maximum width using responsive gutters.
 *
 * @param size    - Max-width preset. Defaults to `"default"` (1280px).
 * @param asChild - Apply container styles to child element via Radix Slot.
 * @param ref     - Forwarded to the underlying `<div>` or slot element.
 *
 * @example
 * ```tsx
 * <Container>
 *   <h1>Page heading</h1>
 * </Container>
 *
 * <Container size="narrow">
 *   <article>Long-form prose</article>
 * </Container>
 * ```
 */
const Container = React.forwardRef<HTMLDivElement, ContainerProps>(
  ({ className, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "div";
    return (
      <Comp
        ref={ref}
        className={cn(containerVariants({ size }), className)}
        {...props}
      />
    );
  },
);

Container.displayName = "Container";

export { Container };
