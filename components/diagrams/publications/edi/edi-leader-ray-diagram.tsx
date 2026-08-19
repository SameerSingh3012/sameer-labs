/**
 * components/diagrams/publications/edi/edi-leader-ray-diagram.tsx
 *
 * SL-037 — EDI Publication Diagram
 *
 * Leader-Ray Pairing sequence diagram in Engineering Drawing Intelligence
 * rendered as a native, responsive SVG diagram snapped to a 16px grid.
 */

import { DiagramCanvas } from "../../core/diagram-canvas";
import { DiagramGroup } from "../../core/diagram-group";
import { DiagramConnector } from "../../core/diagram-connector";
import { SystemNode } from "../../primitives/system-node";

export function EdiLeaderRayDiagram() {
  return (
    <DiagramCanvas
      width={880}
      height={360}
      title="Engineering Drawing Intelligence — Leader-Ray Pairing Topology"
      description="Vector raycasting sequence mapping dimension text bounding boxes to geometric contour surface lines."
    >
      {/* Subsystem Group */}
      <DiagramGroup
        x={32}
        y={32}
        width={816}
        height={300}
        label="Vector Raycasting Sequence"
        sublabel="Sub-Pixel Gradient Raycasting"
      />

      {/* Lifeline Header Nodes */}
      <SystemNode
        x={64}
        y={64}
        width={160}
        height={44}
        title="Dimension Text"
        subtitle="e.g. 120.5mm"
        stage="observe"
      />
      <SystemNode
        x={288}
        y={64}
        width={160}
        height={44}
        title="Vector Raycaster"
        subtitle="Normal Vector N(x,y)"
        stage="experiment"
      />
      <SystemNode
        x={512}
        y={64}
        width={160}
        height={44}
        title="Contour Surface Line"
        subtitle="Intersection Detector"
        stage="engineer"
      />
      <SystemNode
        x={712}
        y={64}
        width={112}
        height={44}
        title="Spatial Graph"
        subtitle="Edge Builder"
        stage="discover"
      />

      {/* Vertical Lifelines */}
      <line
        x1={144}
        y1={108}
        x2={144}
        y2={304}
        stroke="var(--color-border)"
        strokeWidth={1}
        strokeDasharray="4 4"
      />
      <line
        x1={368}
        y1={108}
        x2={368}
        y2={304}
        stroke="var(--color-border)"
        strokeWidth={1}
        strokeDasharray="4 4"
      />
      <line
        x1={592}
        y1={108}
        x2={592}
        y2={304}
        stroke="var(--color-border)"
        strokeWidth={1}
        strokeDasharray="4 4"
      />
      <line
        x1={768}
        y1={108}
        x2={768}
        y2={304}
        stroke="var(--color-border)"
        strokeWidth={1}
        strokeDasharray="4 4"
      />

      {/* Sequence Arrows */}
      {/* 1. Dimension Text -> Vector Raycaster */}
      <DiagramConnector
        from={{ x: 144, y: 144 }}
        to={{ x: 368, y: 144 }}
        variant="straight"
        label="1. Compute Normal N(x,y)"
        stroke="var(--color-stage-observe)"
        markerEnd="arrow-observe"
      />

      {/* 2. Vector Raycaster -> Contour Surface Line */}
      <DiagramConnector
        from={{ x: 368, y: 192 }}
        to={{ x: 592, y: 192 }}
        variant="straight"
        label="2. Cast Ray (Radius 50px)"
        stroke="var(--color-stage-experiment)"
        markerEnd="arrow-experiment"
      />

      {/* 3. Contour Surface Line -> Vector Raycaster (Return Intersection) */}
      <DiagramConnector
        from={{ x: 592, y: 240 }}
        to={{ x: 368, y: 240 }}
        variant="straight"
        lineStyle="dashed"
        label="3. Intersection Point (x_i, y_i)"
        stroke="var(--color-stage-discover)"
        markerEnd="arrow-discover"
      />

      {/* 4. Vector Raycaster -> Spatial Graph Engine */}
      <DiagramConnector
        from={{ x: 368, y: 288 }}
        to={{ x: 768, y: 288 }}
        variant="straight"
        label="4. Create Directed Edge (Callout -> Surface)"
        stroke="var(--color-stage-engineer)"
        markerEnd="arrow-engineer"
      />
    </DiagramCanvas>
  );
}
