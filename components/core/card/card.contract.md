# Card — Component Contract

## Purpose

Bordered surface container for grouping related content into a visually
distinct region. Composed of primitive sub-components that can be used
independently or together in the canonical Card composition.

Not interactive by default. For clickable cards, place a `<Link>` inside
`CardTitle` with a full-card overlay (see accessibility notes).

---

## Sub-components

| Component         | Element | Purpose                                      |
| ----------------- | ------- | -------------------------------------------- |
| `Card`            | `<div>` | Root bordered container                      |
| `CardHeader`      | `<div>` | Top section — contains title and description |
| `CardTitle`       | `<h3>`  | Semantic heading inside the card             |
| `CardDescription` | `<p>`   | Supporting descriptive text                  |
| `CardContent`     | `<div>` | Main body region                             |
| `CardFooter`      | `<div>` | Bottom section — actions, dates, metadata    |

---

## Card Variants

| Variant    | Use case                              |
| ---------- | ------------------------------------- |
| `default`  | Standard bordered card (most common)  |
| `ghost`    | Transparent — no border or background |
| `elevated` | Bordered card with `--shadow-sm` lift |

---

## Props

### Card

| Prop      | Type                             | Default     | Description             |
| --------- | -------------------------------- | ----------- | ----------------------- |
| `variant` | `CardVariant`                    | `"default"` | Visual treatment        |
| `ref`     | `React.Ref<HTMLDivElement>`      | —           | Forwarded to `<div>`    |
| `...rest` | `HTMLAttributes<HTMLDivElement>` | —           | All div HTML attributes |

All sub-components accept `className` and their native element's HTML
attributes. All forward refs.

---

## Design Token Consumption

| Token                          | CSS Variable               | Purpose                   |
| ------------------------------ | -------------------------- | ------------------------- |
| `colors.light.card`            | `--color-card`             | Card background           |
| `colors.light.cardForeground`  | `--color-card-foreground`  | Card text colour          |
| `colors.light.border`          | `--color-border`           | Card border               |
| `colors.light.foreground`      | `--color-foreground`       | Title text                |
| `colors.light.mutedForeground` | `--color-muted-foreground` | Description text          |
| `radius.alias.card`            | `--radius-lg`              | Card border radius (12px) |
| `shadow.alias.card`            | `--shadow-sm`              | Elevated variant shadow   |

---

## Accessibility

- `Card` renders as a `<div>` — no implicit ARIA role.
- For cards that represent a navigable item, wrap `CardTitle` in a `<Link>`
  and use a full-card `after:absolute after:inset-0` overlay on the link to
  expand the click target while keeping the semantic heading structure.
- `CardTitle` renders as `<h3>`. Adjust the heading level by overriding the
  element with `as` on a parent wrapper if the document outline requires it.
- Avoid nesting interactive elements (buttons, links) inside a card that
  itself is entirely wrapped in a link — this creates keyboard traps.

---

## Motion Behaviour

- No entrance or exit animations at the component level.
- `--color-card` and `--color-border` animate on theme switch via the
  colour transition defined in `styles/theme.css` (200ms ease-in-out).
- `elevated` variant: shadow is static (box-shadow does not animate with
  colour transitions). Hover shadow changes should be applied via a Tailwind
  `hover:` class at the usage site if desired.
- Reduced motion: no impact — Card has no motion behaviour.

---

## Usage Examples

```tsx
// Full composition
<Card>
  <CardHeader>
    <CardTitle>PDF Extraction Tool</CardTitle>
    <CardDescription>
      LLM-powered document intelligence pipeline.
    </CardDescription>
  </CardHeader>
  <CardContent>
    <p>Main body content goes here.</p>
  </CardContent>
  <CardFooter>
    <Button size="sm">View project</Button>
    <Badge variant="default">Live</Badge>
  </CardFooter>
</Card>

// Ghost card (no border)
<Card variant="ghost">
  <CardContent>Transparent container.</CardContent>
</Card>

// Elevated with shadow
<Card variant="elevated">
  <CardContent>Floating surface.</CardContent>
</Card>
```
