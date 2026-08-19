# Systems Experience — Component Contract

## Purpose

The **Systems Experience** component replaces `FeaturedProjectsSection` on the homepage (SL-025). It presents four primary systems — **Astra**, **PranaQuant**, **Engineering Drawing Intelligence**, and **MoveEase** — as dynamic, operational platforms rather than traditional static portfolio projects.

---

## Component Tree

```
SystemsExperienceSection (RSC — Root)
  └── Section (spacing="default", background="muted")
        └── Container (max-width)
              ├── Section Header (eyebrow, h2, description, Divider)
              └── Systems Grid (2-column layout on lg breakpoint)
                    └── SystemCard × 4 (RSC — article landmark)
                          ├── Header: System classification & status badge
                          ├── Title: System name & monospace tagline
                          ├── Overview text
                          ├── Architecture Highlights box
                          ├── Performance Metrics grid (3 columns)
                          ├── Tech stack badges
                          └── Footer: Timestamp & optional detail link
```

---

## Data Model & Types (`config/systems.ts`)

- `SystemEntry`: Main system configuration record.
- `SystemStatus`: `"production" | "active-evolution" | "scaling" | "validating"`.
- `SystemMetric`: `{ label: string; value: string; trend?: string; }`.
- `SystemArchitectureHighlight`: `{ title: string; description: string; }`.

---

## Server / Client Boundaries

- **`SystemsExperienceSection`**: Pure Server Component (RSC). Zero client JavaScript payload. Reads static config and renders static HTML.
- **`SystemCard`**: Pure Server Component (RSC). Uses semantic HTML elements and CSS custom variables.

---

## Design Token Consumption

- **Colors:**
  - `--color-foreground`: System titles, key metric values, highlight titles
  - `--color-muted-foreground`: Eyebrows, taglines, overviews, metric labels, timestamps
  - `--color-border`: Card borders, divider lines, grid borders
  - `--color-muted`: Section background & architecture highlight box background
- **Radii:**
  - `--radius-lg`: Card outer boundary
  - `--radius-md`: Architecture highlights box
  - `--radius-sm`: Badge & inline controls
- **Spacing:**
  - `spacing="default"` on `Section` (`py-16 md:py-24`)

---

## Accessibility Compliance

- **Section Landmark:** `<Section aria-labelledby="systems-experience-heading">`
- **Heading Level:** `<h2 id="systems-experience-heading">`
- **Card Landmarks:** Each `SystemCard` renders as `<Card as="article" aria-labelledby={`system-card-title-${id}`}>`
- **Interactive Links:** Focus rings (`focus-visible:ring-2 focus-visible:ring-[var(--color-foreground)]`) on link titles and spec buttons.
- **Icon Hiding:** Decorative SVG icons marked with `aria-hidden="true"`.
