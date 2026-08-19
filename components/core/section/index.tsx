/**
 * components/core/section/index.tsx
 *
 * Section — semantic page section with consistent vertical rhythm.
 *
 * Renders a `<section>` element by default. The `as` prop allows overriding
 * to `<div>`, `<article>`, `<aside>`, `<header>`, or `<footer>` when the
 * semantic element is determined by context rather than the component itself.
 *
 * Spacing values trace to design/spacing.ts → section.
 * Background token traces to design/colors.ts → lightColors.muted.
 *
 * forwardRef applied for intersection observer and scroll anchor use cases.
 */

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

// ─── Variants ────────────────────────────────────────────────────────────────

/**
 * CVA variant map for Section.
 *
 * Spacing values mirror design/spacing.ts → section:
 *   `none`    — py-0 (no padding)
 *   `sm`      — py-10 md:py-14 (2.5rem / 3.5rem)
 *   `default` — py-16 md:py-24 (4rem / 6rem)
 *   `lg`      — py-24 md:py-32 (6rem / 8rem)
 */
export const sectionVariants = cva("", {
  variants: {
    /**
     * Vertical padding preset.
     *
     * `none`    — caller controls all spacing
     * `sm`      — compact sections (features list, secondary content)
     * `default` — standard page sections
     * `lg`      — hero sections, prominent features
     */
    spacing: {
      none: "py-0",
      sm: "py-10 md:py-14",
      default: "py-16 md:py-24",
      lg: "py-24 md:py-32",
    },
    /**
     * Background style.
     *
     * `default` — transparent (inherits page background)
     * `muted`   — `--color-muted` background for visual alternation
     */
    background: {
      default: "",
      muted: "bg-[var(--color-muted)]",
    },
  },
  defaultVariants: {
    spacing: "default",
    background: "default",
  },
});

// ─── Types ────────────────────────────────────────────────────────────────────

export interface SectionProps
  extends
    React.HTMLAttributes<HTMLElement>,
    VariantProps<typeof sectionVariants> {
  /**
   * Override the rendered HTML element.
   *
   * Defaults to `"section"`. Use `"div"` when this wrapper should not
   * introduce a new landmark region (e.g., inside an existing `<section>`).
   */
  as?: React.ElementType;
}

// ─── Component ────────────────────────────────────────────────────────────────

/**
 * Section component.
 *
 * @param spacing    - Vertical padding preset. Defaults to `"default"`.
 * @param background - Background style. Defaults to `"default"` (transparent).
 * @param as         - Override HTML element. Defaults to `"section"`.
 * @param ref        - Forwarded to the underlying element.
 *
 * @example
 * ```tsx
 * <Section>
 *   <Container>…</Container>
 * </Section>
 *
 * <Section spacing="lg" background="muted">
 *   <Container>…</Container>
 * </Section>
 *
 * <Section as="div" spacing="none">
 *   <Container>…</Container>
 * </Section>
 * ```
 */
const Section = React.forwardRef<HTMLElement, SectionProps>(
  ({ className, spacing, background, as: Comp = "section", ...props }, ref) => (
    <Comp
      ref={ref}
      className={cn(sectionVariants({ spacing, background }), className)}
      {...props}
    />
  ),
);

Section.displayName = "Section";

export { Section };
