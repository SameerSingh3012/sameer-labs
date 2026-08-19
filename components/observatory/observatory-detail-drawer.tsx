"use client";

/**
 * components/observatory/observatory-detail-drawer.tsx
 *
 * Slide-over detail drawer inspecting the active node in The Observatory (SL-041 Evolution).
 *
 * Supports multi-hop relationship metrics, connected neighbor listing with
 * semantic relationship types, click-to-focus navigation, and mobile bottom sheet.
 */

import Link from "next/link";
import type { ObservatoryNode, ObservatoryEdge } from "@/types/observatory";
import { Badge } from "@/components/core/badge";
import { Button } from "@/components/core/button";
import { Divider } from "@/components/core/divider";

// ─── Inline SVGs ──────────────────────────────────────────────────────────────

function CloseIcon() {
  return (
    <svg
      aria-hidden="true"
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  );
}

function ArrowUpRightIcon() {
  return (
    <svg
      aria-hidden="true"
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <line x1="7" y1="17" x2="17" y2="7" />
      <polyline points="7 7 17 7 17 17" />
    </svg>
  );
}

// ─── Node Type Variants ───────────────────────────────────────────────────────

const TYPE_BADGE_VARIANTS: Record<
  ObservatoryNode["type"],
  "default" | "secondary" | "outline" | "muted"
> = {
  system: "default",
  research: "secondary",
  experiment: "outline",
  insight: "muted",
};

// ─── Types ────────────────────────────────────────────────────────────────────

export interface ConnectedNeighborItem {
  node: ObservatoryNode;
  relationshipType: ObservatoryEdge["type"];
  isOutgoing: boolean;
}

interface ObservatoryDetailDrawerProps {
  node: ObservatoryNode | null;
  oneHopCount: number;
  twoHopCount: number;
  connectedNeighbors: ConnectedNeighborItem[];
  onSelectNode: (nodeId: string) => void;
  onClose: () => void;
}

export function ObservatoryDetailDrawer({
  node,
  oneHopCount,
  twoHopCount,
  connectedNeighbors,
  onSelectNode,
  onClose,
}: ObservatoryDetailDrawerProps) {
  if (!node) return null;

  return (
    <aside
      className="absolute bottom-4 right-4 top-4 z-30 w-full max-w-sm overflow-y-auto rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-card)] p-6 backdrop-blur-md shadow-2xl transition-all duration-300 flex flex-col justify-between max-sm:bottom-0 max-sm:left-0 max-sm:right-0 max-sm:top-auto max-sm:max-h-[65vh] max-sm:rounded-b-none"
      role="complementary"
      aria-label={`Node Inspection Panel for ${node.label}`}
    >
      <div>
        {/* Drawer Header */}
        <div className="mb-4 flex items-center justify-between border-b border-[var(--color-border)] pb-3">
          <div className="flex items-center gap-2">
            <Badge variant={TYPE_BADGE_VARIANTS[node.type]}>
              <span className="font-mono text-[10px] uppercase tracking-wider">
                {node.type}
              </span>
            </Badge>
            <span className="font-mono text-xs font-semibold text-[var(--color-foreground)]">
              {node.version}
            </span>
          </div>

          <Button
            variant="ghost"
            size="icon-sm"
            onClick={onClose}
            aria-label="Close inspector drawer"
          >
            <CloseIcon />
          </Button>
        </div>

        {/* Node Title & Subtitle */}
        <h3 className="text-xl font-bold tracking-tight text-[var(--color-foreground)]">
          {node.label}
        </h3>
        <p className="mt-1 font-mono text-xs text-[var(--color-muted-foreground)]">
          {node.subtitle}
        </p>

        <Divider spacing="sm" />

        {/* Multi-Hop Topology Telemetry */}
        <div className="flex flex-col gap-2.5 font-mono text-xs">
          <div className="flex justify-between border-b border-[var(--color-border)] pb-2">
            <span className="text-[var(--color-muted-foreground)]">
              Lifecycle Stage:
            </span>
            <span className="font-semibold uppercase text-[var(--color-foreground)]">
              {node.lifecycleStage}
            </span>
          </div>

          {node.statusOrMetric && (
            <div className="flex justify-between border-b border-[var(--color-border)] pb-2">
              <span className="text-[var(--color-muted-foreground)]">
                Telemetry Signal:
              </span>
              <span className="font-semibold text-[var(--color-foreground)]">
                {node.statusOrMetric}
              </span>
            </div>
          )}

          <div className="flex justify-between border-b border-[var(--color-border)] pb-2">
            <span className="text-[var(--color-muted-foreground)]">
              1-Hop Connections:
            </span>
            <span className="font-semibold text-[var(--color-foreground)]">
              {oneHopCount} direct
            </span>
          </div>

          <div className="flex justify-between border-b border-[var(--color-border)] pb-2">
            <span className="text-[var(--color-muted-foreground)]">
              2-Hop Horizon:
            </span>
            <span className="font-semibold text-[var(--color-foreground)]">
              {twoHopCount} reachable
            </span>
          </div>
        </div>

        {/* Connected Neighbors List */}
        {connectedNeighbors.length > 0 && (
          <div className="mt-4">
            <h4 className="mb-2 font-mono text-[10px] uppercase tracking-wider text-[var(--color-muted-foreground)]">
              Connected Topology ({connectedNeighbors.length})
            </h4>
            <div className="flex flex-col gap-1.5 max-h-40 overflow-y-auto pr-1">
              {connectedNeighbors.map(
                ({ node: neighbor, relationshipType }) => (
                  <button
                    key={neighbor.id}
                    type="button"
                    onClick={() => onSelectNode(neighbor.id)}
                    className="flex items-center justify-between rounded-[var(--radius-sm)] border border-[var(--color-border)] bg-[var(--color-background)] px-2.5 py-1.5 text-left font-mono text-xs transition-colors hover:border-[var(--color-foreground)] hover:bg-[var(--color-muted)]"
                  >
                    <span className="truncate font-medium text-[var(--color-foreground)]">
                      {neighbor.label}
                    </span>
                    <span className="ml-2 text-[10px] text-[var(--color-muted-foreground)]">
                      {relationshipType}
                    </span>
                  </button>
                ),
              )}
            </div>
          </div>
        )}
      </div>

      {/* Action Footer */}
      <div className="pt-4 border-t border-[var(--color-border)] mt-4">
        <Button asChild variant="default" className="w-full justify-between">
          <Link href={node.href}>
            Inspect Full Entity
            <ArrowUpRightIcon />
          </Link>
        </Button>
      </div>
    </aside>
  );
}
