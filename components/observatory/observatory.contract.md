# The Observatory — Component Contract

## Purpose

The **Observatory** (`/observatory`) is the visual brain of Sameer Labs (SL-027). It maps the connected topology between **Systems**, **Research**, **Experiments**, and **Insights**.

---

## Technical Constraints & Design Principles

- **100% Native SVG Architecture:** Zero D3, zero Canvas, zero WebGL, zero third-party graph dependencies.
- **Deterministic Server-Calculated Orbital Layout:** Radial orbit coordinates calculated on the server in a canonical $1200\times 800$ SVG coordinate space. Zero runtime physics or layout shifts.
- **RSC-First Architecture:** Server calculates graph data and pre-renders static structures. Client handles viewport pan/zoom, hover/selection, and keyboard navigation.

---

## Component Tree

```
app/observatory/page.tsx (Async RSC — Route Root)
  └── Section
        └── Container
              ├── ObservatoryHero (RSC — Legend & Metrics)
              └── ObservatoryViewport (Client — Viewport Interaction Shell)
                    ├── SVG Native Canvas (1200×800)
                    │     ├── Pattern & Grid Defs
                    │     ├── Orbital Rings (Pure Decorative SVG)
                    │     ├── Edges Layer (Cubic Bezier <path d="M... Q... T...">)
                    │     └── Nodes Layer (<g tabIndex={0} role="button">)
                    ├── ObservatoryControls (Client — Floating pan/zoom buttons)
                    └── ObservatoryDetailDrawer (Client — Contextual inspector panel)
```

---

## Node Schema (`types/observatory.ts`)

- `type`: `"system" | "research" | "experiment" | "insight"`
- `lifecycleStage`: `"observe" | "question" | "experiment" | "discover" | "engineer" | "evolve"`
- `version`: e.g. `"v1.0.0"`

---

## Accessibility & Keyboard Traversal

- `<svg role="application" aria-label="Interactive Observatory Knowledge Map Viewport">`.
- Nodes render as accessible `<g tabIndex={0} role="button">`.
- Keyboard arrow key navigation traverses graph `adjacencyMap` to focus adjacent connected nodes.
- `Escape` key clears node selection and closes detail inspection drawer.
