# Research Feed — Component Contract

## Purpose

A living section immediately below the Identity Hero that communicates what
the laboratory is actively investigating. Replaces static "about" copy with
a transparent view into open questions, working hypotheses, and research stages.

---

## Component tree

```
ResearchFeed (server — reads config, renders header)
  Section + Container
  ├── Section header (server — eyebrow, h2, description)
  ├── Divider (core component)
  └── ResearchTimeline (client — IntersectionObserver, stagger animation)
        ├── motion.div (timeline bar — scaleY draw)
        └── motion.div (stagger container)
              └── [ResearchItem × N] (server — article, question, hypothesis)
                    └── ResearchStatus (server — stage dot + label)
```

---

## Data source

All content from `config/research.ts`. No hardcoded strings in components.

### ResearchEntry shape

| Field             | Type                | Description                       |
| ----------------- | ------------------- | --------------------------------- |
| `id`              | `string`            | Unique stable key                 |
| `question`        | `string`            | Central research question         |
| `hypothesis`      | `string`            | Current working hypothesis        |
| `currentStage`    | `ResearchStage`     | Stage in the research progression |
| `updatedAt`       | `string` (ISO date) | Last meaningful update            |
| `relatedSystems`  | `readonly string[]` | Technologies involved             |
| `relatedResearch` | `readonly string[]` | Cross-reference IDs               |

### ResearchStage

`exploring → hypothesising → investigating → validating → concluded`

---

## Motion Behaviour

### ResearchTimeline (trigger: IntersectionObserver, once)

| Element         | Animation                | Token source                |
| --------------- | ------------------------ | --------------------------- |
| Timeline bar    | `scaleY: 0 → 1`          | `duration.seconds.slow × 4` |
| Entry container | `staggerChildren`        | `stagger.slow` (0.12s)      |
| Each entry      | `opacity: 0→1`, `y: 8→0` | `duration.seconds.slow`     |

Trigger margin: `-80px 0px` so animation starts slightly before the section
is fully visible — feels like the content is revealing as you scroll to it.

`once: true` — animation does not replay on scroll-up.

### ResearchStatus (CSS only)

Active stages: `animate-ping` on the outer dot ring.
Tailwind `motion-safe:animate-ping` — respects `prefers-reduced-motion`.

### Reduced motion

All Framer Motion animations: `initial="visible"` immediately, no transition.
CSS `animate-ping`: suppressed by `motion-safe:` prefix.

---

## Design Token Consumption

All values via CSS custom properties.

| Token                           | CSS Variable               | Used for                       |
| ------------------------------- | -------------------------- | ------------------------------ |
| `colors.light.foreground`       | `--color-foreground`       | Question text, active dot      |
| `colors.light.mutedForeground`  | `--color-muted-foreground` | Hypothesis, labels, stage text |
| `colors.light.border`           | `--color-border`           | Cards, connector line, date    |
| `colors.light.muted`            | `--color-muted`            | System badge background        |
| `colors.light.card`             | N/A (transparent bg)       | —                              |
| `radius.alias.inline`           | `--radius-sm`              | System badges                  |
| `spacing.section.default`       | Tailwind `py-16 md:py-24`  | Section vertical rhythm        |
| `motionTokens.duration.seconds` | —                          | All animation durations        |
| `motionTokens.easing.framer`    | —                          | All easing curves              |
| `motionTokens.stagger.slow`     | —                          | Entry stagger gap (0.12s)      |

---

## Accessibility

- `<Section aria-labelledby="research-feed-heading">` — landmark region
- `id="research-feed-heading"` on the `<h2>`
- Each `ResearchItem` renders as `<article aria-labelledby="research-question-{id}">`
- `<h3>` inside each article with matching `id`
- Timeline bar `<motion.div>` is `aria-hidden="true"` — decorative
- `<time dateTime={updatedAt}>` on each updated date
- `<ul aria-label="Related systems">` and `<ul aria-label="Related research">` on tag lists
- `ResearchStatus` root element has `aria-label="Research stage: {label}"`
- Status dot span is `aria-hidden="true"` — status is communicated by aria-label

### Heading hierarchy

```
h1 — "Sameer Labs" (Hero)
h2 — "Research Feed" (this section)
h3 — Each research question (ResearchItem)
```

---

## Server / Client split

| Component          | Type   | Reason                                           |
| ------------------ | ------ | ------------------------------------------------ |
| `ResearchFeed`     | Server | Reads config, renders static structure           |
| `ResearchItem`     | Server | All content static, CSS-only connector dot       |
| `ResearchStatus`   | Server | CSS animate-ping, no JS needed                   |
| `ResearchTimeline` | Client | Framer Motion + useInView (IntersectionObserver) |

---

## Integration

Add `<ResearchFeed />` to `app/page.tsx` immediately after `<HeroSection />`:

```tsx
<HeroSection />
<ResearchFeed />
<FeaturedProjectsSection />
```

The section uses `Section` core component with `spacing="default"` which
provides `py-16 md:py-24` — consistent with the rest of the page rhythm.
