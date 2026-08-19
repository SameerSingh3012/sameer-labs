/**
 * components/publication/research-note.tsx
 *
 * SL-035 — Publication primitives.
 *
 * Notebook-style annotation component for engineering publications.
 * Renders a visually distinct marginal note — lighter than a full callout,
 * appropriate for inline asides, clarifications, or editorial commentary.
 *
 * Visual treatment:
 *   - Paper-white / off-background surface
 *   - Thin top border (1px, muted)
 *   - Optional "NOTE" prefix label in font-mono
 *   - Smaller body text — clearly secondary to the main content flow
 *
 * RSC-compatible — no client-side logic.
 */

import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils";

// ─── Types ────────────────────────────────────────────────────────────────────

export interface ResearchNoteProps extends ComponentPropsWithoutRef<"aside"> {
  /** Optional custom label. Defaults to "Note". */
  label?: string;
  /** Whether to show the label prefix. Defaults to true. */
  showLabel?: boolean;
}

// ─── Component ────────────────────────────────────────────────────────────────

/**
 * Notebook-style annotation for marginal research notes.
 * Less prominent than PublicationCallout — for brief asides.
 *
 * @example
 * `	sx
 * <ResearchNote>
 *   This threshold was chosen empirically — no formal validation has been
 *   conducted at scale beyond the prototype dataset.
 * </ResearchNote>
 * `
 */
export function ResearchNote({
  label = "Note",
  showLabel = true,
  className,
  children,
  ...props
}: ResearchNoteProps) {
  return (
    <aside
      className={cn(
        // Surface — slightly separated from body
        "my-5 rounded-[var(--radius-sm)]",
        "border border-[var(--color-border)] border-l-2 border-l-[var(--color-border)]",
        "bg-[var(--color-muted)] px-4 py-3",
        className,
      )}
      aria-label={label}
      {...props}
    >
      {showLabel && (
        <span className="mb-1.5 block font-mono text-[9px] uppercase tracking-widest text-[var(--color-muted-foreground)]">
          {label}
        </span>
      )}
      <div className="text-[12px] leading-relaxed text-[var(--color-muted-foreground)] [&>p]:mb-0 [&>p]:text-[12px]">
        {children}
      </div>
    </aside>
  );
}
