# CommandPalette — Component Contract

## Purpose

Keyboard-navigable search overlay for fast page navigation. Opens via the
⌘K / Ctrl+K shortcut (registered globally in Navbar) or via `SearchTrigger`.
Built on Radix Dialog.

---

## Props

| Prop      | Type         | Default  | Description                 |
| --------- | ------------ | -------- | --------------------------- |
| `open`    | `boolean`    | required | Controlled open state       |
| `onClose` | `() => void` | required | Called to close the palette |

---

## Behaviour

| Action       | Result                                   |
| ------------ | ---------------------------------------- |
| Type query   | Filters nav items by label + description |
| ↑ / ↓        | Move active result highlight             |
| Enter        | Navigate to active result                |
| Click result | Navigate + close palette                 |
| Escape       | Close palette (Radix Dialog default)     |
| Empty query  | Shows all nav items                      |
| No results   | Shows "No results for …" empty state     |

---

## Search Data

Searches `primaryNav` + `contactNav` from `config/navigation.ts`. Each item's
`label` and `description` are included in the filter.

Future extension: accept a `groups?: CommandGroup[]` prop with typed result
sets (pages, actions, recent items).

---

## Design Token Consumption

| Token                          | CSS Variable               | Purpose                 |
| ------------------------------ | -------------------------- | ----------------------- |
| `colors.light.background`      | `--color-background`       | Backdrop tint           |
| `colors.light.card`            | `--color-card`             | Panel background        |
| `colors.light.border`          | `--color-border`           | Panel + input borders   |
| `colors.light.foreground`      | `--color-foreground`       | Active item text        |
| `colors.light.mutedForeground` | `--color-muted-foreground` | Inactive text + icons   |
| `colors.light.muted`           | `--color-muted`            | Active item bg + kbd bg |
| `radius.alias.card`            | `--radius-lg`              | Panel corner radius     |
| `radius.alias.control`         | `--radius`                 | Result item radius      |
| `radius.alias.inline`          | `--radius-sm`              | Kbd badge radius        |
| `shadow.scale.lg`              | `--shadow-lg`              | Panel box shadow        |
| `zIndex.alias.modalBackdrop`   | `--z-overlay` (60)         | Overlay backdrop        |
| `zIndex.alias.modalContent`    | `--z-modal` (70)           | Panel stacking          |
| `motionTokens.transition.base` | `--transition-base`        | Result hover transition |

---

## Accessibility

- Radix Dialog provides:
  - `role="dialog"` + `aria-modal="true"`
  - Focus trap — Tab stays within the palette
  - Escape to close
  - Body scroll lock
- `Dialog.Title` = `"Command palette"` (screen reader only via `sr-only`)
- `Dialog.Description` explains keyboard interaction (screen reader only)
- Results list: `role="listbox"` with `aria-label="Search results"`
- Each result: `role="option"` + `aria-selected` reflecting keyboard position
- Search input: `aria-label="Search"`
- Keyboard shortcut `<kbd>` badges are `aria-hidden`

---

## Motion Behaviour

- Radix `data-[state]` classes:
  - Open: `fade-in-0` + `zoom-in-95`
  - Close: `fade-out-0` + `zoom-out-95`
- Overlay: `fade-in-0` / `fade-out-0`
- Reduced motion: collapsed to 0.01ms by `globals.css`.
