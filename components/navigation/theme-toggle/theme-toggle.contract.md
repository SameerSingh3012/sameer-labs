# ThemeToggle — Component Contract

## Purpose

Icon button that switches between light and dark themes.
Wired to the Theme Engine via `@/hooks/use-theme` — the canonical
typed wrapper around next-themes.

---

## Props

| Prop        | Type     | Default | Description            |
| ----------- | -------- | ------- | ---------------------- |
| `className` | `string` | —       | Additional class names |

---

## Hydration Guard

The component renders a **disabled placeholder button** (same dimensions,
Sun icon) when `isMounted === false`. This prevents server/client HTML
mismatch caused by the server not knowing which theme is active.

The placeholder is visually identical to the real button — no layout shift.

---

## Design Token Consumption

All visual values inherited from `Button` (variant `"ghost"`, size `"icon-sm"`).
No additional token consumption beyond the Button component.

---

## Accessibility

- Button has `aria-label` that changes with theme state:
  - Dark mode active → `"Switch to light mode"`
  - Light mode active → `"Switch to dark mode"`
- Icons are `aria-hidden="true"` — the label provides full context.
- Disabled placeholder has `aria-label="Toggle theme"` and `disabled` attribute.
- Focus ring inherited from Button `focus-visible` styles.

---

## Motion Behaviour

- No entrance/exit animation on the button itself.
- Icon swap (Sun ↔ Moon) is instant — theme switching speed is controlled
  by `styles/theme.css` colour transitions.
- Reduced motion: no impact — no animation present.
