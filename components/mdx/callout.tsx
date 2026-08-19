/**
 * components/mdx/callout.tsx
 *
 * Styled blockquote component for MDX content.
 *
 * Maps to the `blockquote` element in `mdx-components.tsx`.
 * Renders a visually distinct left-bordered callout block.
 *
 * Usage in MDX:
 *   > This is a callout or notable quote.
 */

import type { ComponentPropsWithoutRef } from "react";

// ─── Component ────────────────────────────────────────────────────────────────

type BlockquoteProps = ComponentPropsWithoutRef<"blockquote">;

/**
 * Renders a styled callout block for `<blockquote>` elements in MDX.
 *
 * Visually distinct from body text via a left border accent, muted
 * background, and italic text — consistent with the project design tokens.
 *
 * @param props - Standard `<blockquote>` props.
 */
export function Callout({ children, ...props }: BlockquoteProps) {
  return (
    <blockquote
      className={[
        "my-6 border-l-4 border-[var(--color-primary)]",
        "bg-[var(--color-muted)] px-6 py-4",
        "rounded-r-[var(--radius)]",
        "text-[var(--color-muted-foreground)] italic",
        "[&>p]:text-[var(--color-muted-foreground)] [&>p]:not-italic",
        "[&>p]:mb-0 [&>p:last-child]:mb-0",
      ].join(" ")}
      {...props}
    >
      {children}
    </blockquote>
  );
}
