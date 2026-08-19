# Button — Component Contract

## Purpose

Primary interactive control. Renders a `<button>` element by default, or any
element/component via the `asChild` prop (Radix Slot polymorphism).

Used for form submissions, navigation triggers, and all discrete user actions.

---

## Variants

| Variant       | Use case                                                          |
| ------------- | ----------------------------------------------------------------- |
| `default`     | Primary action — filled with `--color-primary`                    |
| `secondary`   | Secondary action — filled with `--color-secondary`                |
| `outline`     | Tertiary action — bordered, transparent background                |
| `ghost`       | Low-emphasis — no border, reveals muted bg on hover               |
| `destructive` | Danger confirmation — filled with `--color-destructive`           |
| `link`        | Inline text link — no background, no padding, underlines on hover |

## Sizes

| Size      | Height | Padding | Use case                            |
| --------- | ------ | ------- | ----------------------------------- |
| `sm`      | 32px   | px-3    | Compact controls, table actions     |
| `default` | 40px   | px-4    | Standard form buttons               |
| `lg`      | 48px   | px-6    | Hero CTAs, prominent actions        |
| `icon`    | 40×40  | p-0     | Square icon-only buttons            |
| `icon-sm` | 32×32  | p-0     | Small icon-only buttons in toolbars |

---

## Props

| Prop      | Type                           | Default     | Description                         |
| --------- | ------------------------------ | ----------- | ----------------------------------- |
| `variant` | `ButtonVariant`                | `"default"` | Visual treatment                    |
| `size`    | `ButtonSize`                   | `"default"` | Height and padding preset           |
| `asChild` | `boolean`                      | `false`     | Render as Radix Slot                |
| `ref`     | `React.Ref<HTMLButtonElement>` | —           | Forwarded to root element           |
| `...rest` | `ButtonHTMLAttributes`         | —           | All standard button HTML attributes |

---

## Design Token Consumption

| Token                            | CSS Variable                 | Purpose                        |
| -------------------------------- | ---------------------------- | ------------------------------ |
| `colors.light.primary`           | `--color-primary`            | Default variant background     |
| `colors.light.primaryForeground` | `--color-primary-foreground` | Default variant text           |
| `colors.light.secondary`         | `--color-secondary`          | Secondary variant background   |
| `colors.light.border`            | `--color-border`             | Outline variant border         |
| `colors.light.muted`             | `--color-muted`              | Ghost/outline hover background |
| `colors.light.destructive`       | `--color-destructive`        | Destructive variant background |
| `colors.light.foreground`        | `--color-foreground`         | Focus ring, ghost/outline text |
| `radius.alias.control`           | `--radius`                   | Border radius                  |
| `motionTokens.transition.base`   | `--transition-base`          | Hover/focus transition         |

---

## Accessibility

- Native `<button>` element — keyboard accessible by default (Enter/Space).
- `asChild` mode: accessibility is the responsibility of the child element.
  Ensure `<Link>` children have descriptive text or `aria-label`.
- Disabled state: `pointer-events-none opacity-50`. Add `aria-disabled="true"`
  if the button must remain focusable while disabled (e.g., in a form with
  inline validation messages).
- Focus ring: `focus-visible:ring-2` — visible only on keyboard navigation,
  not on mouse click (`:focus-visible` behaviour).
- `icon` and `icon-sm` sizes must always have an `aria-label` on the button
  since they contain no visible text.

---

## Motion Behaviour

- **Hover**: `transition-colors` on `background-color` and `opacity`.
  Duration: `--transition-base` (150ms). Easing: `cubic-bezier(0.4, 0, 0.2, 1)`.
- **Focus**: `ring` appearance is instant (no transition on `outline`).
- **Reduced motion**: `globals.css` collapses all transition durations to
  `0.01ms` under `@media (prefers-reduced-motion: reduce)`.
- No entrance/exit animations. Button does not animate layout properties.

---

## Usage Examples

```tsx
// Default
<Button>Submit</Button>

// Secondary
<Button variant="secondary">Save draft</Button>

// Outline with Link (asChild)
<Button asChild variant="outline">
  <Link href="/projects">View all projects</Link>
</Button>

// Icon button
<Button variant="ghost" size="icon" aria-label="Close dialog">
  <XIcon aria-hidden="true" />
</Button>

// Destructive
<Button variant="destructive">Delete account</Button>
```
