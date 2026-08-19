# Section — Component Contract

## Purpose

Semantic page section wrapper with consistent vertical rhythm. Applies vertical
padding from the project's spacing scale and an optional muted background.

Always used in combination with `Container` — Section controls vertical
spacing and background; Container controls horizontal constraint and gutter.

---

## Spacing Presets

| Spacing   | Mobile | Desktop | Token source              |
| --------- | ------ | ------- | ------------------------- |
| `none`    | 0      | 0       | —                         |
| `sm`      | 2.5rem | 3.5rem  | `spacing.section.sm`      |
| `default` | 4rem   | 6rem    | `spacing.section.default` |
| `lg`      | 6rem   | 8rem    | `spacing.section.lg`      |

## Background Options

| Background | Value           | Use case                        |
| ---------- | --------------- | ------------------------------- |
| `default`  | transparent     | Most sections                   |
| `muted`    | `--color-muted` | Alternating section backgrounds |

---

## Props

| Prop         | Type                          | Default     | Description                    |
| ------------ | ----------------------------- | ----------- | ------------------------------ |
| `spacing`    | `SectionSpacing`              | `"default"` | Vertical padding preset        |
| `background` | `SectionBackground`           | `"default"` | Background colour variant      |
| `as`         | `React.ElementType`           | `"section"` | Override rendered HTML element |
| `ref`        | `React.Ref<HTMLElement>`      | —           | Forwarded to root element      |
| `...rest`    | `HTMLAttributes<HTMLElement>` | —           | All HTML element attributes    |

---

## Design Token Consumption

| Token                             | Value  | CSS             | Purpose                 |
| --------------------------------- | ------ | --------------- | ----------------------- |
| `spacing.section.sm.mobile`       | 2.5rem | `py-10`         | Small spacing mobile    |
| `spacing.section.sm.desktop`      | 3.5rem | `md:py-14`      | Small spacing desktop   |
| `spacing.section.default.mobile`  | 4rem   | `py-16`         | Default spacing mobile  |
| `spacing.section.default.desktop` | 6rem   | `md:py-24`      | Default spacing desktop |
| `spacing.section.lg.mobile`       | 6rem   | `py-24`         | Large spacing mobile    |
| `spacing.section.lg.desktop`      | 8rem   | `md:py-32`      | Large spacing desktop   |
| `colors.light.muted`              | —      | `--color-muted` | Muted background        |

---

## Accessibility

- Renders as `<section>` by default — creates an implicit `region` landmark.
  Screen readers announce section landmarks when they have an accessible name.
  Provide `aria-labelledby` pointing to the section's heading, or `aria-label`
  for sections without a visible heading.
- Use `as="div"` when this element should not introduce a new landmark region
  (e.g., a spacing wrapper inside an existing `<section>`).
- Never nest two `<section>` elements with the same accessible name.

---

## Motion Behaviour

- No animations at the component level.
- `background="muted"` → `--color-muted` animates on theme switch via
  `styles/theme.css` colour transition (200ms ease-in-out).
- Reduced motion: no impact — Section has no motion behaviour.

---

## Usage Examples

```tsx
// Standard section
<Section>
  <Container>…</Container>
</Section>

// Hero with large spacing
<Section spacing="lg">
  <Container>…</Container>
</Section>

// Alternating muted background
<Section background="muted">
  <Container>…</Container>
</Section>

// No padding (caller controls spacing)
<Section spacing="none">
  <Container>…</Container>
</Section>

// Override element — not a landmark
<Section as="div" spacing="sm">
  <Container>…</Container>
</Section>

// With accessible name
<Section aria-labelledby="projects-heading">
  <Container>
    <h2 id="projects-heading">Projects</h2>
  </Container>
</Section>
```
