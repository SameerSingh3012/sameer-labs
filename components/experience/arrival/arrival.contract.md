# Arrival Experience — Component Contract

## Purpose

A one-time introductory animation displayed on first visit to the homepage.
Communicates the brand's visual language: observation, interconnected knowledge,
engineering precision. Never replays within the same browser session.

---

## Components

| File                     | Role                                                     |
| ------------------------ | -------------------------------------------------------- |
| `arrival-screen.tsx`     | Root orchestrator — mounts overlay, drives phase state   |
| `arrival-network.tsx`    | Constellation of nodes and edge connections (SVG)        |
| `arrival-logo.tsx`       | "SL" monogram that draws itself via pathLength animation |
| `arrival-transition.tsx` | "Observe. Understand. Engineer." staggered tagline       |

---

## Experience Sequence

| Phase | Start | What happens                                     |
| ----- | ----- | ------------------------------------------------ |
| 1     | 0.0s  | Background fades in, particle field appears      |
| 2     | 0.5s  | 7 nodes appear (staggered), 9 edges grow         |
| 3     | 1.0s  | "SL" monogram draws itself via stroke pathLength |
| 4     | 1.9s  | Tagline words fade in one by one                 |
| 5     | 2.6s  | Everything dissolves; Hero was always beneath    |

Total duration: ~3.4 seconds. Within the 2.5–3.5s requirement.

---

## Phase State Machine

```
hidden → visible → dissolved → (unmounted)
```

State is driven by `useArrival()` → `ArrivalScreen` → all sub-components
via the `phase` prop.

---

## Props

### ArrivalScreen

No props. Fully self-contained. Reads `useArrival()` internally.

### ArrivalNetwork / ArrivalLogo / ArrivalTransition

| Prop    | Type                                   | Description             |
| ------- | -------------------------------------- | ----------------------- |
| `phase` | `"hidden" \| "visible" \| "dissolved"` | Current animation phase |

---

## Animation Token Consumption

All animation values sourced from `lib/animation/arrival.ts` which imports
from `design/motion.ts`.

| Token source                | Used for                         |
| --------------------------- | -------------------------------- |
| `duration.seconds.moderate` | Background fade, edge appear     |
| `duration.seconds.slow`     | Logo construction, tagline fade  |
| `spring.gentle`             | Node scale appearance            |
| `easing.framer.inOut`       | Logo pathLength, particle breath |
| `easing.framer.out`         | Most fades                       |
| `stagger.default` (0.08s)   | Node appearance stagger          |
| `stagger.slow` (0.12s)      | Edge appearance stagger          |
| `stagger.fast` (0.04s)      | Dissolve stagger                 |

---

## Color Token Consumption

All colors via CSS custom properties — no hardcoded hex.

| Property                   | CSS Variable              | Used for               |
| -------------------------- | ------------------------- | ---------------------- |
| `--color-background`       | Background overlay        | Full-screen backdrop   |
| `--color-foreground`       | Nodes, logo paths         | Primary elements       |
| `--color-muted-foreground` | Edges, particles, tagline | Secondary elements     |
| `--color-border`           | Skip button border        | UI chrome              |
| `--radius`                 | Skip button               | Border radius          |
| `--transition-base`        | Skip button hover         | CSS transition         |
| `--z-navbar` (max: 9999)   | Overlay z-index           | Above all other layers |

---

## Session Behaviour

- `sessionStorage.setItem("sl-arrival-complete", "1")` on complete.
- On mount: if key is present → `shouldPlay = false`, nothing renders.
- Key is scoped to `sessionStorage` (tab-scoped, cleared on tab close).
- Private browsing: `sessionStorage.setItem` may throw. Silently caught —
  the experience will replay each page load in private mode.

---

## Accessibility

- Overlay has `role="presentation"` (decorative — no content).
- `aria-label="Site introduction animation"` on the outer div.
- Skip button has `aria-label="Skip introduction"` and visible focus ring.
- Escape key triggers skip (registered via ArrivalEscapeHandler).
- All network SVG elements are `aria-hidden="true"`.
- `ArrivalTransition` has `role="text"` and `aria-label` with the full tagline
  so screen readers announce the tagline without the stagger delay.
- When `isComplete`, the entire component tree is unmounted — no hidden
  content remains in the DOM.

---

## Reduced Motion

`useReducedMotion()` from Framer Motion is read in `useArrival`.
When `prefersReduced === true`:

- `complete()` is called immediately on mount.
- The session key is written.
- No animation runs — the Hero is shown instantly.

---

## Rendering Approach

- **No canvas** — constellation is an SVG with `viewBox="0 0 100 100"`.
- **No SVG filters** — nodes are `<circle>`, edges are `<line>`.
- **GPU-accelerated properties used**: `opacity`, `transform` (scale for nodes),
  `scaleX` (edges via transform), `pathLength` (logo stroke).
- **No layout-triggering properties**: no `width`, `height`, `top`, `left`
  animations — only transforms and opacity.
- Particle field: 18 fixed-position SVG circles with breathing opacity animation.
  Not canvas, not DOM elements — purely SVG paint.
