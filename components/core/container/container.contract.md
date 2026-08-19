# Container — Component Contract

## Purpose

Horizontal layout constraint wrapper. Centres content within the viewport and
applies a responsive gutter and maximum width. Used as the primary layout shell
on every page and section.

---

## Size Presets

| Size      | Max Width      | Tailwind Equiv     | Use case                               |
| --------- | -------------- | ------------------ | -------------------------------------- |
| `narrow`  | 48rem (768px)  | `max-w-3xl`        | Long-form prose, reading-width layouts |
| `default` | 80rem (1280px) | `max-w-screen-xl`  | Standard page content (default)        |
| `wide`    | 96rem (1536px) | `max-w-screen-2xl` | Full-bleed sections, dashboards        |

Size values trace to `design/spacing.ts → layout.container`.

---

## Props

| Prop      | Type                             | Default     | Description                            |
| --------- | -------------------------------- | ----------- | -------------------------------------- |
| `size`    | `ContainerSize`                  | `"default"` | Max-width preset                       |
| `asChild` | `boolean`                        | `false`     | Apply layout to child element via Slot |
| `ref`     | `React.Ref<HTMLDivElement>`      | —           | Forwarded to root element              |
| `...rest` | `HTMLAttributes<HTMLDivElement>` | —           | All div HTML attributes                |

---

## Design Token Consumption

| Token                              | Value | Purpose             |
| ---------------------------------- | ----- | ------------------- |
| `spacing.layout.container.narrow`  | 48rem | `narrow` max-width  |
| `spacing.layout.container.default` | 80rem | `default` max-width |
| `spacing.layout.container.wide`    | 96rem | `wide` max-width    |

Gutter values (px-4 / sm:px-6 / lg:px-8) map to `spacing.scale[4]`,
`spacing.scale[6]`, `spacing.scale[8]`.

Container does not reference any colour or shadow tokens.

---

## Accessibility

- Renders as `<div>` — no implicit ARIA role or landmark.
- Use `asChild` to apply container layout to semantic elements:
  `<main>`, `<article>`, `<aside>`, `<section>`.
- Ensure the page has exactly one `<main>` element; Container is the
  layout layer, not the semantic landmark.

---

## Motion Behaviour

- No animations. Container is a pure layout primitive.
- Reduced motion: no impact.

---

## Usage Examples

```tsx
// Standard page section
<Container>
  <h1>Page heading</h1>
  <p>Content</p>
</Container>

// Narrow reading width
<Container size="narrow">
  <article>
    <h1>Blog post</h1>
    <p>Long-form prose...</p>
  </article>
</Container>

// Wide / full-bleed
<Container size="wide">
  <DashboardGrid />
</Container>

// Polymorphic — apply layout to <main>
<Container asChild size="default">
  <main id="main-content">
    {children}
  </main>
</Container>
```
