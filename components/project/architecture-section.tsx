/**
 * components/project/architecture-section.tsx
 *
 * Named layout wrapper for the Architecture section of a case study.
 *
 * Architecture documentation is written as MDX prose (tables, diagrams,
 * code blocks). This component wraps that content in a semantic landmark.
 *
 * When an `architectureSlug` is provided from frontmatter, it renders a
 * cross-link to the dedicated architecture deep-dive page in the
 * /architecture collection.
 *
 * Server Component — no client JS required.
 */

import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

// ─── Types ────────────────────────────────────────────────────────────────────

interface ArchitectureSectionProps {
  /** MDX prose or diagram content. */
  children?: ReactNode;
  className?: string;
}

// ─── Component ────────────────────────────────────────────────────────────────

/**
 * Semantic wrapper for the Architecture section of a case study.
 *
 * Renders its children (MDX prose, diagrams, decision records).
 */
export function ArchitectureSection({
  children,
  className,
}: ArchitectureSectionProps) {
  if (!children) return null;

  return (
    <section aria-labelledby="architecture-heading" className={cn(className)}>
      {children}
    </section>
  );
}
