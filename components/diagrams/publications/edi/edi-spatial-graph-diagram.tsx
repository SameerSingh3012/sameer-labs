/**
 * components/diagrams/publications/edi/edi-spatial-graph-diagram.tsx
 *
 * SL-037 — EDI Publication Diagram
 *
 * Spatial Graph Topology diagram in Engineering Drawing Intelligence
 * rendered as a native, responsive SVG diagram snapped to a 16px grid.
 */

import { DiagramCanvas } from "../../core/diagram-canvas";
import { DiagramGroup } from "../../core/diagram-group";
import { DiagramConnector } from "../../core/diagram-connector";
import { SystemNode } from "../../primitives/system-node";
import { ProcessNode } from "../../primitives/process-node";
import { ValidationNode } from "../../primitives/validation-node";
import { DiagramLegend } from "../../core/diagram-legend";

export function EdiSpatialGraphDiagram() {
  return (
    <DiagramCanvas
      width={960}
      height={380}
      title="Engineering Drawing Intelligence — Spatial Graph Topology Map"
      description="Hierarchical graph topology mapping title block metadata, part assemblies, sub-assemblies, and GD&T dimension callouts."
    >
      {/* Subsystem Groups */}
      <DiagramGroup
        x={32}
        y={32}
        width={200}
        height={316}
        label="Root Meta"
        sublabel="Drafting Specs"
      />
      <DiagramGroup
        x={264}
        y={32}
        width={432}
        height={316}
        label="Part & Sub-Assembly Hierarchy"
        sublabel="Spatial Topology"
      />
      <DiagramGroup
        x={728}
        y={32}
        width={200}
        height={316}
        label="Callouts & Tolerances"
        sublabel="Extracted Values"
      />

      {/* Nodes */}
      <SystemNode
        x={48}
        y={160}
        width={168}
        height={48}
        title="Title Block Node"
        subtitle="Part #EDI-8842-A"
        stage="engineer"
      />

      <SystemNode
        x={280}
        y={160}
        width={168}
        height={48}
        title="Main Assembly"
        subtitle="Turbine Housing"
        stage="engineer"
      />

      <ProcessNode
        x={496}
        y={80}
        width={168}
        height={48}
        title="Sub-Assembly A"
        subtitle="Flange Component"
      />
      <ProcessNode
        x={496}
        y={240}
        width={168}
        height={48}
        title="Sub-Assembly B"
        subtitle="Rotor Chamber"
      />

      <ValidationNode
        x={744}
        y={64}
        width={168}
        height={44}
        title="Dim: Ø 45.0 ± 0.05"
        subtitle="Diameter Tolerance"
        status="valid"
      />
      <ValidationNode
        x={744}
        y={144}
        width={168}
        height={44}
        title="Dim: 120.5 mm"
        subtitle="Overall Length"
        status="valid"
      />
      <ValidationNode
        x={744}
        y={256}
        width={168}
        height={44}
        title="Dim: R 12.0"
        subtitle="Corner Radius"
        status="valid"
      />

      {/* Connectors */}
      <DiagramConnector
        from={{ x: 216, y: 184 }}
        to={{ x: 280, y: 184 }}
        variant="straight"
        label="Root"
        stroke="var(--color-stage-engineer)"
        markerEnd="arrow-engineer"
      />

      <DiagramConnector
        from={{ x: 448, y: 184 }}
        to={{ x: 496, y: 104 }}
        variant="orthogonal"
        orientation="horizontal-first"
        label="Contains"
      />
      <DiagramConnector
        from={{ x: 448, y: 184 }}
        to={{ x: 496, y: 264 }}
        variant="orthogonal"
        orientation="horizontal-first"
        label="Contains"
      />

      <DiagramConnector
        from={{ x: 664, y: 104 }}
        to={{ x: 744, y: 86 }}
        variant="straight"
        label="Pairs"
        stroke="var(--color-stage-discover)"
        markerEnd="arrow-discover"
      />
      <DiagramConnector
        from={{ x: 664, y: 104 }}
        to={{ x: 744, y: 166 }}
        variant="orthogonal"
        orientation="horizontal-first"
        label="Pairs"
        stroke="var(--color-stage-discover)"
        markerEnd="arrow-discover"
      />

      <DiagramConnector
        from={{ x: 664, y: 264 }}
        to={{ x: 744, y: 278 }}
        variant="straight"
        label="Pairs"
        stroke="var(--color-stage-discover)"
        markerEnd="arrow-discover"
      />

      {/* Legend */}
      <DiagramLegend
        x={744}
        y={300}
        items={[
          { color: "var(--color-stage-engineer)", label: "System Root" },
          {
            color: "var(--color-stage-discover)",
            label: "Validated Dimension",
          },
        ]}
      />
    </DiagramCanvas>
  );
}
