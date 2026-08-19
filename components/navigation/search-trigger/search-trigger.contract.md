# SearchTrigger — Component Contract

## Purpose

Button that opens the CommandPalette overlay. Displays a search icon,
a "Search" label, and a ⌘K keyboard shortcut hint badge. Visible only
on desktop (`hidden md:inline-flex`).

---

## Props

| Prop        | Type         | Default  | Description                       |
| ----------- | ------------ | -------- | --------------------------------- |
| `onOpen`    | `() => void` | required | Called when the button is clicked |
| `className` | `string`     | —        | Additional class names            |

---

## Design Token Consumption

| Token                          | CSS Variable               | Purpose              |
| ------------------------------ | -------------------------- | -------------------- |
| `colors.light.mutedForeground` | `--color-muted-foreground` | Label + icon colour  |
| `colors.light.foreground`      | `--color-foreground`       | Hover text + border  |
| `colors.light.border`          | `--color-border`           | Button border        |
| `colors.light.muted`           | `--color-muted`            | Kbd badge background |
| `radius.alias.control`         | `--radius`                 | Button radius        |
| `radius.alias.inline`          | `--radius-sm`              | Kbd badge radius     |
| `motionTokens.transition.base` | `--transition-base`        | Hover transition     |

---

## Accessibility

- `aria-label="Open command palette (Ctrl+K)"` on the button.
- Keyboard shortcut `<kbd>` is `aria-hidden="true"` — the label already
  communicates the shortcut in text form.
- The actual ⌘K shortcut is registered globally in `Navbar` — this component
  is the visible affordance only.
- Hidden on mobile (`hidden md:inline-flex`) — mobile users open the palette
  via the Navbar's future mobile search button or keyboard shortcut.

---

## Motion Behaviour

- CSS `transition-colors` on border and text (150ms, `--transition-base`).
- No entrance/exit animation. Reduced motion: no impact.
