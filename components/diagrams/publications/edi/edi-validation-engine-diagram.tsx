/**
 * components/diagrams/publications/edi/edi-validation-engine-diagram.tsx
 *
 * SL-037 — EDI Publication Diagram
 *
 * Validation Engine flowchart in Engineering Drawing Intelligence
 * rendered as a native, responsive SVG diagram snapped to a 16px grid.
 */

import { DiagramCanvas } from "../../core/diagram-canvas";
import { DiagramGroup } from "../../core/diagram-group";
import { DiagramConnector } from "../../core/diagram-connector";
import { DecisionNode } from "../../primitives/decision-node";
import { ValidationNode } from "../../primitives/validation-node";
import { ProcessNode } from "../../primitives/process-node";
import { HumanNode } from "../../primitives/human-node";

export function EdiValidationEngineDiagram() {
  return (
    <DiagramCanvas
      width={960}
      height={400}
      title="Engineering Drawing Intelligence — Mathematical Validation Engine"
      description="Mathematical consistency verification pipeline enforcing dimension summation and tolerance specifications."
    >
      {/* Subsystem Groups */}
      <DiagramGroup
        x={32}
        y={32}
        width={224}
        height={336}
        label="Raw Input"
        sublabel="Extracted Callouts"
      />
      <DiagramGroup
        x={288}
        y={32}
        width={384}
        height={336}
        label="Consistency Validation Rules"
        sublabel="Geometric Checks"
      />
      <DiagramGroup
        x={704}
        y={32}
        width={224}
        height={336}
        label="Settlement & Audit Queue"
        sublabel="Openpyxl Exporter"
      />

      {/* Nodes */}
      <ProcessNode
        x={64}
        y={160}
        width={160}
        height={48}
        title="Extracted Dimensions"
        subtitle="Callouts & Tolerances"
      />

      <DecisionNode
        x={320}
        y={152}
        width={144}
        height={64}
        title="Sum Check"
        subtitle="Σ Dim == Length?"
      />

      <DecisionNode
        x={512}
        y={152}
        width={144}
        height={64}
        title="Tolerance Check"
        subtitle="Within Material Spec?"
      />

      <ValidationNode
        x={736}
        y={80}
        width={160}
        height={48}
        title="Status: Validated"
        subtitle="BOM Certified"
        status="valid"
      />

      <HumanNode
        x={736}
        y={272}
        width={160}
        height={48}
        title="Audit Sheet Queue"
        subtitle="Highlighted Openpyxl"
      />

      <ProcessNode
        x={416}
        y={272}
        width={160}
        height={48}
        title="Flag Discrepancy"
        subtitle="Discrepancy > 0.05mm"
      />

      {/* Connectors */}
      {/* Input -> Sum Check */}
      <DiagramConnector
        from={{ x: 224, y: 184 }}
        to={{ x: 320, y: 184 }}
        variant="straight"
        label="Evaluate"
      />

      {/* Sum Check -> Tolerance Check (Yes) */}
      <DiagramConnector
        from={{ x: 464, y: 184 }}
        to={{ x: 512, y: 184 }}
        variant="straight"
        label="Yes"
        stroke="var(--color-stage-discover)"
        markerEnd="arrow-discover"
      />

      {/* Sum Check -> Flag Discrepancy (No) */}
      <DiagramConnector
        from={{ x: 392, y: 216 }}
        to={{ x: 416, y: 296 }}
        variant="orthogonal"
        orientation="vertical-first"
        lineStyle="dashed"
        label="No (> 0.05mm)"
        stroke="var(--color-stage-experiment)"
        markerEnd="arrow-experiment"
      />

      {/* Tolerance Check -> Validated (Yes) */}
      <DiagramConnector
        from={{ x: 656, y: 184 }}
        to={{ x: 736, y: 104 }}
        variant="orthogonal"
        orientation="horizontal-first"
        label="Yes"
        stroke="var(--color-stage-discover)"
        markerEnd="arrow-discover"
      />

      {/* Tolerance Check -> Flag Discrepancy (No) */}
      <DiagramConnector
        from={{ x: 584, y: 216 }}
        to={{ x: 576, y: 296 }}
        variant="straight"
        lineStyle="dashed"
        label="No"
        stroke="var(--color-stage-experiment)"
        markerEnd="arrow-experiment"
      />

      {/* Flag Discrepancy -> Audit Sheet Queue */}
      <DiagramConnector
        from={{ x: 576, y: 296 }}
        to={{ x: 736, y: 296 }}
        variant="straight"
        label="Route to Audit"
        stroke="var(--color-stage-engineer)"
        markerEnd="arrow-engineer"
      />
    </DiagramCanvas>
  );
}
