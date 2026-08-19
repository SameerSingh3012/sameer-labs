/**
 * components/core/card/index.tsx
 *
 * Card — bordered surface container for grouping related content.
 *
 * Composed of primitive sub-components that can be used independently
 * or composed together:
 *
 *   Card           — root bordered container
 *   CardHeader     — top section (title + description)
 *   CardTitle      — heading inside CardHeader
 *   CardDescription — supporting text inside CardHeader
 *   CardContent    — main body region
 *   CardFooter     — bottom section (actions, meta)
 *
 * All sub-components forward refs. No hardcoded colour, radius, shadow,
 * or spacing values — all values reference CSS custom properties.
 */

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

// ─── Card root variants ───────────────────────────────────────────────────────

/**
 * CVA variant map for the Card root element.
 *
 * `default`   — standard bordered card surface
 * `ghost`     — no border, no background (transparent container)
 * `elevated`  — border + shadow-sm lift (for floating contexts)
 */
export const cardVariants = cva(
  [
    "flex flex-col",
    // Shape — design/radius.ts → radiusAlias.card → --radius-lg
    "rounded-[var(--radius-lg)]",
    // Background — design/colors.ts → lightColors.card
    "bg-[var(--color-card)] text-[var(--color-card-foreground)]",
  ],
  {
    variants: {
      variant: {
        default: "border border-[var(--color-border)]",
        ghost: "border-0 bg-transparent",
        elevated:
          "border border-[var(--color-border)] shadow-[var(--shadow-sm)]",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

// ─── Types ────────────────────────────────────────────────────────────────────

export interface CardProps
  extends
    React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof cardVariants> {}

export type CardHeaderProps = React.HTMLAttributes<HTMLDivElement>;
export type CardTitleProps = React.HTMLAttributes<HTMLHeadingElement>;
export type CardDescriptionProps = React.HTMLAttributes<HTMLParagraphElement>;
export type CardContentProps = React.HTMLAttributes<HTMLDivElement>;
export type CardFooterProps = React.HTMLAttributes<HTMLDivElement>;

// ─── Sub-components ───────────────────────────────────────────────────────────

/**
 * Root card container.
 *
 * @param variant - Visual treatment. Defaults to `"default"`.
 */
const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className, variant, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(cardVariants({ variant }), className)}
      {...props}
    />
  ),
);
Card.displayName = "Card";

/**
 * Card header — contains `CardTitle` and optionally `CardDescription`.
 * Provides consistent top padding and gap.
 */
const CardHeader = React.forwardRef<HTMLDivElement, CardHeaderProps>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn("flex flex-col gap-1.5 p-6", className)}
      {...props}
    />
  ),
);
CardHeader.displayName = "CardHeader";

/**
 * Card title — semantic heading inside a card.
 * Renders as `<h3>` by default to sit below page/section headings in the DOM.
 * Override via `as` on the parent if a different heading level is required.
 */
const CardTitle = React.forwardRef<HTMLHeadingElement, CardTitleProps>(
  ({ className, ...props }, ref) => (
    <h3
      ref={ref}
      className={cn(
        "text-base font-semibold leading-snug tracking-tight",
        "text-[var(--color-foreground)]",
        className,
      )}
      {...props}
    />
  ),
);
CardTitle.displayName = "CardTitle";

/**
 * Card description — supporting text beneath the title.
 */
const CardDescription = React.forwardRef<
  HTMLParagraphElement,
  CardDescriptionProps
>(({ className, ...props }, ref) => (
  <p
    ref={ref}
    className={cn(
      "text-sm leading-relaxed text-[var(--color-muted-foreground)]",
      className,
    )}
    {...props}
  />
));
CardDescription.displayName = "CardDescription";

/**
 * Card content — main body area.
 * Padding matches `CardHeader` for visual rhythm.
 * Top padding removed when CardHeader is present (gap handled by flex).
 */
const CardContent = React.forwardRef<HTMLDivElement, CardContentProps>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn("p-6 pt-0", className)} {...props} />
  ),
);
CardContent.displayName = "CardContent";

/**
 * Card footer — bottom section for actions, dates, or meta information.
 * Aligns children horizontally with a gap and matching side padding.
 */
const CardFooter = React.forwardRef<HTMLDivElement, CardFooterProps>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn("flex items-center gap-4 p-6 pt-0", className)}
      {...props}
    />
  ),
);
CardFooter.displayName = "CardFooter";

export {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
};
