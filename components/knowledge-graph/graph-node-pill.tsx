/**
 * components/knowledge-graph/graph-node-pill.tsx
 *
 * GraphNodePill — Compact entity link chip displaying entity title, kind badge, and version.
 *
 * Server Component — no client JS.
 */

import Link from "next/link";
import type { GraphEntityNode } from "@/lib/knowledge-graph/types";
import { Badge } from "@/components/core/badge";
import { cn } from "@/lib/utils";

interface GraphNodePillProps {
  node: GraphEntityNode;
  className?: string;
}

export function GraphNodePill({ node, className }: GraphNodePillProps) {
  const { title, kind, version, lifecycleStage, href } = node;

  return (
    <Link
      href={href}
      className={cn(
        "inline-flex items-center gap-2 rounded-[var(--radius-sm)] border border-[var(--color-border)] bg-[var(--color-card)] px-2.5 py-1 text-xs font-mono transition-colors hover:border-[var(--color-foreground)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-foreground)]",
        className,
      )}
    >
      <Badge variant="secondary" className="px-1 py-0 text-[9px] uppercase">
        {kind}
      </Badge>
      <span className="font-semibold text-[var(--color-foreground)]">
        {title}
      </span>
      <span className="text-[10px] text-[var(--color-muted-foreground)]">
        {version} · {lifecycleStage}
      </span>
    </Link>
  );
}
