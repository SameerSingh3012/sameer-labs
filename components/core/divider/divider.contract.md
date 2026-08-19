# Divider — Component Contract

## Purpose

Semantic visual separator between distinct content regions. Built on the
Radix UI Separator primitive which manages ARIA roles automatically.

Replaces `components/ui/separator.tsx` with an extended API including
`weight` (thickness) and `spacing` (built-in margin) variants.

---

## Variants

### Orientation

| Value        | Behaviour                                       |
| ------------ | ----------------------------------------------- |
| `horizontal` | Full-width horizontal line (default)            |
| `vertical`   | Full-height vertical line in flex/grid contexts |

### Weight

| Value    | Thickness | Use case                          |
| -------- | --------- | --------------------------------- |
| `thin`   | 1px       | Most separators (default)         |
| `medium` | 2px       | Section-level structural dividers |

### Spacing

| Value     | Margin | Use case                           |
| --------- | ------ | ---------------------------------- |
| `none`    | 0      | Caller controls spacing (default)  |
| `sm`      | 1rem   | Tight list separators              |
| `default` | 1.5rem | Standard between-section separator |
| `lg`      | 2.5rem | Prominent structural separator     |

---

## Props

| Prop          | Type                                  | Default        | Description                    |
| ------------- | ------------------------------------- | -------------- | ------------------------------ |
| `orientation` | `"horizontal" \| "vertical"`          | `"horizontal"` | Layout direction               |
| `weight`      | `"thin" \| "medium"`                  | `"thin"`       | Line thickness                 |
| `spacing`     | `"none" \| "sm" \| "default" \| "lg"` | `"none"`       | Surrounding margin             |
| `decorative`  | `boolean`                             | `true`         | ARIA presentation mode         |
| `ref`         | `React.Ref<HTMLElement>`              | —              | Forwarded to Radix root        |
| `...rest`     | Radix Separator props                 | —              | All Radix Separator attributes |

---

## Design Token Consumption

| Token                 | CSS Variable     | Purpose     |
| --------------------- | ---------------- | ----------- |
| `colors.light.border` | `--color-border` | Line colour |

Spacing values (margin) use Tailwind utilities corresponding to
`spacing.scale[4]` (1rem), `spacing.scale[6]` (1.5rem), `spacing.scale[10]`
(2.5rem).

---

## Accessibility

- `decorative={true}` (default): renders `role="presentation"` — ignored by
  screen readers. Use for all purely visual separators.
- `decorative={false}`: renders `role="separator"` with `aria-orientation`
  set automatically by Radix. Use for structural separators between named
  content regions. Optionally add `aria-label` to describe what is being
  separated.
- Vertical dividers in flex rows must have an explicit parent height to be
  visible (`h-full` applies to the parent's height context).

---

## Motion Behaviour

- No animations at component level.
- `--color-border` animates on theme switch via `styles/theme.css`
  colour transition (200ms ease-in-out).
- Reduced motion: no impact.

---

## Usage Examples

```tsx
// Default — horizontal, thin, no margin
<Divider />

// With built-in vertical spacing
<Divider spacing="default" />

// Between named sections (structural)
<Divider decorative={false} aria-label="Between overview and details" />

// Medium weight for section-level separation
<Divider weight="medium" spacing="lg" />

// Vertical in a horizontal flex row
<div className="flex items-center gap-4 h-5">
  <span>Published</span>
  <Divider orientation="vertical" />
  <span>Updated</span>
</div>
```
