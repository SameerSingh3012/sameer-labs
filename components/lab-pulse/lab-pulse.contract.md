# Lab Pulse — Component Contract

## Purpose

A homepage section immediately after `ResearchFeed` that surfaces the 3–4
most recently updated Engineering Lab experiments. Communicates that the
laboratory has active, ongoing technical work beyond the finished projects
shown in `FeaturedProjectsSection`.

Positioned between: `ResearchFeed` → **`LabPulse`** → `FeaturedProjectsSection`

---

## Component tree

```
LabPulse (server — reads config/lab.ts, renders header)
  Section + Container
  ├── Section header (server — eyebrow, h2, description)
  ├── Divider (core component)
  └── LabTimeline (client — IntersectionObserver, stagger animation)
        ├── motion.div (timeline bar — scaleY draw)
        └── motion.div (stagger container)
              └── [LabItem × N] (server — article, title, description)
                    └── LabStatus (server — stage dot + label)
```

---

## Data source

All content from `config/lab.ts`. No hardcoded strings in components.

### LabEntry shape

| Field         | Type                | Description                        |
| ------------- | ------------------- | ---------------------------------- |
| `id`          | `string`            | Unique stable key                  |
| `title`       | `string`            | Experiment display title           |
| `description` | `string`            | One-sentence exploration summary   |
| `status`      | `LabStatus`         | `"active"` or `"archived"`         |
| `updatedAt`   | `string` (ISO date) | Last meaningful update             |
| `tags`        | `readonly string[]` | Technologies or domains involved   |
| `slug`        | `string?`           | Optional `/lab/[slug]` link target |

### LabStatus

`"active"` — pulsing indicator, currently being iterated on.
`"archived"` — static muted dot, completed or paused.

---

## Motion Behaviour

### LabTimeline (trigger: IntersectionObserver, once)

| Element         | Animation                 | Token source                                                       |
| --------------- | ------------------------- | ------------------------------------------------------------------ |
| Timeline bar    | `scaleY: 0 → 1`           | `duration.seconds.slow × 4`, `easing.framer.inOut`                 |
| Entry container | `staggerChildren`         | `stagger.slow` (0.12s), `delayChildren: duration.seconds.moderate` |
| Each entry      | `opacity: 0→1`, `y: 12→0` | `offset.sm` (12), `duration.seconds.slow`, `easing.framer.out`     |

Trigger margin: `-80px 0px` — animation starts slightly before the section
is fully visible.

`once: true` — animation does not replay on scroll-up.

### LabStatus (CSS only)

Active status: `motion-safe:animate-ping` on the outer dot ring.
Respects `prefers-reduced-motion` via the `motion-safe:` Tailwind prefix.

### Reduced motion

All Framer Motion animations: `initial="visible"` immediately, no transition.
CSS `animate-ping`: suppressed by `motion-safe:` prefix.

Both layers are independent — CSS layer handles LabStatus (Server Component
cannot call `useReducedMotion()`), Framer Motion layer handles LabTimeline.

---

## Design Token Consumption

All values via CSS custom properties.

| Token                           | CSS Variable               | Used for                          |
| ------------------------------- | -------------------------- | --------------------------------- |
| `colors.light.foreground`       | `--color-foreground`       | Title text, active dot            |
| `colors.light.mutedForeground`  | `--color-muted-foreground` | Description, labels, status text  |
| `colors.light.border`           | `--color-border`           | Connector line, footer rule, date |
| `colors.light.muted`            | `--color-muted`            | Tag badge background              |
| `radius.alias.inline`           | `--radius-sm`              | Tag badges                        |
| `spacing.section.default`       | Tailwind `py-16 md:py-24`  | Section vertical rhythm           |
| `motionTokens.duration.seconds` | —                          | All animation durations           |
| `motionTokens.easing.framer`    | —                          | All easing curves                 |
| `motionTokens.stagger.slow`     | —                          | Entry stagger gap (0.12s)         |
| `motionTokens.offset.sm`        | —                          | Entry y-offset (12px)             |

---

## Accessibility

- `<Section aria-labelledby="lab-pulse-heading">` — landmark region
- `id="lab-pulse-heading"` on the `<h2>`
- Each `LabItem` renders as `<article aria-labelledby="lab-item-{id}">`
- `<h3>` inside each article with matching `id`
- Timeline bar `<motion.div>` is `aria-hidden="true"` — decorative
- `<time dateTime={updatedAt}>` with `aria-label` on each date
- `<ul aria-label="Experiment tags">` on tag lists
- `LabStatus` root has `aria-label="Lab status: {label}"`
- Status dot `<span>` is `aria-hidden="true"` — status communicated by aria-label
- Eyebrow `<p>` is `aria-hidden="true"` — decorative, heading provides accessible name

### Heading hierarchy on homepage

```
h1 — "Sameer Labs" (HeroSection)
h2 — "Research Feed" (ResearchFeed)
h2 — "Lab Pulse" (LabPulse)          ← peer section, not child
h3 — Each experiment title (LabItem)
h2 — "Featured Projects" (FeaturedProjectsSection)
```

---

## Server / Client split

| Component     | Type   | Reason                                             |
| ------------- | ------ | -------------------------------------------------- |
| `LabPulse`    | Server | Reads config, renders static structure             |
| `LabItem`     | Server | All content static, CSS-only connector dot         |
| `LabStatus`   | Server | CSS animate-ping, no JS needed                     |
| `LabTimeline` | Client | Framer Motion + `useInView` (IntersectionObserver) |

`LabItem` and `LabStatus` are imported inside `LabTimeline` (a Client Component).
This is valid — they render as static HTML. Do **not** add `"use client"` to them.

---

## Integration

`<LabPulse />` is rendered in `app/page.tsx` between `<ResearchFeed />` and
`<FeaturedProjectsSection />`:

```tsx
<HeroSection />
<ResearchFeed />
<LabPulse />               {/* SL-024 */}
<FeaturedProjectsSection />
```

The section uses `Section` with `spacing="default"` which provides
`py-16 md:py-24` — consistent with the rest of the homepage rhythm.

---

## Future work

- Extract `LabStatus` + `ResearchStatus` into a shared `StatusIndicator` core component (deferred).
- Add `slug` links to `/lab/[slug]` once the route is implemented.
- Consider `updatedAt` field on `LabEntry` for more granular freshness signal.
