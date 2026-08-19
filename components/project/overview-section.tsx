/**
 * components/project/overview-section.tsx
 *
 * Renders the MDX body prose for the project case study.
 *
 * This is the primary narrative content section — problem, solution,
 * architecture, and challenges are written as H2 sections inside the
 * MDX body and rendered here through the compiled MDX component.
 *
 * The `Prose` wrapper applies consistent typography to all MDX elements.
 *
 * Server Component — no client JS required.
 */

import type { FC } from "react";
import type { MDXComponents } from "mdx/types";
import { Prose } from "@/components/mdx/prose";

// ─── Types ────────────────────────────────────────────────────────────────────

interface OverviewSectionProps {
  /** The compiled MDX `Content` component from `compileMDX()`. */
  Content: FC<{ components?: MDXComponents }>;
}

// ─── Component ────────────────────────────────────────────────────────────────

/**
 * Renders the compiled MDX body inside a `Prose` typography wrapper.
 *
 * Isolates the MDX rendering concern from the page layout. The page
 * simply passes the compiled `Content` component down — it does not
 * need to know anything about how MDX is processed.
 *
 * @param props.Content - The async RSC returned by `compileMDX(body)`.
 */
export function OverviewSection({ Content }: OverviewSectionProps) {
  return (
    <section aria-label="Project overview">
      <Prose>
        <Content />
      </Prose>
    </section>
  );
}
