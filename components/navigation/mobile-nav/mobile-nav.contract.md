# MobileNav — Component Contract

## Purpose

Full-screen drawer navigation for mobile viewports. Opens below the fixed
navbar. Built on Radix Dialog for robust accessibility.

---

## Props

| Prop      | Type         | Default  | Description              |
| --------- | ------------ | -------- | ------------------------ |
| `open`    | `boolean`    | required | Controlled open state    |
| `onClose` | `() => void` | required | Called to close the menu |

---

## Layout

Renders below the navbar at `top: var(--layout-navbar-height)` (4rem).
Full viewport width. Contains:

1. Close (`×`) button — top right
2. `NavigationLink` list (mobile variant) — all primary nav items
3. `Divider` — visual separator
4. Contact CTA — full-width outline Button

---

## Design Token Consumption

| Token                          | CSS Variable             | Purpose           |
| ------------------------------ | ------------------------ | ----------------- |
| `colors.light.background`      | `--color-background`     | Drawer background |
| `colors.light.border`          | `--color-border`         | Bottom border     |
| `zIndex.alias.mobileMenu`      | `--z-dropdown` (40)      | Stacking layer    |
| `spacing.layout.navbar.height` | `--layout-navbar-height` | Top offset        |

---

## Accessibility

- Radix Dialog provides:
  - `role="dialog"` + `aria-modal="true"`
  - Focus trap: Tab cycles within the menu
  - Escape to close
  - Body scroll lock
- `Dialog.Title` and `Dialog.Description` are visually hidden but present for
  screen readers (`className="sr-only"`).
- Close button has `aria-label="Close navigation menu"`.
- Nav items use `NavigationLink` which sets `aria-current="page"` on the active route.

---

## Motion Behaviour

- Radix Dialog `data-[state]` classes drive `animate-in` / `animate-out`
  Tailwind transitions: `fade-in-0` + `slide-in-from-top-2` on open,
  `fade-out-0` + `slide-out-to-top-2` on close.
- Duration controlled by Tailwind's default `duration-150`.
- Reduced motion: Tailwind's `motion-safe` prefix is not used here — the
  `globals.css` `prefers-reduced-motion` block collapses all transitions.
