/**
 * components/publication/adr-card.tsx
 *
 * SL-035 — Publication primitives.
 *
 * Architecture Decision Record (ADR) card for engineering publications.
 * Renders a structured, numbered record containing:
 *   - ADR number and decision title
 *   - Context (why the decision was needed)
 *   - Alternatives considered
 *   - Consequences (trade-offs, downstream effects)
 *
 * Visual treatment:
 *   - 4px left-border in the "engineer" stage color (zinc-700)
 *   - Numbered chip for sequential ADR ordering
 *   - Section labels in font-mono uppercase
 *
 * RSC-compatible — no client-side logic.
 */

import { cn } from "@/lib/utils";
import { Badge } from "@/components/core/badge";

// ─── Types ────────────────────────────────────────────────────────────────────

export interface ADRCardProps {
  /** Sequential ADR number e.g. 1, 2, 3. */
  number: number;
  /** The decision made e.g. "Use tesseract-ocr over Google Vision API". */
  decision: string;
  /** Why the decision was necessary — the problem context. */
  context: string;
  /** Other approaches that were considered before this decision. */
  alternatives: string[];
  /** Downstream trade-offs and effects of the decision. */
  consequences: string[];
  /** Optional status label e.g. "Accepted", "Superseded". */
  status?: "Accepted" | "Proposed" | "Superseded" | "Deprecated";
  /** Additional class names. */
  className?: string;
}

// ─── Status styles ────────────────────────────────────────────────────────────

const STATUS_STYLES: Record<NonNullable<ADRCardProps["status"]>, string> = {
  Accepted:
    "border-[var(--color-stage-discover)] text-[var(--color-stage-discover)]",
  Proposed:
    "border-[var(--color-stage-observe)] text-[var(--color-stage-observe)]",
  Superseded:
    "border-[var(--color-border)] text-[var(--color-muted-foreground)]",
  Deprecated:
    "border-[var(--color-border)] text-[var(--color-muted-foreground)]",
};

// ─── Component ────────────────────────────────────────────────────────────────

/**
 * Architecture Decision Record card.
 *
 * @example
 * `	sx
 * <ADRCard
 *   number={1}
 *   decision="Tesseract-OCR over Google Vision API"
 *   context="Budget constraints and offline processing requirements ruled out cloud APIs."
 *   alternatives={["Google Vision API", "AWS Textract", "PaddleOCR"]}
 *   consequences={[
 *     "No cloud dependency — runs fully offline.",
 *     "Lower accuracy on low-resolution scans.",
 *   ]}
 *   status="Accepted"
 * />
 * `
 */
export function ADRCard({
  number,
  decision,
  context,
  alternatives,
  consequences,
  status = "Accepted",
  className,
}: ADRCardProps) {
  return (
    <div
      className={cn(
        "my-6 border-l-4 border-l-[var(--color-stage-engineer)]",
        "rounded-r-[var(--radius)] border border-[var(--color-border)]",
        "bg-[var(--color-card)] overflow-hidden",
        className,
      )}
      role="article"
      aria-label={`ADR ${number}: ${decision}`}
    >
      {/* Header */}
      <div className="border-b border-[var(--color-border)] px-5 py-4">
        <div className="mb-2 flex flex-wrap items-center gap-2">
          <span className="font-mono text-[10px] font-medium uppercase tracking-widest text-[var(--color-muted-foreground)]">
            ADR-{String(number).padStart(3, "0")}
          </span>
          {status && (
            <Badge
              variant="outline"
              className={cn("capitalize", STATUS_STYLES[status])}
            >
              {status}
            </Badge>
          )}
        </div>
        <h4 className="text-sm font-semibold leading-snug text-[var(--color-foreground)]">
          {decision}
        </h4>
      </div>

      {/* Body */}
      <div className="divide-y divide-[var(--color-border)]">
        {/* Context */}
        <div className="px-5 py-4">
          <p className="mb-1 font-mono text-[10px] uppercase tracking-widest text-[var(--color-muted-foreground)]">
            Context
          </p>
          <p className="text-sm leading-relaxed text-[var(--color-muted-foreground)]">
            {context}
          </p>
        </div>

        {/* Alternatives */}
        {alternatives.length > 0 && (
          <div className="px-5 py-4">
            <p className="mb-2 font-mono text-[10px] uppercase tracking-widest text-[var(--color-muted-foreground)]">
              Alternatives Considered
            </p>
            <ul className="space-y-1">
              {alternatives.map((alt) => (
                <li
                  key={alt}
                  className="flex items-start gap-2 text-sm text-[var(--color-muted-foreground)]"
                >
                  <span
                    className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[var(--color-border)]"
                    aria-hidden="true"
                  />
                  {alt}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Consequences */}
        {consequences.length > 0 && (
          <div className="px-5 py-4">
            <p className="mb-2 font-mono text-[10px] uppercase tracking-widest text-[var(--color-muted-foreground)]">
              Consequences
            </p>
            <ul className="space-y-1">
              {consequences.map((con) => (
                <li
                  key={con}
                  className="flex items-start gap-2 text-sm text-[var(--color-muted-foreground)]"
                >
                  <span
                    className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[var(--color-stage-engineer)]"
                    aria-hidden="true"
                  />
                  {con}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
