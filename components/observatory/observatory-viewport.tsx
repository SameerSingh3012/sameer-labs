"use client";

/**
 * components/observatory/observatory-viewport.tsx
 *
 * ObservatoryViewport — Interactive SVG Knowledge Map Viewport (SL-041 Evolution).
 *
 * 100% Native SVG rendering — Zero D3, zero Canvas, zero WebGL.
 * Features:
 *   - Deep-link auto-centering on `/observatory?node=[id]`
 *   - Synchronous URL state synchronization via history.replaceState
 *   - Focus Mode with 1-hop and 2-hop relationship hierarchy
 *   - Semantic edge relationship-type visualization (solid, dashed, dotted, dash-dot)
 *   - Spatial vector-based keyboard traversal (Arrow keys, Enter, Escape, +, -, 0)
 *   - Multi-touch pinch-to-zoom and single-finger pan gestures
 *   - WCAG 2.1 AA accessible focus rings and aria-live announcements
 *   - Reduced-motion compliance
 */

import * as React from "react";
import type {
  ObservatoryGraphData,
  ObservatoryNodeType,
  ObservatoryEdge,
} from "@/types/observatory";
import { ObservatoryControls } from "./observatory-controls";
import {
  ObservatoryDetailDrawer,
  type ConnectedNeighborItem,
} from "./observatory-detail-drawer";
import { cn } from "@/lib/utils";

// ─── SVG Canvas Specs ─────────────────────────────────────────────────────────

const CANVAS_W = 1200;
const CANVAS_H = 800;

// Node color styling using CSS custom properties
const NODE_STYLE_VARIANTS: Record<
  ObservatoryNodeType,
  { fill: string; stroke: string }
> = {
  system: {
    fill: "var(--color-primary)",
    stroke: "var(--color-foreground)",
  },
  research: {
    fill: "var(--color-secondary)",
    stroke: "var(--color-foreground)",
  },
  experiment: {
    fill: "var(--color-muted)",
    stroke: "var(--color-border)",
  },
  insight: {
    fill: "var(--color-card)",
    stroke: "var(--color-foreground)",
  },
};

// Edge style mapping per semantic relationship type
const EDGE_STYLE_MAP: Record<
  ObservatoryEdge["type"],
  { strokeDasharray?: string; stroke: string; label: string }
> = {
  "depends-on": {
    stroke: "var(--color-border)",
    strokeDasharray: undefined, // solid
    label: "depends on",
  },
  validates: {
    stroke: "var(--color-primary)",
    strokeDasharray: "4 4", // dashed
    label: "validates",
  },
  "originates-from": {
    stroke: "var(--color-secondary)",
    strokeDasharray: "2 2", // dotted
    label: "originates from",
  },
  "evolves-to": {
    stroke: "var(--color-foreground)",
    strokeDasharray: "6 2 2 2", // dash-dot
    label: "evolves to",
  },
};

// ─── Types ────────────────────────────────────────────────────────────────────

interface ObservatoryViewportProps {
  graphData: ObservatoryGraphData;
  initialSelectedNodeId?: string;
}

// ─── Component ────────────────────────────────────────────────────────────────

