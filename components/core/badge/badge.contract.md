# Badge — Component Contract

## Purpose

Compact inline label for displaying status, category tags, metadata annotations,
and count indicators. Always renders as a non-interactive `<span>`.

For interactive tag filters or dismissible chips, compose Badge inside a
`<button>` or use the Button component's `asChild` prop.

---

## Variants

| Variant     | Use case                                         |
| ----------- | ------------------------------------------------ |
| `default`   | High-emphasis status (e.g., "Live", "Featured")  |
| `secondary` | Neutral metadata (default — e.g., "In Progress") |
| `outline`   | Low-emphasis label, de-emphasised border style   |
| `muted`     | Tag chips, technology labels, count overflows    |

---

## Props

| Prop      | Type                              | Default       | Description                       |
| --------- | --------------------------------- | ------------- | --------------------------------- |
| `variant` | `BadgeVariant`                    | `"secondary"` | Visual treatment                  |
| `ref`     | `React.Ref<HTMLSpanElement>`      | —             | Forwarded to `<span>`             |
| `...rest` | `HTMLAttributes<HTMLSpanElement>` | —             | All standard span HTML attributes |

---

## Design Token Consumption

| Token                              | CSS Variable                   | Purpose                      |
| ---------------------------------- | ------------------------------ | ---------------------------- |
| `colors.light.primary`             | `--color-primary`              | Default variant background   |
| `colors.light.primaryForeground`   | `--color-primary-foreground`   | Default variant text         |
| `colors.light.secondary`           | `--color-secondary`            | Secondary variant background |
| `colors.light.secondaryForeground` | `--color-secondary-foreground` | Secondary variant text       |
| `colors.light.border`              | `--color-border`               | Outline variant border       |
| `colors.light.muted`               | `--color-muted`                | Muted variant background     |
| `colors.light.mutedForeground`     | `--color-muted-foreground`     | Muted/outline variant text   |
| `radius.alias.inline`              | `--radius-sm`                  | Border radius (4px)          |

---

## Accessibility

- Renders as `<span>` — presentational, not focusable, not announced as a
  control by assistive technologies.
- When a Badge conveys status meaning (e.g., "Live"), ensure the parent
  context has a descriptive accessible name so screen reader users understand
  the association (e.g., inside a card with an `<h2>` title).
- Do not use Badge for interactive actions. Use Button with appropriate
  `aria-label` instead.
- Colour alone is not sufficient to convey meaning. Always pair a Badge
  with a text label — never render an empty Badge.

---

## Motion Behaviour

- `transition-colors` on theme switch only.
- No entrance/exit animations.
- Reduced motion: no visual change — `transition-colors` has no visible
  duration under `@media (prefers-reduced-motion: reduce)`.

---

## Usage Examples

```tsx
// Status
<Badge variant="default">Live</Badge>
<Badge variant="secondary">In Progress</Badge>
<Badge variant="muted">Archived</Badge>

// Technology tag
<Badge variant="outline">TypeScript</Badge>
<Badge variant="muted">Next.js</Badge>

// With overflow count
<Badge variant="muted">+3</Badge>

// Inside a heading context
<h2>
  PDF Extraction Tool
  <Badge variant="default" className="ml-2">Live</Badge>
</h2>
```
