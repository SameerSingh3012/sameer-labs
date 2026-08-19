# Identity Hero — Component Contract

## Purpose

The primary landing experience for Sameer Labs. Replaces the conventional
developer portfolio hero with a digital research laboratory introduction.
Communicates active investigation, not past credentials.

---

## Component tree

```
Hero (client — orchestrates stagger, lazy-loads background)
├── HeroBackground (client — lazy dynamic import, aria-hidden, ambient SVG)
├── Left column (motion stagger container)
│   ├── HeroHeadline (server — h1, classification, discipline)
│   ├── HeroMission  (server — mission statement)
│   └── HeroActions  (server — CTAs, GitHub link)
├── Right column
│   ├── CurrentQuestion     (client — research question, status)
│   └── CurrentInvestigation (client — investigation detail, focus, date)
└── ScrollIndicator (client — looping dot, IntersectionObserver hide)
```

---

## Content source

All copy is sourced from `config/identity.ts`. No strings are hardcoded
in component files.

| Config key                          | Used in              |
| ----------------------------------- | -------------------- |
| `laboratoryIdentity.classification` | HeroHeadline         |
| `laboratoryIdentity.name`           | HeroHeadline (h1)    |
| `laboratoryIdentity.discipline`     | HeroHeadline         |
| `laboratoryIdentity.mission`        | HeroMission          |
| `heroCTAs`                          | HeroActions          |
| `currentResearch.question`          | CurrentQuestion      |
| `currentResearch.status`            | CurrentQuestion      |
| `statusLabels`                      | CurrentQuestion      |
| `currentResearch.investigation`     | CurrentInvestigation |
| `currentResearch.focus`             | CurrentInvestigation |
| `currentResearch.updatedAt`         | CurrentInvestigation |
| `socialLinks.github`                | HeroActions          |

---

## Layout

```
section (min-h: 100dvh minus navbar)
  Container
    grid [1col → lg:2col]
      Left column (staggered entrance)
        HeroHeadline
        HeroMission
        HeroActions
      Right column
        CurrentQuestion
        CurrentInvestigation
  Container
    ScrollIndicator (centred)
  HeroBackground (absolute, full-bleed)
```

---

## Motion Behaviour

### Left column (stagger)

- Container: `staggerChildren: 0.12s`, `delayChildren: 0.3s`
- Each item: `opacity 0→1`, `y 12→0`, `duration: 0.4s`, `ease: easeOut`
- Reduced motion: initial state set to "visible", no animation runs

### CurrentQuestion / CurrentInvestigation

- Individual `opacity 0→1` + `y 8→0` entrance with sequential delays
- Driven by `motionTokens.duration.seconds` — no hardcoded ms

### HeroBackground

- Opacity breathing loop per element, offset by index phase
- `repeat: Infinity`, `duration: 3.2s`, `ease: easeInOut`
- Lazy-loaded via `next/dynamic` with `ssr: false` — does not block SSR
- Reduced motion: static, no animation

### ScrollIndicator

- Dot descends `y: 0% → 100%` on a 2.4s loop
- Hides via IntersectionObserver when scrolled past
- Reduced motion: static line only

---

## Design Token Consumption

All values from CSS custom properties or `design/motion.ts`.

| Token source                    | CSS Variable               | Used for                   |
| ------------------------------- | -------------------------- | -------------------------- |
| `colors.light.foreground`       | `--color-foreground`       | Headings, node colour      |
| `colors.light.mutedForeground`  | `--color-muted-foreground` | Body text, labels, edges   |
| `colors.light.border`           | `--color-border`           | Card borders, scroll track |
| `colors.light.card`             | `--color-card`             | Research card background   |
| `colors.light.muted`            | `--color-muted`            | Focus chip background      |
| `radius.alias.card`             | `--radius-lg`              | Research cards             |
| `radius.alias.inline`           | `--radius-sm`              | Focus chip                 |
| `spacing.layout.navbar.height`  | `--layout-navbar-height`   | min-h calculation          |
| `motionTokens.duration.seconds` | —                          | All animation durations    |
| `motionTokens.easing.framer`    | —                          | All easing curves          |
| `motionTokens.stagger.slow`     | —                          | Left column stagger gap    |

---

## Removed from previous hero

- Years of experience counter
- Project counters ("4,200+ documents")
- Generic engineering title ("Principal Software Engineer")
- LinkedIn social link (kept GitHub only)
- Stat pills grid

## Added

- Mission statement
- Current Question (active research hypothesis)
- Current Investigation (technical detail)
- Research status indicator (pulsing dot)
- Last updated timestamp
- Focus area chip
- Scroll indicator

---

## Accessibility

- `<section aria-labelledby="hero-heading">` — landmark region
- `id="hero-heading"` on the `<motion.div>` wrapping `HeroHeadline`'s h1
- `HeroBackground` is `aria-hidden="true"` — purely decorative
- All status/label `<p>` elements that are purely visual have `aria-hidden="true"`
- `CurrentQuestion` card has `aria-label="Current research question"`
- `CurrentInvestigation` card has `aria-label="Current investigation"`
- `<time>` element with `dateTime` attribute on the updated date
- Status dot has `aria-label` on the parent `<div>`
- All CTAs use `Button asChild + Link` — keyboard accessible
- External link (GitHub) has `aria-label` with "(opens in new tab)" suffix
- Focus ring on all interactive elements via `focus-visible:ring-2`

---

## Performance

- `HeroBackground` is `dynamic(() => import(...), { ssr: false })` — zero
  SSR cost for the decorative SVG animation
- No layout shift: `min-h` is set in CSS, not computed from content
- Left/right columns always present in the DOM — no conditional render
- `ScrollIndicator` hides via opacity (CSS) not unmounting, until
  IntersectionObserver confirms it's scrolled away
