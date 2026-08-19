/**
 * components/diagrams/publications/astra/astra-sequence-diagram.tsx
 *
 * SL-037 — Astra Publication Diagram
 *
 * Sequence diagram in Astra rendered as a native, responsive SVG diagram snapped to a 16px grid.
 *
 * Visualizes:
 *   1. SHA-256 Fingerprint calculation at Ingestion
 *   2. Atomic Redis lock deduplication check
 *   3. Cached state return (35% cost saved)
 *   4. State Machine DAG execution
 *   5. Primary LLM stage 1 invocation & confidence calculation
 *   6. Field-level uncertainty routing (Micro-prompt execution on low confidence)
 *   7. Final settlement to PostgreSQL audit log
 */

import { DiagramCanvas } from "../../core/diagram-canvas";
import { DiagramGroup } from "../../core/diagram-group";
import { DiagramConnector } from "../../core/diagram-connector";
import { SystemNode } from "../../primitives/system-node";
import { StorageNode } from "../../primitives/storage-node";
import { ValidationNode } from "../../primitives/validation-node";
import { DecisionNode } from "../../primitives/decision-node";

export function AstraSequenceDiagram() {
  return (
    <DiagramCanvas
      width={960}
      height={480}
      title="Astra System Architecture & DAG Request Lifecycle"
      description="Interactive topology map showing request deduplication, state machine execution, field-level uncertainty routing, and audit log settlement."
    >
      {/* ── Subsystem Region Groups ── */}
      <DiagramGroup
        x={32}
        y={32}
        width={240}
        height={416}
        label="Ingestion & Cache"
        sublabel="FastAPI + Redis"
      />
      <DiagramGroup
        x={304}
        y={32}
        width={352}
        height={416}
        label="State Engine & AI Inference"
        sublabel="DAG + OpenAI"
      />
      <DiagramGroup
        x={688}
        y={32}
        width={240}
        height={416}
        label="Uncertainty & Settlement"
        sublabel="PostgreSQL Audit"
      />

      {/* ── Nodes ── */}
      {/* 1. Ingestion */}
      <SystemNode
        x={64}
        y={80}
        width={176}
        height={48}
        title="Ingestion Layer"
        subtitle="FastAPI Async Route"
        stage="observe"
      />

      {/* 2. Redis Cache */}
      <StorageNode
        x={80}
        y={208}
        width={144}
        height={56}
        title="Redis Deduplication"
        subtitle="24h SHA-256 TTL"
      />

      {/* 3. State Engine */}
      <SystemNode
        x={336}
        y={80}
        width={176}
        height={48}
        title="State Machine Engine"
        subtitle="Immutable DAG States"
        stage="engineer"
      />

      {/* 4. Primary LLM */}
      <SystemNode
        x={448}
        y={208}
        width={176}
        height={48}
        title="Primary LLM Stage 1"
        subtitle="OpenAI GPT-4o"
        stage="experiment"
      />

      {/* 5. Uncertainty Router */}
      <DecisionNode
        x={720}
        y={72}
        width={176}
        height={64}
        title="Confidence Router"
        subtitle="Threshold C_f ≥ 0.85"
      />

      {/* 6. Micro Prompt Fallback */}
      <ValidationNode
        x={448}
        y={336}
        width={176}
        height={48}
        title="Stage 2 Micro-Prompt"
        subtitle="Low-Confidence Fields"
        status="flag"
      />

      {/* 7. PostgreSQL Settlement */}
      <StorageNode
        x={736}
        y={328}
        width={144}
        height={56}
        title="PostgreSQL Audit Log"
        subtitle="ACID Settlement"
      />

      {/* ── Connectors ── */}
      {/* Ingestion -> Redis */}
      <DiagramConnector
        from={{ x: 152, y: 128 }}
        to={{ x: 152, y: 208 }}
        variant="straight"
        label="SHA-256 Fingerprint"
        stroke="var(--color-stage-observe)"
        markerEnd="arrow-observe"
      />

      {/* Redis -> Ingestion (Cache Hit) */}
      <DiagramConnector
        from={{ x: 80, y: 236 }}
        to={{ x: 64, y: 104 }}
        variant="orthogonal"
        orientation="vertical-first"
        lineStyle="dashed"
        label="Cache Hit"
        sublabel="(35% cost saved)"
        stroke="var(--color-stage-discover)"
        markerEnd="arrow-discover"
      />

      {/* Redis -> State Machine (Cache Miss) */}
      <DiagramConnector
        from={{ x: 224, y: 236 }}
        to={{ x: 336, y: 104 }}
        variant="orthogonal"
        orientation="horizontal-first"
        label="Cache Miss"
        stroke="var(--color-stage-engineer)"
        markerEnd="arrow-engineer"
      />

      {/* State Machine -> Primary LLM */}
      <DiagramConnector
        from={{ x: 424, y: 128 }}
        to={{ x: 536, y: 208 }}
        variant="orthogonal"
        orientation="vertical-first"
        label="Execute Stage 1"
        stroke="var(--color-stage-experiment)"
        markerEnd="arrow-experiment"
      />

      {/* Primary LLM -> Confidence Router */}
      <DiagramConnector
        from={{ x: 624, y: 232 }}
        to={{ x: 720, y: 104 }}
        variant="orthogonal"
        orientation="horizontal-first"
        label="Logprobs / Output"
        stroke="var(--color-stage-question)"
        markerEnd="arrow-question"
      />

      {/* Confidence Router -> PostgreSQL (Pass >= 0.85) */}
      <DiagramConnector
        from={{ x: 808, y: 136 }}
        to={{ x: 808, y: 328 }}
        variant="straight"
        label="Pass (C_f ≥ 0.85)"
        sublabel="Validated Settlement"
        stroke="var(--color-stage-discover)"
        markerEnd="arrow-discover"
      />

      {/* Confidence Router -> Micro-Prompt (Fail < 0.85) */}
      <DiagramConnector
        from={{ x: 720, y: 104 }}
        to={{ x: 624, y: 360 }}
        variant="orthogonal"
        orientation="vertical-first"
        lineStyle="dashed"
        label="Fail (C_f < 0.85)"
        sublabel="Targeted Sub-Prompt"
        stroke="var(--color-stage-experiment)"
        markerEnd="arrow-experiment"
      />

      {/* Micro-Prompt -> PostgreSQL */}
      <DiagramConnector
        from={{ x: 624, y: 360 }}
        to={{ x: 736, y: 356 }}
        variant="straight"
        label="Settle Flagged"
        stroke="var(--color-stage-engineer)"
        markerEnd="arrow-engineer"
      />
    </DiagramCanvas>
  );
}
