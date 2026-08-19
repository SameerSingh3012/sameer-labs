# Research Platform — Component Contract

## Purpose

The **Research Platform** (`/research`) serves as the central locus for Sameer Labs to document observations, active inquiries, hypotheses, empirical discoveries, and engineering knowledge.

---

## Evolution Lifecycle Model

$$\text{Observe} \longrightarrow \text{Question} \longrightarrow \text{Experiment} \longrightarrow \text{Discover} \longrightarrow \text{Engineer} \longrightarrow \text{Evolve}$$

Implemented via `ResearchLifecycleStepper` (`components/research/research-lifecycle.tsx`).

---

## Component Tree

```
app/research/page.tsx (RSC — Root)
  └── Section
        └── Container
              ├── ResearchIndexHeader (RSC — Navigation tabs)
              └── Research Grid (2-column on lg)
                    └── ResearchEntryCard × N (RSC)
                          ├── Meta Header: Program, Version, Status
                          ├── ResearchLifecycleStepper (observe → question → experiment → discover → engineer → evolve)
                          ├── Question & Hypothesis text
                          └── Footer: ResearchConfidenceBadge, Last Evolution date, Related Systems & Refs
```

---

## Server / Client Split

- **Pages (`app/research/*`):** 100% Server Components. Zero client JS bundle overhead.
- **Components (`components/research/*`):** All components (`ResearchLifecycleStepper`, `ResearchConfidenceBadge`, `ResearchEntryCard`, `ResearchIndexHeader`) are pure RSCs.

---

## Accessibility Compliance

- **Landmark Regions:** `<Section aria-labelledby="research-heading">`
- **Headings:** Semantic `<h1>`, `<h2>`, and `<h3>` tags with matching `id` bindings.
- **Micro-telemetry Labels:** `aria-label` attributes on lifecycle steppers and confidence badges.
