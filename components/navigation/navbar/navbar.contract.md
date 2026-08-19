# Navbar — Component Contract

## Purpose

Primary site navigation bar. Fixed to the top of the viewport on all pages.
Composes all other navigation sub-components into a single cohesive header.

---

## Composed components

| Component        | Role                                           |
| ---------------- | ---------------------------------------------- |
| `NavigationLink` | Desktop active-state links with node indicator |
| `ThemeToggle`    | Light/dark theme switcher                      |
| `SearchTrigger`  | Opens the CommandPalette on click              |
| `CommandPalette` | ⌘K search overlay                              |
| `MobileNav`      | Mobile drawer (Radix Dialog)                   |
| `Button`         | Contact CTA, hamburger trigger                 |
| `Container`      | Horizontal layout constraint                   |

---

## Behaviours

| Behaviour           | Detail                                                     |
| ------------------- | ---------------------------------------------------------- |
| Fixed positioning   | `position: fixed; top: 0; inset-x: 0`                      |
| Scroll-aware border | `border-b` appears after 10px scroll                       |
| Backdrop blur       | `backdrop-blur-md` always active (softens content beneath) |
| ⌘K / Ctrl+K         | Global keyboard shortcut opens CommandPalette              |
| Mobile menu         | Hamburger toggles MobileNav (Radix Dialog)                 |

---

## Design Token Consumption

| Token                          | CSS Variable             | Purpose                    |
| ------------------------------ | ------------------------ | -------------------------- |
| `colors.light.background`      | `--color-background`     | Navbar background          |
| `colors.light.border`          | `--color-border`         | Scroll-aware bottom border |
| `colors.light.foreground`      | `--color-foreground`     | Wordmark + focus ring      |
| `zIndex.alias.siteNavbar`      | `--z-navbar` (50)        | Stacking layer             |
| `spacing.layout.navbar.height` | `--layout-navbar-height` | Height + offset baseline   |
| `motionTokens.transition.slow` | `--transition-slow`      | Border fade on scroll      |

---

## Accessibility

- Root element is `<header>` — implicit `banner` landmark.
- Inner `<nav>` has `aria-label="Primary navigation"`.
- Wordmark `<Link>` has `aria-label="{siteName} — home"`.
- Desktop link list `<ul>` has `aria-label="Site pages"`.
- Hamburger button has `aria-expanded` bound to menu open state and a
  descriptive `aria-label` that changes with state.
- Focus moves into MobileNav / CommandPalette via Radix Dialog focus trap.

---

## Motion Behaviour

- Border: CSS `transition-colors` on `border-color` (200ms, `--transition-slow`).
- Active node indicator: Framer Motion `layoutId="navbar-node"` spring
  (stiffness 380, damping 30) shared across all desktop NavigationLinks.
- No entrance animation on the Navbar itself — it is always present in the DOM.
- Reduced motion: all transitions collapse to 0.01ms via `globals.css`.
