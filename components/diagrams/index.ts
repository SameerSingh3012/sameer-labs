/**
 * components/diagrams/index.ts
 *
 * SL-037 — Barrel export for Sameer Labs Diagram System.
 */

// Core
export { DiagramCanvas } from "./core/diagram-canvas";
export type { DiagramCanvasProps } from "./core/diagram-canvas";

export { DiagramConnector } from "./core/diagram-connector";
export type { DiagramConnectorProps, Point } from "./core/diagram-connector";

export { DiagramGroup } from "./core/diagram-group";
export type { DiagramGroupProps } from "./core/diagram-group";

export { DiagramLegend } from "./core/diagram-legend";
export type { DiagramLegendProps, LegendItem } from "./core/diagram-legend";

// Primitives
export { SystemNode } from "./primitives/system-node";
export type { SystemNodeProps } from "./primitives/system-node";

export { ProcessNode } from "./primitives/process-node";
export type { ProcessNodeProps } from "./primitives/process-node";

export { DecisionNode } from "./primitives/decision-node";
export type { DecisionNodeProps } from "./primitives/decision-node";

export { StorageNode } from "./primitives/storage-node";
export type { StorageNodeProps } from "./primitives/storage-node";

export { ValidationNode } from "./primitives/validation-node";
export type { ValidationNodeProps } from "./primitives/validation-node";

export { HumanNode } from "./primitives/human-node";
export type { HumanNodeProps } from "./primitives/human-node";

export { EvidenceNode } from "./primitives/evidence-node";
export type { EvidenceNodeProps } from "./primitives/evidence-node";

// Publication Diagrams
export { AstraSequenceDiagram } from "./publications/astra/astra-sequence-diagram";
export { EdiOcrPipelineDiagram } from "./publications/edi/edi-ocr-pipeline-diagram";
export { EdiSpatialGraphDiagram } from "./publications/edi/edi-spatial-graph-diagram";
export { EdiLeaderRayDiagram } from "./publications/edi/edi-leader-ray-diagram";
export { EdiValidationEngineDiagram } from "./publications/edi/edi-validation-engine-diagram";
