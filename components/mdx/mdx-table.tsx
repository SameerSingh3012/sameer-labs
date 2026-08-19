/**
 * components/mdx/mdx-table.tsx
 *
 * Responsive table wrapper for MDX content.
 *
 * Wraps the native `<table>` element in a scrollable container so wide
 * tables remain accessible on narrow viewports without breaking the layout.
 *
 * Elements mapped in `mdx-components.tsx`:
 *   table → MdxTable
 *   thead → MdxThead
 *   tbody → MdxTbody
 *   tr    → MdxTr
 *   th    → MdxTh
 *   td    → MdxTd
 */

import type { ComponentPropsWithoutRef } from "react";

// ─── Table wrapper ────────────────────────────────────────────────────────────

/**
 * Wraps `<table>` in a horizontally scrollable container.
 * Provides accessible overflow behaviour on small screens.
 *
 * @param props - Standard `<table>` props.
 */
export function MdxTable({
  children,
  ...props
}: ComponentPropsWithoutRef<"table">) {
  return (
    <div
      className="my-6 w-full overflow-x-auto rounded-[var(--radius)] border border-[var(--color-border)]"
      role="region"
      aria-label="Data table"
    >
      <table className="w-full border-collapse text-sm" {...props}>
        {children}
      </table>
    </div>
  );
}

/**
 * Renders the `<thead>` element with a muted background.
 *
 * @param props - Standard `<thead>` props.
 */
export function MdxThead({
  children,
  ...props
}: ComponentPropsWithoutRef<"thead">) {
  return (
    <thead
      className="border-b border-[var(--color-border)] bg-[var(--color-muted)]"
      {...props}
    >
      {children}
    </thead>
  );
}

/**
 * Renders the `<tbody>` element.
 *
 * @param props - Standard `<tbody>` props.
 */
export function MdxTbody({
  children,
  ...props
}: ComponentPropsWithoutRef<"tbody">) {
  return (
    <tbody className="divide-y divide-[var(--color-border)]" {...props}>
      {children}
    </tbody>
  );
}

/**
 * Renders a `<tr>` element.
 *
 * @param props - Standard `<tr>` props.
 */
export function MdxTr({ children, ...props }: ComponentPropsWithoutRef<"tr">) {
  return (
    <tr className="transition-colors hover:bg-[var(--color-muted)]" {...props}>
      {children}
    </tr>
  );
}

/**
 * Renders a `<th>` header cell with left-aligned text and padding.
 *
 * @param props - Standard `<th>` props.
 */
export function MdxTh({ children, ...props }: ComponentPropsWithoutRef<"th">) {
  return (
    <th
      className="px-4 py-3 text-left font-semibold text-[var(--color-foreground)]"
      {...props}
    >
      {children}
    </th>
  );
}

/**
 * Renders a `<td>` data cell with consistent padding.
 *
 * @param props - Standard `<td>` props.
 */
export function MdxTd({ children, ...props }: ComponentPropsWithoutRef<"td">) {
  return (
    <td className="px-4 py-3 text-[var(--color-muted-foreground)]" {...props}>
      {children}
    </td>
  );
}