export function ObservatoryViewport({
  graphData,
  initialSelectedNodeId,
}: ObservatoryViewportProps) {
  const { nodes, edges, adjacencyMap } = graphData;

  // ViewBox State (x, y, width, height)
  const [viewBox, setViewBox] = React.useState({
    x: 0,
    y: 0,
    w: CANVAS_W,
    h: CANVAS_H,
  });

  // Pan / Touch interaction state
  const [isPanning, setIsPanning] = React.useState(false);
  const [dragStart, setDragStart] = React.useState({ x: 0, y: 0 });
  const [touchDistance, setTouchDistance] = React.useState<number | null>(null);

  // Selection & Hover State
  const [hoveredNodeId, setHoveredNodeId] = React.useState<string | null>(null);
  const [hoveredEdgeId, setHoveredEdgeId] = React.useState<string | null>(null);
  const [selectedNodeId, setSelectedNodeId] = React.useState<string | null>(
    initialSelectedNodeId ?? null,
  );

  // Accessibility Announcement State
  const [announcement, setAnnouncement] = React.useState("");

  const containerRef = React.useRef<HTMLDivElement>(null);

  // Check prefers-reduced-motion
  const prefersReducedMotion = React.useSyncExternalStore(
    (callback) => {
      const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
      mediaQuery.addEventListener("change", callback);
      return () => mediaQuery.removeEventListener("change", callback);
    },
    () =>
      typeof window !== "undefined"
        ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
        : false,
    () => false,
  );

  // ── Multi-Hop Graph Calculations ─────────────────────────────────────────────

  const focusId = hoveredNodeId ?? selectedNodeId;
  const activeNode = nodes.find((n) => n.id === selectedNodeId) ?? null;

  // 1-Hop Direct Neighbors
  const oneHopNeighborIds = React.useMemo(() => {
    if (!focusId) return new Set<string>();
    return new Set(adjacencyMap[focusId] ?? []);
  }, [focusId, adjacencyMap]);

  // 2-Hop Reachable Neighbors
  const twoHopNeighborIds = React.useMemo(() => {
    if (!focusId) return new Set<string>();
    const twoHop = new Set<string>();
    for (const directId of oneHopNeighborIds) {
      const secondHopList = adjacencyMap[directId] ?? [];
      for (const secondHopId of secondHopList) {
        if (secondHopId !== focusId && !oneHopNeighborIds.has(secondHopId)) {
          twoHop.add(secondHopId);
        }
      }
    }
    return twoHop;
  }, [focusId, oneHopNeighborIds, adjacencyMap]);

  // Connected Neighbor Items with Edge Semantics for the Detail Drawer
  const connectedNeighbors: ConnectedNeighborItem[] = React.useMemo(() => {
    if (!activeNode) return [];
    const directIds = adjacencyMap[activeNode.id] ?? [];
    const items: ConnectedNeighborItem[] = [];

    for (const neighborId of directIds) {
      const neighborNode = nodes.find((n) => n.id === neighborId);
      if (!neighborNode) continue;

      // Find matching edge
      const edge = edges.find(
        (e) =>
          (e.source === activeNode.id && e.target === neighborId) ||
          (e.target === activeNode.id && e.source === neighborId),
      );

      items.push({
        node: neighborNode,
        relationshipType: edge?.type ?? "depends-on",
        isOutgoing: edge?.source === activeNode.id,
      });
    }

    return items;
  }, [activeNode, adjacencyMap, nodes, edges]);

  // ── Deep-Link Viewport Auto-Centering ─────────────────────────────────────────

  const centerOnNode = React.useCallback(
    (nodeId: string) => {
      const targetNode = nodes.find((n) => n.id === nodeId);
      if (!targetNode) return;

      const targetW = 700;
      const targetH = 466;
      const targetX = targetNode.x - targetW / 2;
      const targetY = targetNode.y - targetH / 2;

      setViewBox({
        x: targetX,
        y: targetY,
        w: targetW,
        h: targetH,
      });
    },
    [nodes],
  );

  // Sync with initial URL parameter on mount
  React.useEffect(() => {
    if (initialSelectedNodeId) {
      const node = nodes.find((n) => n.id === initialSelectedNodeId);
      if (node) {
        setSelectedNodeId(node.id);
        centerOnNode(node.id);
      }
    }
  }, [initialSelectedNodeId, nodes, centerOnNode]);

  // Sync URL query params with current selected node
  const handleSelectNode = React.useCallback(
    (nodeId: string | null) => {
      setSelectedNodeId(nodeId);

      if (typeof window !== "undefined") {
        const url = new URL(window.location.href);
        if (nodeId) {
          url.searchParams.set("node", nodeId);
          window.history.replaceState({}, "", url.toString());

          const targetNode = nodes.find((n) => n.id === nodeId);
          if (targetNode) {
            const oneHop = adjacencyMap[nodeId]?.length ?? 0;
            setAnnouncement(
              `Focused on ${targetNode.label}, ${targetNode.type}. ${oneHop} direct connections.`,
            );
          }
        } else {
          url.searchParams.delete("node");
          window.history.replaceState({}, "", url.toString());
          setAnnouncement("Observatory focus reset to full graph.");
        }
      }
    },
    [nodes, adjacencyMap],
  );

  // ── Zoom Handlers ────────────────────────────────────────────────────────────

  const handleZoom = React.useCallback((factor: number) => {
    setViewBox((prev) => {
      const newW = Math.max(400, Math.min(2000, prev.w * factor));
      const newH = Math.max(266, Math.min(1333, prev.h * factor));
      const deltaX = (prev.w - newW) / 2;
      const deltaY = (prev.h - newH) / 2;

      return {
        x: prev.x + deltaX,
        y: prev.y + deltaY,
        w: newW,
        h: newH,
      };
    });
  }, []);

  const handleReset = React.useCallback(() => {
    setViewBox({ x: 0, y: 0, w: CANVAS_W, h: CANVAS_H });
    handleSelectNode(null);
    setHoveredNodeId(null);
  }, [handleSelectNode]);

  // ── Pan Handlers (Mouse) ─────────────────────────────────────────────────────

  const handleMouseDown = (e: React.MouseEvent) => {
    if (e.button !== 0) return;
    setIsPanning(true);
    setDragStart({ x: e.clientX, y: e.clientY });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isPanning) return;
    const dx = e.clientX - dragStart.x;
    const dy = e.clientY - dragStart.y;

    const scaleX = viewBox.w / (containerRef.current?.clientWidth ?? CANVAS_W);
    const scaleY = viewBox.h / (containerRef.current?.clientHeight ?? CANVAS_H);

    setViewBox((prev) => ({
      ...prev,
      x: prev.x - dx * scaleX,
      y: prev.y - dy * scaleY,
    }));

    setDragStart({ x: e.clientX, y: e.clientY });
  };

  const handleMouseUp = () => {
    setIsPanning(false);
  };

  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault();
    const factor = e.deltaY > 0 ? 1.08 : 0.92;
    handleZoom(factor);
  };

  // ── Touch Gestures (Mobile/Tablet Pinch-to-Zoom & Pan) ────────────────────────

  const handleTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length === 1) {
      const touch = e.touches[0];
      setIsPanning(true);
      setDragStart({ x: touch.clientX, y: touch.clientY });
      setTouchDistance(null);
    } else if (e.touches.length === 2) {
      setIsPanning(false);
      const t1 = e.touches[0];
      const t2 = e.touches[1];
      const dist = Math.hypot(t2.clientX - t1.clientX, t2.clientY - t1.clientY);
      setTouchDistance(dist);
    }
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (e.touches.length === 1 && isPanning) {
      const touch = e.touches[0];
      const dx = touch.clientX - dragStart.x;
      const dy = touch.clientY - dragStart.y;

      const scaleX =
        viewBox.w / (containerRef.current?.clientWidth ?? CANVAS_W);
      const scaleY =
        viewBox.h / (containerRef.current?.clientHeight ?? CANVAS_H);

      setViewBox((prev) => ({
        ...prev,
        x: prev.x - dx * scaleX,
        y: prev.y - dy * scaleY,
      }));

      setDragStart({ x: touch.clientX, y: touch.clientY });
    } else if (e.touches.length === 2 && touchDistance !== null) {
      const t1 = e.touches[0];
      const t2 = e.touches[1];
      const dist = Math.hypot(t2.clientX - t1.clientX, t2.clientY - t1.clientY);
      const factor = touchDistance / dist;
      handleZoom(factor);
      setTouchDistance(dist);
    }
  };

  const handleTouchEnd = () => {
    setIsPanning(false);
    setTouchDistance(null);
  };

  // ── Spatial Vector Keyboard Traversal ─────────────────────────────────────────

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      handleSelectNode(null);
      setHoveredNodeId(null);
      return;
    }

    if (e.key === "+" || e.key === "=") {
      e.preventDefault();
      handleZoom(0.85);
      return;
    }

    if (e.key === "-" || e.key === "_") {
      e.preventDefault();
      handleZoom(1.15);
      return;
    }

    if (e.key === "0" || e.key === "r" || e.key === "R") {
      e.preventDefault();
      handleReset();
      return;
    }

    // Node-to-node directional arrow navigation
    if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(e.key)) {
      e.preventDefault();

      if (!selectedNodeId) {
        // If no node selected, select first system node
        const firstNode = nodes[0];
        if (firstNode) {
          handleSelectNode(firstNode.id);
          centerOnNode(firstNode.id);
        }
        return;
      }

      const currentNode = nodes.find((n) => n.id === selectedNodeId);
      const neighbors = (adjacencyMap[selectedNodeId] ?? [])
        .map((id) => nodes.find((n) => n.id === id))
        .filter((n): n is (typeof nodes)[0] => n !== undefined);

      if (!currentNode || neighbors.length === 0) return;

      // Desired angle in radians for each arrow key
      const targetAngle =
        e.key === "ArrowRight"
          ? 0
          : e.key === "ArrowDown"
            ? Math.PI / 2
            : e.key === "ArrowLeft"
              ? Math.PI
              : -Math.PI / 2;

      // Find neighbor whose directional vector is closest to target angle
      let bestNeighbor = neighbors[0];
      let smallestAngleDiff = Infinity;

      for (const neighbor of neighbors) {
        const dx = neighbor.x - currentNode.x;
        const dy = neighbor.y - currentNode.y;
        const angle = Math.atan2(dy, dx);

        let diff = Math.abs(angle - targetAngle);
        if (diff > Math.PI) diff = 2 * Math.PI - diff;

        if (diff < smallestAngleDiff) {
          smallestAngleDiff = diff;
          bestNeighbor = neighbor;
        }
      }

      if (bestNeighbor) {
        handleSelectNode(bestNeighbor.id);
        centerOnNode(bestNeighbor.id);
        const el = document.getElementById(`obs-node-${bestNeighbor.id}`);
        el?.focus();
      }
    }
  };

  return (
    <div
      ref={containerRef}
      className="relative h-[480px] sm:h-[650px] w-full overflow-hidden rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-background)] select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      onWheel={handleWheel}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      role="application"
      aria-label="Interactive Observatory Knowledge Map Viewport"
    >
      {/* Screen Reader Live Region */}
      <div className="sr-only" aria-live="polite" aria-atomic="true">
        {announcement}
      </div>

      {/* SVG Viewport */}
      <svg
        viewBox={`${viewBox.x} ${viewBox.y} ${viewBox.w} ${viewBox.h}`}
        className="h-full w-full cursor-grab active:cursor-grabbing"
      >
        <title>Sameer Labs Observatory Knowledge Graph</title>
        <desc>
          An interactive map visualizing connections between Systems, Research,
          Experiments, and Insights.
        </desc>

        <defs>
          {/* Subtle Grid Background Pattern */}
          <pattern
            id="obs-grid"
            width="40"
            height="40"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 40 0 L 0 0 0 40"
              fill="none"
              stroke="var(--color-border)"
              strokeWidth="0.5"
              strokeOpacity="0.4"
            />
          </pattern>
        </defs>

        {/* Background Grid Layer */}
        <rect
          x="-2000"
          y="-2000"
          width="5000"
          height="5000"
          fill="url(#obs-grid)"
          aria-hidden="true"
        />

        {/* Concentric Orbital Rings */}
        <g aria-hidden="true" className="opacity-30">
          <circle
            cx={CANVAS_W / 2}
            cy={CANVAS_H / 2}
            r={170}
            fill="none"
            stroke="var(--color-border)"
            strokeDasharray="4 4"
          />
          <circle
            cx={CANVAS_W / 2}
            cy={CANVAS_H / 2}
            r={320}
            fill="none"
            stroke="var(--color-border)"
            strokeDasharray="4 4"
          />
          <circle
            cx={CANVAS_W / 2}
            cy={CANVAS_H / 2}
            r={475}
            fill="none"
            stroke="var(--color-border)"
            strokeDasharray="4 4"
          />
        </g>

        {/* ── Edges Layer (Cubic Bezier Curves with Semantic Styling) ─── */}
        <g className="edges-layer">
          {edges.map((edge) => {
            const src = nodes.find((n) => n.id === edge.source);
            const tgt = nodes.find((n) => n.id === edge.target);
            if (!src || !tgt) return null;

            const isOneHopEdge =
              focusId !== null &&
              (edge.source === focusId || edge.target === focusId);

            const isTwoHopEdge =
              focusId !== null &&
              !isOneHopEdge &&
              ((oneHopNeighborIds.has(edge.source) &&
                twoHopNeighborIds.has(edge.target)) ||
                (oneHopNeighborIds.has(edge.target) &&
                  twoHopNeighborIds.has(edge.source)));

            const isHoveredEdge = edge.id === hoveredEdgeId;
            const isDimmed = focusId !== null && !isOneHopEdge && !isTwoHopEdge;

            const styleConfig = EDGE_STYLE_MAP[edge.type] ?? {
              stroke: "var(--color-border)",
              strokeDasharray: undefined,
              label: edge.type,
            };

            const midX = (src.x + tgt.x) / 2;
            const midY = (src.y + tgt.y) / 2;
            const pathD = `M ${src.x} ${src.y} Q ${midX + 20} ${midY - 20}, ${tgt.x} ${tgt.y}`;

            return (
              <g
                key={edge.id}
                onMouseEnter={() => setHoveredEdgeId(edge.id)}
                onMouseLeave={() => setHoveredEdgeId(null)}
                className="cursor-pointer"
              >
                <path
                  d={pathD}
                  fill="none"
                  stroke={
                    isOneHopEdge || isHoveredEdge
                      ? styleConfig.stroke
                      : isTwoHopEdge
                        ? "var(--color-muted-foreground)"
                        : "var(--color-border)"
                  }
                  strokeWidth={
                    isOneHopEdge || isHoveredEdge ? 2.5 : isTwoHopEdge ? 1.5 : 1
                  }
                  strokeDasharray={styleConfig.strokeDasharray}
                  className={cn(
                    "transition-all duration-300",
                    isDimmed && "opacity-15",
                    isTwoHopEdge && "opacity-60",
                    isOneHopEdge && "opacity-100",
                  )}
                />

                {/* Relationship Type Midpoint Pill on Highlight */}
                {(isOneHopEdge || isHoveredEdge) && (
                  <g
                    transform={`translate(${midX + 10}, ${midY - 10})`}
                    className={cn(!prefersReducedMotion && "animate-fadeIn")}
                  >
                    <rect
                      x="-35"
                      y="-9"
                      width="70"
                      height="18"
                      rx="9"
                      fill="var(--color-card)"
                      stroke={styleConfig.stroke}
                      strokeWidth="1"
                      className="shadow-sm"
                    />
                    <text
                      x="0"
                      y="3.5"
                      textAnchor="middle"
                      className="font-mono text-[8px] font-semibold uppercase tracking-wider fill-[var(--color-foreground)] select-none"
                    >
                      {styleConfig.label}
                    </text>
                  </g>
                )}
              </g>
            );
          })}
        </g>

        {/* ── Nodes Layer (Multi-Hop Visual Tiers) ──────────────────────── */}
        <g className="nodes-layer">
          {nodes.map((node) => {
            const isSelected = node.id === selectedNodeId;
            const isHovered = node.id === hoveredNodeId;
            const isFocused = node.id === focusId;
            const isOneHop = oneHopNeighborIds.has(node.id);
            const isTwoHop = twoHopNeighborIds.has(node.id);
            const isDimmed =
              focusId !== null && !isFocused && !isOneHop && !isTwoHop;

            const style = NODE_STYLE_VARIANTS[node.type];

            return (
              <g
                key={node.id}
                id={`obs-node-${node.id}`}
                tabIndex={0}
                role="button"
                aria-label={`Node: ${node.label}, Type: ${node.type}, Lifecycle: ${node.lifecycleStage}. ${
                  isFocused
                    ? "Currently focused."
                    : isOneHop
                      ? "1-hop direct connection."
                      : isTwoHop
                        ? "2-hop connection."
                        : ""
                }`}
                className={cn(
                  "cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] transition-all duration-300",
                  isDimmed && "opacity-15",
                  isTwoHop && "opacity-65",
                  (isFocused || isOneHop) && "opacity-100",
                )}
                onMouseEnter={() => setHoveredNodeId(node.id)}
                onMouseLeave={() => setHoveredNodeId(null)}
                onClick={(e) => {
                  e.stopPropagation();
                  handleSelectNode(node.id);
                  centerOnNode(node.id);
                }}
              >
                {/* Selection / Hover Structural Ring
                 *  Communicates state (selected/hovered) via a crisp border ring.
                 *  Uses CSS transition-opacity — no continuous animation loop.
                 *  SL-046: animate-pulse is a continuous JS animation; removed in favour
                 *  of a static structural stroke that appears/disappears on state change.
                 */}
                {(isSelected || isHovered) && (
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r={node.radius + 8}
                    fill="none"
                    stroke="var(--color-foreground)"
                    strokeWidth="1.5"
                    style={{
                      transition: "opacity 150ms cubic-bezier(0, 0, 0.2, 1)",
                    }}
                  />
                )}

                {/* 1-Hop Neighbor Accent Ring */}
                {isOneHop && !isFocused && (
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r={node.radius + 4}
                    fill="none"
                    stroke="var(--color-primary)"
                    strokeWidth="1"
                    strokeDasharray="2 2"
                  />
                )}

                {/* Main Node Circle */}
                <circle
                  cx={node.x}
                  cy={node.y}
                  r={node.radius}
                  fill={style.fill}
                  stroke={isFocused ? "var(--color-foreground)" : style.stroke}
                  strokeWidth={isFocused ? 3 : 2}
                />

                {/* Node Label Text */}
                <text
                  x={node.x}
                  y={node.y + node.radius + 16}
                  textAnchor="middle"
                  className={cn(
                    "font-mono text-[11px] font-semibold select-none",
                    isFocused
                      ? "fill-[var(--color-foreground)] font-bold text-[12px]"
                      : isDimmed
                        ? "fill-[var(--color-muted-foreground)]"
                        : "fill-[var(--color-foreground)]",
                  )}
                >
                  {node.label}
                </text>

                {/* Lifecycle / Hop indicator Tag */}
                <text
                  x={node.x}
                  y={node.y + node.radius + 28}
                  textAnchor="middle"
                  className="font-mono text-[9px] fill-[var(--color-muted-foreground)] select-none uppercase tracking-wider"
                >
                  {isOneHop
                    ? "1-hop direct"
                    : isTwoHop
                      ? "2-hop horizon"
                      : `${node.lifecycleStage} · ${node.version}`}
                </text>
              </g>
            );
          })}
        </g>
      </svg>

      {/* Floating Pan/Zoom & Focus Controls */}
      <ObservatoryControls
        isFocusMode={selectedNodeId !== null}
        onZoomIn={() => handleZoom(0.85)}
        onZoomOut={() => handleZoom(1.15)}
        onReset={handleReset}
        onClearFocus={() => handleSelectNode(null)}
      />

      {/* Slide-Over Inspection Drawer */}
      <ObservatoryDetailDrawer
        node={activeNode}
        oneHopCount={oneHopNeighborIds.size}
        twoHopCount={twoHopNeighborIds.size}
        connectedNeighbors={connectedNeighbors}
        onSelectNode={(id) => {
          handleSelectNode(id);
          centerOnNode(id);
        }}
        onClose={() => handleSelectNode(null)}
      />
    </div>
  );
}
