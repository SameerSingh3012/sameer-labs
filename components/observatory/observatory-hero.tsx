/**
 * components/observatory/observatory-hero.tsx
 *
 * Header component for The Observatory page.
 *
 * Renders title, subtitle, telemetry summary badges, and node legend.
 * Server Component — no client JS.
 */

import type { ObservatoryGraphData } from "@/types/observatory";
import { Badge } from "@/components/core/badge";
import { Divider } from "@/components/core/divider";

// ─── Component ────────────────────────────────────────────────────────────────

interface ObservatoryHeroProps {
  graphData: ObservatoryGraphData;
}

export function ObservatoryHero({ graphData }: ObservatoryHeroProps) {
  const { nodes } = graphData;

  const systemCount = nodes.filter((n) => n.type === "system").length;
  const researchCount = nodes.filter((n) => n.type === "research").length;
  const experimentCount = nodes.filter((n) => n.type === "experiment").length;
  const insightCount = nodes.filter((n) => n.type === "insight").length;

  return (
    <div className="mb-8">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p
            aria-hidden="true"
            className="mb-2 font-mono text-xs uppercase tracking-widest text-[var(--color-muted-foreground)]"
          >
            Visual Brain & Topology Map
          </p>
          <h1 className="text-3xl font-bold tracking-tight text-[var(--color-foreground)] sm:text-4xl">
            The Observatory
          </h1>
        </div>

        {/* Telemetry Metric Pills */}
        <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
          <div className="rounded-[var(--radius-sm)] border border-[var(--color-border)] bg-[var(--color-muted)] px-3 py-1 text-[var(--color-muted-foreground)]">
            Systems:{" "}
            <span className="font-semibold text-[var(--color-foreground)]">
              {systemCount}
            </span>
          </div>
          <div className="rounded-[var(--radius-sm)] border border-[var(--color-border)] bg-[var(--color-muted)] px-3 py-1 text-[var(--color-muted-foreground)]">
            Research:{" "}
            <span className="font-semibold text-[var(--color-foreground)]">
              {researchCount}
            </span>
          </div>
          <div className="rounded-[var(--radius-sm)] border border-[var(--color-border)] bg-[var(--color-muted)] px-3 py-1 text-[var(--color-muted-foreground)]">
            Experiments:{" "}
            <span className="font-semibold text-[var(--color-foreground)]">
              {experimentCount}
            </span>
          </div>
          <div className="rounded-[var(--radius-sm)] border border-[var(--color-border)] bg-[var(--color-muted)] px-3 py-1 text-[var(--color-muted-foreground)]">
            Insights:{" "}
            <span className="font-semibold text-[var(--color-foreground)]">
              {insightCount}
            </span>
          </div>
        </div>
      </div>

      <p className="max-w-2xl text-sm leading-relaxed text-[var(--color-muted-foreground)]">
        An interactive knowledge map visualizing how engineering systems, active
        research threads, experiments, and architectural insights connect and
        evolve across Sameer Labs.
      </p>

      {/* Legend & Controls Indicator */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--color-border)] pt-4">
        <div className="flex flex-wrap items-center gap-3 text-xs">
          <span className="font-mono text-[10px] uppercase text-[var(--color-muted-foreground)]">
            Legend:
          </span>
          <Badge variant="default" className="font-mono text-[10px]">
            System
          </Badge>
          <Badge variant="secondary" className="font-mono text-[10px]">
            Research
          </Badge>
          <Badge variant="outline" className="font-mono text-[10px]">
            Experiment
          </Badge>
          <Badge variant="muted" className="font-mono text-[10px]">
            Insight
          </Badge>
        </div>

        <p className="font-mono text-[10px] text-[var(--color-muted-foreground)]">
          Pan: Drag background · Zoom: Scroll / Buttons · Select: Click node ·
          Navigate: Arrow keys
        </p>
      </div>

      <Divider spacing="sm" />
    </div>
  );
}
