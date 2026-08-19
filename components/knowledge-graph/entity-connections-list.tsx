/**
 * components/knowledge-graph/entity-connections-list.tsx
 *
 * Progressive enhancement semantic HTML list fallback for connected graph entities.
 * Ensures zero-JS accessibility and SSR readability for Knowledge Graph relationships.
 *
 * Server Component — no client JS.
 */

import Link from "next/link";
import type {
  GraphEntityNode,
  KnowledgeRelation,
} from "@/lib/knowledge-graph/types";
import { Badge } from "@/components/core/badge";

// ─── Component ────────────────────────────────────────────────────────────────

interface EntityConnectionsListProps {
  rootNode: GraphEntityNode;
  neighbors: GraphEntityNode[];
  relations: KnowledgeRelation[];
}

export function EntityConnectionsList({
  rootNode,
  neighbors,
  relations,
}: EntityConnectionsListProps) {
  if (neighbors.length === 0) {
    return (
      <p className="text-xs text-[var(--color-muted-foreground)]">
        No registered graph connections for this entity yet.
      </p>
    );
  }

  return (
    <div
      className="flex flex-col gap-3 font-mono text-xs"
      role="region"
      aria-label="Connected Entities List"
    >
      <ul className="flex flex-col gap-2">
        {neighbors.map((neighbor) => {
          const relation = relations.find(
            (r) =>
              (r.subjectId === rootNode.id && r.objectId === neighbor.id) ||
              (r.objectId === rootNode.id && r.subjectId === neighbor.id),
          );

          return (
            <li
              key={neighbor.id}
              className="flex flex-wrap items-center justify-between gap-2 rounded-[var(--radius-sm)] border border-[var(--color-border)] bg-[var(--color-card)] p-2.5 transition-colors hover:border-[var(--color-foreground)]"
            >
              <div className="flex items-center gap-2">
                <Badge variant="outline" className="text-[9px] uppercase">
                  {neighbor.kind}
                </Badge>

                <Link
                  href={neighbor.href}
                  className="font-semibold text-[var(--color-foreground)] hover:underline"
                >
                  {neighbor.title}
                </Link>

                <span className="text-[10px] text-[var(--color-muted-foreground)]">
                  ({neighbor.version} · {neighbor.lifecycleStage})
                </span>
              </div>

              {relation && (
                <span className="text-[10px] text-[var(--color-muted-foreground)]">
                  Predicate:{" "}
                  <span className="font-semibold text-[var(--color-foreground)]">
                    {relation.predicate}
                  </span>
                </span>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
