/**
 * components/blog/blog-hero.tsx
 *
 * Header section for the Technical Writing & Engineering Blog (/blog).
 *
 * Server Component.
 */

import { Badge } from "@/components/core/badge";
import { Divider } from "@/components/core/divider";

interface BlogHeroProps {
  totalCount: number;
  activeFilter?: { type: "tag" | "stage"; value: string };
}

export function BlogHero({ totalCount, activeFilter }: BlogHeroProps) {
  return (
    <header className="mb-10 sm:mb-12">
      {/* Eyebrow */}
      <div className="mb-3 flex items-center gap-2">
        <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-[var(--color-muted-foreground)]">
          Technical Writing & System Insights
        </p>
      </div>

      {/* Main Title */}
      <h1 className="text-[clamp(2rem,4vw,3rem)] font-bold tracking-tight text-[var(--color-foreground)]">
        Engineering Blog
      </h1>

      {/* Description */}
      <p className="mt-3 max-w-2xl text-base leading-relaxed text-[var(--color-muted-foreground)]">
        In-depth technical write-ups, architectural trade-off analyses, and
        engineering notes documented across AI systems, data infrastructure, and
        platform design.
      </p>

      {/* Telemetry Counter Strip */}
      <div className="mt-6 flex flex-wrap items-center gap-3 font-mono text-xs text-[var(--color-muted-foreground)]">
        <Badge variant="outline" className="text-[11px]">
          <strong className="text-[var(--color-foreground)] font-semibold">
            {totalCount}
          </strong>{" "}
          Articles Published
        </Badge>
        {activeFilter && (
          <Badge variant="secondary" className="text-[11px]">
            Filtered by {activeFilter.type}:{" "}
            <strong className="text-[var(--color-foreground)] font-semibold ml-1">
              {activeFilter.value}
            </strong>
          </Badge>
        )}
        <span className="hidden sm:inline">·</span>
        <span className="text-[11px] text-[var(--color-muted-foreground)]">
          Integrated with Knowledge Graph (SL-028)
        </span>
      </div>

      <Divider spacing="default" />
    </header>
  );
}
