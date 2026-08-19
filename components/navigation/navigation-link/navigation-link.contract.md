# NavigationLink — Component Contract

## Purpose

Active-aware anchor for navigation lists. Determines active state from
`usePathname()` and renders a connected-node indicator (a small filled dot)
that animates between active links via Framer Motion `layoutId`.

---

## Variants

| Variant   | Layout                | Indicator           | Use case          |
| --------- | --------------------- | ------------------- | ----------------- |
| `desktop` | Inline, column-flex   | Node dot below      | Horizontal navbar |
| `mobile`  | Block, full-width row | None (bg highlight) | Mobile nav drawer |

---

## Props

| Prop          | Type                           | Default      | Description                             |
| ------------- | ------------------------------ | ------------ | --------------------------------------- |
| `href`        | `string`                       | required     | Route to navigate to                    |
| `children`    | `React.ReactNode`              | required     | Link label                              |
| `indicatorId` | `string`                       | `"nav-node"` | Shared Framer Motion layoutId           |
| `variant`     | `"desktop" \| "mobile"`        | `"desktop"`  | Layout variant                          |
| `description` | `string`                       | —            | Sub-label shown in mobile variant       |
| `onClick`     | `() => void`                   | —            | Called after click (use to close menus) |
| `className`   | `string`                       | —            | Additional class names                  |
| `ref`         | `React.Ref<HTMLAnchorElement>` | —            | Forwarded to `<a>`                      |

---

## Active State Logic

- `href === "/"` → exact match (`pathname === "/"`)
- All other hrefs → prefix match (`pathname.startsWith(href)`)
- Active link sets `aria-current="page"` on the anchor.

---

## Design Token Consumption

| Token                          | CSS Variable               | Purpose           |
| ------------------------------ | -------------------------- | ----------------- |
| `colors.light.foreground`      | `--color-foreground`       | Active text + dot |
| `colors.light.mutedForeground` | `--color-muted-foreground` | Inactive text     |
| `colors.light.muted`           | `--color-muted`            | Mobile active bg  |
| `radius.alias.control`         | `--radius`                 | Border radius     |
| `motionTokens.transition.base` | `--transition-base`        | Colour transition |

---

## Accessibility

- Renders a Next.js `<Link>` — resolves to `<a>` in the DOM.
- Active link has `aria-current="page"`.
- Focus ring: `focus-visible:ring-2 ring-[--color-foreground]`.
- Node dot indicator: `aria-hidden` is implicit (it is a `<motion.span>` with
  no text content). Screen readers announce the link text only.
- `description` in mobile variant is visible text — not `aria-describedby`.
  This is correct: the description aids sighted users scanning options.

---

## Motion Behaviour

- Desktop variant: `motion.span` with shared `layoutId` (default `"nav-node"`).
  The dot slides between active links using Framer Motion's shared layout
  transition (spring: stiffness 380, damping 30).
- All NavigationLinks in the same nav group must share the same `indicatorId`
  for the animation to work.
- Mobile variant: no motion — background highlight is CSS-only.
- Reduced motion: Framer Motion respects `useReducedMotion()` internally;
  the CSS transition also collapses via `globals.css`.
