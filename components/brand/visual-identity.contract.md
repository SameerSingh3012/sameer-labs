# Visual Identity System — Design Contract & Documentation

## Design Goal

**Timeless. Minimal. Mathematical. Research Laboratory.**

Sameer Labs deliberately rejects generic web template patterns, decorative gradient clutter, ambient glassmorphism, and unnecessary motion noise. The design language is strictly grounded in monochrome precision, crisp structural surfaces, data-first typography, and 100% native SVG geometry.

---

## 1. Surface Hierarchy (`Layering Engine`)

Sameer Labs implements a 3-tier opaque surface elevation model. Glassmorphism and backdrop blurs are strictly excluded.

| Layer Level                     | CSS Custom Property                        | Architectural Purpose                                 | Relative Contrast |
| ------------------------------- | ------------------------------------------ | ----------------------------------------------------- | ----------------- |
| **Layer 0 (Canvas Base)**       | `var(--color-background)`                  | Structural page viewport background                   | Base (1:1)        |
| **Layer 1 (Card Container)**    | `var(--color-card)`                        | Primary section cards, entity listing items, sidebars | Elevated (1.15:1) |
| **Layer 2 (Popovers & Modals)** | `var(--color-muted)` / `var(--color-card)` | Floating inspection drawers, command palette modal    | Surface (1.3:1)   |

---

## 2. Border Language (`Crisp 1px Geometry`)

- **Standard Divider:** `1px solid var(--color-border)` — Low-contrast structural separator.
- **Active Focus Border:** `1px solid var(--color-foreground)` — High-contrast active/selected state.
- **Corner Radii Rules:**
  - `var(--radius-sm): 4px` — Badges, inline pills, code chips, buttons.
  - `var(--radius-md): 6px` — Cards, viewport controls, command items.
  - `var(--radius-lg): 8px` — Modals, inspection drawers, Observatory container.
  - **Forbidden:** No full `rounded-full` pills on layout container boundaries.

---

## 3. Spacing Rhythm (`4px Modular Grid Scale`)

All margins, paddings, and component gaps align strictly to a 4px grid system:

| Scale Step | Pixel Value | CSS Token    | Common Component Application             |
| ---------- | ----------- | ------------ | ---------------------------------------- |
| **1**      | 4px         | `--space-1`  | Badge internal padding, icon inline gaps |
| **2**      | 8px         | `--space-2`  | List item gap, button icon offset        |
| **3**      | 12px        | `--space-3`  | Compact card internal padding            |
| **4**      | 16px        | `--space-4`  | Standard card padding, paragraph gap     |
| **6**      | 24px        | `--space-6`  | Major card padding, modal internal gap   |
| **8**      | 32px        | `--space-8`  | Section header bottom margin             |
| **16**     | 64px        | `--space-16` | Major section vertical whitespace        |

---

## 4. Typography Hierarchy (`Data-First Telemetry Scale`)

Typography separates structural headers from raw engineering data:

- **Structural Headings (`font-sans font-bold tracking-tight`):** Clean, high-legibility sans-serif for page titles and card names.
- **Data Telemetry (`font-mono uppercase tracking-wider`):** Monospace font reserved for versioning, lifecycle stages, metrics, timestamps, and graph relations.

| Role               | Font Family | Size                           | Weight           | Tracking           |
| ------------------ | ----------- | ------------------------------ | ---------------- | ------------------ |
| **Page H1**        | `font-sans` | `3xl` / `4xl` (30-36px)        | `Bold` (700)     | `tight` (-0.025em) |
| **Section H2**     | `font-sans` | `xl` / `2xl` (20-24px)         | `Bold` (700)     | `tight` (-0.02em)  |
| **Card Title H3**  | `font-sans` | `base` / `lg` (16-18px)        | `SemiBold` (600) | `tight` (-0.015em) |
| **Body Text**      | `font-sans` | `sm` (14px)                    | `Normal` (400)   | `normal` (0)       |
| **Telemetry Data** | `font-mono` | `text-[10px]` / `xs` (10-12px) | `Medium` (500)   | `wider` (+0.05em)  |

---

## 5. Brand Mark & Single Accent Principle

- **Mathematical Mark (`SameerLabsLogo`):** Static SVG concentric orbital node ring. Animation is restricted strictly to explicit user interaction.
- **Single Accent:** Reserved exclusively to `var(--color-foreground)` / `var(--color-primary)` for active focus. Multi-color accent clutter is prohibited.
