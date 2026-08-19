/**
 * components/contact/contact-hero.tsx
 *
 * Header section for the Contact Experience (/contact).
 *
 * Server Component.
 */

import { siteConfig } from "@/config/site";
import { Badge } from "@/components/core/badge";
import { Divider } from "@/components/core/divider";

export function ContactHero() {
  return (
    <header className="mb-10 sm:mb-12">
      {/* Eyebrow */}
      <div className="mb-3 flex items-center gap-2">
        <span className="relative flex h-2 w-2" aria-hidden="true">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--color-stage-discover)] opacity-75" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--color-stage-discover)]" />
        </span>
        <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-[var(--color-muted-foreground)]">
          Direct Communication Gateway
        </p>
      </div>

      {/* Main Title */}
      <h1 className="text-[clamp(2.25rem,4.5vw,3.5rem)] font-bold tracking-tight text-[var(--color-foreground)]">
        Contact & Collaboration
      </h1>

      {/* Description */}
      <p className="mt-3 max-w-2xl text-base leading-relaxed text-[var(--color-muted-foreground)]">
        Inquiries regarding AI systems engineering, research collaborations,
        technical advisory, or architectural consultations. Every message is
        reviewed directly.
      </p>

      {/* Telemetry Strip */}
      <div className="mt-6 flex flex-wrap items-center gap-3 font-mono text-xs text-[var(--color-muted-foreground)]">
        <Badge variant="outline" className="text-[11px]">
          Response Window:{" "}
          <strong className="text-[var(--color-foreground)] font-semibold ml-1">
            24–48 Hours
          </strong>
        </Badge>
        <Badge variant="outline" className="text-[11px]">
          Direct:{" "}
          <strong className="text-[var(--color-primary)] font-semibold ml-1">
            {siteConfig.author.email}
          </strong>
        </Badge>
        <span className="hidden sm:inline">·</span>
        <span className="text-[11px] text-[var(--color-muted-foreground)]">
          Bangalore, India (IST / UTC+5:30)
        </span>
      </div>

      <Divider spacing="default" />
    </header>
  );
}
