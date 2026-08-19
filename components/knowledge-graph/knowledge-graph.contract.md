# Knowledge Graph Infrastructure — Component Contract

## Purpose

The **Knowledge Graph Infrastructure** (SL-028) unifies and queries bidirectional relational topology across **Systems**, **Research**, **Lab Experiments**, and **Architecture Decision Records**.

---

## Data Model (`lib/knowledge-graph/types.ts`)

- `EntityKind`: `"system" | "research" | "experiment" | "architecture"`
- `KnowledgeRelation`: `{ id, subjectId, predicate, objectId, weight? }`
- `GraphEntityNode`: Every entity node enforces `lifecycleStage`, `version`, and `lastEvolution`.

---

## Relational Query Gateway (`lib/knowledge-graph/queries.ts`)

Pure Server Primitives:

1. `getEntity(id: string)`
2. `getRelatedEntities(id: string)`
3. `getNeighborhood(id: string, depth?: number)`

---

## Contextual Subgraph Component (`components/knowledge-graph/contextual-subgraph.tsx`)

- **Server-First Architecture:** `ContextualSubgraph` is an async RSC that executes `getNeighborhood(entityId)` on the server.
- **Compact Viewport:** Renders horizontal flow SVG canvas (`viewBox="0 0 600 180"`).
- **Progressive Enhancement:** Includes `<EntityConnectionsList>` semantic HTML fallback for non-JS / text reader accessibility.
- **Deep Link:** Includes "Inspect in Observatory →" CTA linking to `/observatory?node=[id]`.
