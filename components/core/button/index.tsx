/**
 * components/core/button/index.tsx
 *
 * Button — primary interactive control.
 *
 * Built with:
 *   - CVA for variant/size composition
 *   - Radix Slot (`asChild`) for polymorphic rendering
 *   - forwardRef for full ref forwarding to the underlying element
 *
 * All visual values reference CSS custom properties from
 * styles/variables.css — no hardcoded colours, radii, or durations.
 */

import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

// ─── Variants ────────────────────────────────────────────────────────────────

/**
 * CVA variant map for Button.
 *
 * Base classes apply to every variant. Variant and size classes are
 * merged on top. All colours reference `--color-*` CSS custom properties;
 * radius references `--radius`; transition references `--transition-base`.
 */
export const buttonVariants = cva(
  [
    // Layout
    "inline-flex items-center justify-center gap-2",
    "whitespace-nowrap",
    // Typography
    "text-sm font-medium",
    // Shape — consumes design/radius.ts → radiusAlias.control → --radius
    "rounded-[var(--radius)]",
    // Transition — consumes design/motion.ts → transition.base → --transition-base
    "transition-colors duration-[var(--transition-base)]",
    // Focus ring — semantic foreground token
    "focus-visible:outline-none",
    "focus-visible:ring-2 focus-visible:ring-offset-2",
    "focus-visible:ring-[var(--color-foreground)]",
    // Disabled
    "disabled:pointer-events-none disabled:opacity-50",
    // UX
    "cursor-pointer select-none",
  ],
  {
    variants: {
      /**
       * Visual treatment.
       *
       * `default`     — filled primary surface
       * `secondary`   — muted filled surface
       * `outline`     — bordered, transparent background
       * `ghost`       — borderless, transparent background
       * `destructive` — filled danger surface
       * `link`        — inline text link appearance, no padding
       */
      variant: {
        default:
          "bg-[var(--color-primary)] text-primary-foreground [color:var(--color-primary-foreground)] hover:opacity-90",
        secondary:
          "bg-[var(--color-secondary)] text-secondary-foreground [color:var(--color-secondary-foreground)] hover:opacity-80",
        outline:
          "border border-[var(--color-border)] bg-transparent text-foreground [color:var(--color-foreground)] hover:bg-[var(--color-muted)]",
        ghost:
          "bg-transparent text-foreground [color:var(--color-foreground)] hover:bg-[var(--color-muted)]",
        destructive:
          "bg-[var(--color-destructive)] text-destructive-foreground [color:var(--color-destructive-foreground)] hover:opacity-90",
        link: "bg-transparent text-foreground [color:var(--color-foreground)] underline-offset-4 hover:underline p-0 h-auto",
      },
      /**
       * Height and horizontal padding.
       *
       * `sm`      — compact controls (8px × 32px)
       * `default` — standard controls (10px × 40px)
       * `lg`      — prominent CTAs (12px × 48px)
       * `icon`    — square icon button (40×40)
       * `icon-sm` — small square icon button (32×32)
       */
      size: {
        sm: "h-8 px-3 text-xs",
        default: "h-10 px-4",
        lg: "h-12 px-6 text-base",
        icon: "h-10 w-10 p-0",
        "icon-sm": "h-8 w-8 p-0",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

// ─── Types ────────────────────────────────────────────────────────────────────

export interface ButtonProps
  extends
    React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  /**
   * When `true`, the Button renders its child element as the root node,
   * merging all props and the ref onto the child via Radix Slot.
   * Use this to render a `<Link>` or `<a>` with button styling.
   *
   * @example
   * ```tsx
   * <Button asChild variant="default">
   *   <Link href="/projects">View projects</Link>
   * </Button>
   * ```
   */
  asChild?: boolean;
}

// ─── Component ────────────────────────────────────────────────────────────────

/**
 * Button component.
 *
 * @param variant  - Visual treatment. Defaults to `"default"`.
 * @param size     - Size preset. Defaults to `"default"`.
 * @param asChild  - Render as Radix Slot (polymorphic). Defaults to `false`.
 * @param ref      - Forwarded ref to the underlying `<button>` or slot element.
 *
 * @example
 * ```tsx
 * <Button>Submit</Button>
 * <Button variant="outline" size="sm">Cancel</Button>
 * <Button asChild variant="default"><Link href="/">Home</Link></Button>
 * ```
 */
const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  },
);

Button.displayName = "Button";

export { Button };
