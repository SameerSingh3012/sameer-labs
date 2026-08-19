/**
 * components/about/about-explorer.tsx
 *
 * Section guiding visitors through exploring the interconnected Sameer Labs ecosystem.
 *
 * Server Component.
 */

import Link from "next/link";
import { platformAreas } from "@/config/about";
import { Badge } from "@/components/core/badge";
import { Button } from "@/components/core/button";

export function AboutExplorer() {
  return (
    <section aria-labelledby="explorer-heading" className="mb-14">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-3 border-b border-[var(--color-border)] pb-4">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-widest text-[var(--color-muted-foreground)]">
            Ecosystem Map
          </p>
          <h2
            id="explorer-heading"
            className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--color-foreground)]"
          >
            Exploring the Platform
          </h2>
        </div>
        <p className="font-mono text-xs text-[var(--color-muted-foreground)]">
          Interconnected Systems, Research & Knowledge Topology
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {platformAreas.map((area) => (
          <div
            key={area.name}
            className="flex flex-col justify-between rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-card)] p-5 sm:p-6 shadow-sm transition-all hover:border-[var(--color-foreground)]"
          >
            <div>
              <div className="mb-3 flex items-center justify-between">
                <h3 className="text-lg font-bold text-[var(--color-foreground)]">
                  {area.name}
                </h3>
                <Badge variant="outline" className="font-mono text-[10px]">
                  {area.badge}
                </Badge>
              </div>

              <p className="text-xs leading-relaxed text-[var(--color-muted-foreground)]">
                {area.summary}
              </p>

              <p className="mt-3 font-mono text-[11px] text-[var(--color-foreground)]">
                {area.role}
              </p>
            </div>

            <div className="mt-5 border-t border-[var(--color-border)] pt-3">
              <Link
                href={area.href}
                className="font-mono text-xs font-semibold text-[var(--color-foreground)] hover:text-[var(--color-primary)] focus:outline-none focus-visible:underline"
              >
                Explore {area.name} →
              </Link>
            </div>
          </div>
        ))}
      </div>

      {/* Direct Contact Banner */}
      <div className="mt-12 rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-muted)] p-6 sm:p-8 flex flex-wrap items-center justify-between gap-6">
        <div>
          <h3 className="text-xl font-bold text-[var(--color-foreground)]">
            Have a question or collaboration proposal?
          </h3>
          <p className="mt-1.5 text-sm text-[var(--color-muted-foreground)] max-w-xl">
            Whether inquiring about system architecture, research
            collaborations, or technical advisory, we welcome thoughtful
            discussions.
          </p>
        </div>
        <Button
          asChild
          variant="default"
          size="default"
          className="font-mono text-xs"
        >
          <Link href="/contact">Open Contact Gateway →</Link>
        </Button>
      </div>
    </section>
  );
}
