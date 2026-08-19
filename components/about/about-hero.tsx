/**
 * components/about/about-hero.tsx
 *
 * Hero section for the About experience (/about).
 *
 * Server Component.
 */

import { creatorIdentity, laboratoryPhilosophy } from "@/config/about";
import { Badge } from "@/components/core/badge";
import { Divider } from "@/components/core/divider";

export function AboutHero() {
  return (
    <header className="mb-12 sm:mb-16">
      {/* Eyebrow */}
      <div className="mb-3 flex items-center gap-2">
        <span className="relative flex h-2 w-2" aria-hidden="true">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--color-primary)] opacity-75" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--color-primary)]" />
        </span>
        <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-[var(--color-muted-foreground)]">
          Engineering & Research Laboratory
        </p>
      </div>

      {/* Title */}
      <h1 className="text-[clamp(2.25rem,4.5vw,3.5rem)] font-bold tracking-tight text-[var(--color-foreground)]">
        About Sameer Labs
      </h1>

      {/* Mission */}
      <p className="mt-4 max-w-3xl text-lg sm:text-xl font-normal leading-relaxed text-[var(--color-foreground)]">
        {laboratoryPhilosophy.mission}
      </p>

      {/* Creator Metadata Strip */}
      <div className="mt-8 flex flex-wrap items-center gap-3 font-mono text-xs text-[var(--color-muted-foreground)]">
        <Badge variant="outline" className="text-[11px]">
          Author:{" "}
          <strong className="text-[var(--color-foreground)] font-semibold ml-1">
            {creatorIdentity.name}
          </strong>
        </Badge>
        <Badge variant="outline" className="text-[11px]">
          Role:{" "}
          <strong className="text-[var(--color-foreground)] font-semibold ml-1">
            {creatorIdentity.role}
          </strong>
        </Badge>
        <span className="hidden sm:inline">·</span>
        <span className="text-[11px] text-[var(--color-muted-foreground)]">
          Bangalore, India
        </span>
      </div>

      <Divider spacing="default" />
    </header>
  );
}
