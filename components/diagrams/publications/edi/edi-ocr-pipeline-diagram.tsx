/**
 * components/diagrams/publications/edi/edi-ocr-pipeline-diagram.tsx
 *
 * SL-037 — EDI Publication Diagram
 *
 * OCR Pipeline flowchart in Engineering Drawing Intelligence
 * rendered as a native, responsive SVG diagram snapped to a 16px grid.
 */

import { DiagramCanvas } from "../../core/diagram-canvas";
import { DiagramGroup } from "../../core/diagram-group";
import { DiagramConnector } from "../../core/diagram-connector";
import { ProcessNode } from "../../primitives/process-node";
import { SystemNode } from "../../primitives/system-node";
import { EvidenceNode } from "../../primitives/evidence-node";

export function EdiOcrPipelineDiagram() {
  return (
    <DiagramCanvas
      width={960}
      height={400}
      title="Engineering Drawing Intelligence — OCR Pipeline Architecture"
      description="Multi-engine OCR deskew and region-based extraction pipeline for 12,000px technical blueprints."
    >
      {/* Groups */}
      <DiagramGroup
        x={32}
        y={32}
        width={256}
        height={336}
        label="Raw Input & Deskew"
        sublabel="600 DPI PyMuPDF"
      />
      <DiagramGroup
        x={320}
        y={32}
        width={288}
        height={336}
        label="Spatial Region Cropping"
        sublabel="Contour Isolation"
      />
      <DiagramGroup
        x={640}
        y={32}
        width={288}
        height={336}
        label="Multi-Engine OCR"
        sublabel="Tesseract + Surya"
      />

      {/* Nodes */}
      <EvidenceNode
        x={64}
        y={80}
        width={192}
        height={48}
        title="Raw 12,000px PDF"
        subtitle="Blueprint PDF (24MB)"
        classification="measured"
      />
      <ProcessNode
        x={64}
        y={176}
        width={192}
        height={48}
        title="PyMuPDF Rasterizer"
        subtitle="600 DPI High-Res"
      />
      <ProcessNode
        x={64}
        y={272}
        width={192}
        height={48}
        title="Radon Deskew Engine"
        subtitle="Multi-Angle Rotation"
        badge="-1.4°"
      />

      <ProcessNode
        x={352}
        y={80}
        width={224}
        height={48}
        title="Title Block Cropper"
        subtitle="X: 9200..12000, Y: 6800..8500"
      />
      <ProcessNode
        x={352}
        y={272}
        width={224}
        height={48}
        title="Schematic Drawing Cropper"
        subtitle="Spatial Contour Mask"
      />

      <SystemNode
        x={672}
        y={80}
        width={224}
        height={48}
        title="Tesseract 5 LSTM Engine"
        subtitle="Title Block Metadata"
        stage="engineer"
      />
      <SystemNode
        x={672}
        y={272}
        width={224}
        height={48}
        title="Surya Vision OCR Engine"
        subtitle="Rotated GD&T Symbols"
        stage="discover"
      />

      {/* Connectors */}
      <DiagramConnector
        from={{ x: 160, y: 128 }}
        to={{ x: 160, y: 176 }}
        variant="straight"
        label="Rasterize"
      />
      <DiagramConnector
        from={{ x: 160, y: 224 }}
        to={{ x: 160, y: 272 }}
        variant="straight"
        label="Radon Transform"
      />

      <DiagramConnector
        from={{ x: 256, y: 296 }}
        to={{ x: 352, y: 104 }}
        variant="orthogonal"
        orientation="horizontal-first"
        label="Crop Header"
      />
      <DiagramConnector
        from={{ x: 256, y: 296 }}
        to={{ x: 352, y: 296 }}
        variant="straight"
        label="Crop Drawing"
      />

      <DiagramConnector
        from={{ x: 576, y: 104 }}
        to={{ x: 672, y: 104 }}
        variant="straight"
        label="Fixed Text"
        stroke="var(--color-stage-engineer)"
        markerEnd="arrow-engineer"
      />
      <DiagramConnector
        from={{ x: 576, y: 296 }}
        to={{ x: 672, y: 296 }}
        variant="straight"
        label="Rotated Callouts"
        stroke="var(--color-stage-discover)"
        markerEnd="arrow-discover"
      />
    </DiagramCanvas>
  );
}
