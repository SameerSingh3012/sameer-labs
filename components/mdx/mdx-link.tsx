/**
 * components/mdx/mdx-link.tsx
 *
 * Renders anchor elements inside MDX content.
 *
 * Behaviour:
 *   - External URLs (starting with "http://" or "https://") receive
 *     `target="_blank"` and `rel="noopener noreferrer"` for security,
 *     plus a visually accessible external-link indicator (screen-reader text).
 *   - Internal URLs are rendered as plain anchors without extra attributes.
 *
 * This component is mapped to the `a` element in `mdx-components.tsx`.
 */

import type { ComponentPropsWithoutRef } from "react";

// ─── Helpers ──────────────────────────────────────────────────────────────────

/** Returns true when the href points to an external domain. */
function isExternal(href: string): boolean {
  return href.startsWith("http://") || href.startsWith("https://");
}

// ─── Component ────────────────────────────────────────────────────────────────

type AnchorProps = ComponentPropsWithoutRef<"a">;

/**
 * MDX-aware anchor component.
 *
 * Automatically adds security attributes and an accessible external indicator
 * to any link whose `href` begins with `http://` or `https://`.
 *
 * @param props - Standard `<a>` props; `href` is required for external detection.
 */
export function MdxLink({ href = "", children, ...props }: AnchorProps) {
  const external = isExternal(href);

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" {...props}>
        {children}
        {/* Accessible indicator — visible only to screen readers */}
        <span className="sr-only"> (opens in new tab)</span>
      </a>
    );
  }

  return (
    <a href={href} {...props}>
      {children}
    </a>
  );
}
