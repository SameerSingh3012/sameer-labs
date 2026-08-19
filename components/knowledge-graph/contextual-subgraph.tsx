/**
 * components/knowledge-graph/contextual-subgraph.tsx
 *
 * ContextualSubgraph — Embedded Knowledge Graph Component for detail pages (SL-028).
 *
 * Renders a compact, horizontal 1-hop flow graph around a root entity node.
 * Server-first architecture with progressive enhancement fallback.
 */

import Link from "next/link";
import { getNeighborhood } from "@/lib/knowledge-graph/queries";
import { formatDate } from "@/lib/utils";
import { Badge } from "@/components/core/badge";
import { Button } from "@/components/core/button";
import { Divider } from "@/components/core/divider";
import { EntityConnectionsList } from "./entity-connections-list";

// ─── Inline SVGs ──────────────────────────────────────────────────────────────

function ObservatoryLinkIcon() {
  return (
    <svg
      aria-hidden="true"
      width="12"
      height="12"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <circle cx="12" cy="12" r="10" />
      <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
      <line x1="2" y1="12" x2="22" y2="12" />
    </svg>
  );
}

// ─── Types ────────────────────────────────────────────────────────────────────

interface ContextualSubgraphProps {
  entityId: string;
  title?: string;
}

// ─── Component ────────────────────────────────────────────────────────────────

export async function ContextualSubgraph({
  entityId,
  title = "Knowledge Topology & Connected Graph",
}: ContextualSubgraphProps) {
  let neighborhood;

  try {
    neighborhood = await getNeighborhood(entityId, 1);
  } catch {
    return null; // Gracefully suppress if entity has no registered graph node
  }

  const { rootNode, directNeighbors, relations } = neighborhood;

  const leftNeighbors = directNeighbors.slice(
    0,
    Math.ceil(directNeighbors.length / 2),
  );
  const rightNeighbors = directNeighbors.slice(
    Math.ceil(directNeighbors.length / 2),
  );

  return (
    <div
      className="my-6 sm:my-8 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-card)] p-5 sm:p-6 shadow-sm transition-colors duration-200 hover:border-[var(--color-foreground)]"
      role="region"
      aria-label={`Knowledge Graph Topology for ${rootNode.title}`}
    >
      {/* Header */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-[var(--color-border)] pb-3">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-widest text-[var(--color-muted-foreground)]">
            Relational Infrastructure
          </p>
          <h3 className="text-base font-semibold tracking-tight text-[var(--color-foreground)]">
            {title}
          </h3>
        </div>

        <Button
          asChild
          variant="outline"
          size="sm"
          className="font-mono text-xs"
        >
          <Link href={`/observatory?node=${rootNode.id}`}>
            <ObservatoryLinkIcon />
            <span className="ml-1.5">Inspect in Observatory</span>
          </Link>
        </Button>
      </div>

      {/* Root Node Telemetry Metadata */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4 font-mono text-xs text-[var(--color-muted-foreground)]">
        <div className="flex items-center gap-2">
          <Badge variant="default" className="text-[10px] uppercase">
            {rootNode.kind}
          </Badge>
          <span className="font-semibold text-[var(--color-foreground)]">
            {rootNode.title}
          </span>
          <span>({rootNode.version})</span>
        </div>

        <div className="flex items-center gap-3 text-[11px]">
          <span>
            Lifecycle:{" "}
            <strong className="uppercase text-[var(--color-foreground)]">
              {rootNode.lifecycleStage}
            </strong>
          </span>
          <span>·</span>
          <span>
            Evolved:{" "}
            {formatDate(rootNode.lastEvolution, {
              year: "numeric",
              month: "short",
            })}
          </span>
        </div>
      </div>

      {/* Compact Horizontal SVG Flow Graph */}
      <div className="mb-6 h-[180px] w-full overflow-hidden rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-background)]">
        <svg viewBox="0 0 600 180" className="h-full w-full select-none">
          <defs>
            <pattern
              id="subgraph-grid"
              width="20"
              height="20"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 20 0 L 0 0 0 20"
                fill="none"
                stroke="var(--color-border)"
                strokeWidth="0.5"
                strokeOpacity="0.3"
              />
            </pattern>
          </defs>

          <rect
            width="600"
            height="180"
            fill="url(#subgraph-grid)"
            aria-hidden="true"
          />

          {/* Left Incoming Edges */}
          {leftNeighbors.map((n, idx) => {
            const y = 40 + idx * (100 / Math.max(leftNeighbors.length, 1));
            return (
              <g key={`edge-left-${n.id}`}>
                <path
                  d={`M 140 ${y} Q 220 ${y}, 300 90`}
                  fill="none"
                  stroke="var(--color-border)"
                  strokeWidth="1.5"
                />
                <circle
                  cx="140"
                  cy={y}
                  r="14"
                  fill="var(--color-secondary)"
                  stroke="var(--color-foreground)"
                  strokeWidth="1.5"
                />
                <text
                  x="140"
                  y={y + 4}
                  textAnchor="middle"
                  className="font-mono text-[9px] font-semibold fill-[var(--color-foreground)]"
                >
                  {n.title.substring(0, 3)}
                </text>
              </g>
            );
          })}

          {/* Right Outgoing Edges */}
          {rightNeighbors.map((n, idx) => {
            const y = 40 + idx * (100 / Math.max(rightNeighbors.length, 1));
            return (
              <g key={`edge-right-${n.id}`}>
                <path
                  d={`M 300 90 Q 380 ${y}, 460 ${y}`}
                  fill="none"
                  stroke="var(--color-border)"
                  strokeWidth="1.5"
                />
                <circle
                  cx="460"
                  cy={y}
                  r="14"
                  fill="var(--color-muted)"
                  stroke="var(--color-foreground)"
                  strokeWidth="1.5"
                />
                <text
                  x="460"
                  y={y + 4}
                  textAnchor="middle"
                  className="font-mono text-[9px] font-semibold fill-[var(--color-foreground)]"
                >
                  {n.title.substring(0, 3)}
                </text>
              </g>
            );
          })}

          {/* Center Root Node */}
          <g>
            <circle
              cx="300"
              cy="90"
              r="24"
              fill="var(--color-primary)"
              stroke="var(--color-foreground)"
              strokeWidth="2.5"
            />
            <circle
              cx="300"
              cy="90"
              r="30"
              fill="none"
              stroke="var(--color-foreground)"
              strokeWidth="1"
              className="animate-pulse"
            />
            <text
              x="300"
              y="94"
              textAnchor="middle"
              className="font-mono text-[10px] font-bold fill-[var(--color-primary-foreground)]"
            >
              ROOT
            </text>
          </g>
        </svg>
      </div>

      <Divider spacing="sm" />

      {/* Progressive Enhancement Fallback List */}
      <EntityConnectionsList
        rootNode={rootNode}
        neighbors={directNeighbors}
        relations={relations}
      />
    </div>
  );
}
