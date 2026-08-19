# Breadcrumb — Component Contract

## Purpose

Accessible trail of navigable path segments. Satisfies WCAG 2.1 SC 2.4.8
(Location). Renders from a flat `BreadcrumbItem[]` array — does not
auto-detect from the URL.

---

## Props

| Prop        | Type                          | Default  | Description                           |
| ----------- | ----------------------------- | -------- | ------------------------------------- |
| `items`     | `BreadcrumbItem[]`            | required | Ordered segments, root → current page |
| `className` | `string`                      | —        | Additional class names on `<nav>`     |
| `ref`       | `React.Ref<HTMLElement>`      | —        | Forwarded to `<nav>` element          |
| `...rest`   | `HTMLAttributes<HTMLElement>` | —        | All nav HTML attributes               |

### BreadcrumbItem

| Field   | Type     | Required | Description                                |
| ------- | -------- | -------- | ------------------------------------------ |
| `label` | `string` | yes      | Visible text                               |
| `href`  | `string` | no       | Route link. Omit for the current page item |

---

## Design Token Consumption

| Token                          | CSS Variable               | Purpose                 |
| ------------------------------ | -------------------------- | ----------------------- |
| `colors.light.foreground`      | `--color-foreground`       | Current page label      |
| `colors.light.mutedForeground` | `--color-muted-foreground` | Parent segment text     |
| `colors.light.border`          | `--color-border`           | Separator chevron       |
| `radius.alias.inline`          | `--radius-sm`              | Focus ring radius       |
| `motionTokens.transition.base` | `--transition-base`        | Hover colour transition |

---

## Accessibility

- Root `<nav aria-label="Breadcrumb">` — creates a Navigation landmark.
- Inner list is `<ol role="list">` — ordered list communicates hierarchy.
- Last item has `aria-current="page"` — announces current location.
- Separator chevrons are `aria-hidden="true"` — purely decorative.
- Each link has a visible focus ring via `focus-visible:ring-2`.
- Items without `href` render as `<span>` (non-interactive) with `aria-current`
  if they are the last item.

---

## Motion Behaviour

- CSS `transition-colors` on link hover (150ms, `--transition-base`).
- No entrance/exit animation. Reduced motion: no impact.

---

## Usage Example

```tsx
// In a page component — parse from usePathname() at the call site
<Breadcrumb
  items={[
    { label: "Home", href: "/" },
    { label: "Projects", href: "/projects" },
    { label: "PDF Extraction Tool" }, // no href = current page
  ]}
/>
```
