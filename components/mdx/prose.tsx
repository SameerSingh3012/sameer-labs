/**
 * components/mdx/prose.tsx
 *
 * Wrapper component that applies consistent prose typography to MDX content.
 * Used as the outermost container for all rendered MDX bodies.
 *
 * Intentionally unstyled by Tailwind's prose plugin — styling is driven
 * purely by the design token system in globals.css and scoped class overrides
 * defined here, so there is no dependency on @tailwindcss/typography.
 */

import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils";

// ─── Types ────────────────────────────────────────────────────────────────────

interface ProseProps extends ComponentPropsWithoutRef<"article"> {
  /** Additional class names to merge onto the article element. */
  className?: string;
}

// ─── Component ────────────────────────────────────────────────────────────────

/**
 * Renders its children inside an `<article>` element with a consistent
 * prose typography style derived from the project's design tokens.
 *
 * All MDX page layouts should wrap the rendered MDX output with this component.
 *
 * @param props - Standard `<article>` props forwarded as-is, plus `className`.
 */
export function Prose({ className, children, ...props }: ProseProps) {
  return (
    <article
      className={cn("prose-content w-full max-w-none", className)}
      {...props}
    >
      {children}
    </article>
  );
}
