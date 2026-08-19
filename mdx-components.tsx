/**
 * mdx-components.tsx
 *
 * Required by `@next/mdx` with `mdxRs: true` — this file MUST live at the
 * project root and export `useMDXComponents`.
 *
 * Maps every standard MDX HTML element to a styled, accessible React
 * component from `components/mdx/`. Pages that render MDX (via
 * `next-mdx-remote` or the built-in pipeline) receive these overrides
 * automatically.
 *
 * Rule: no business logic here. Each component lives in its own file.
 * @see https://nextjs.org/docs/app/building-your-application/configuring/mdx
 */

import type { MDXComponents } from "mdx/types";
import { CodeBlock } from "@/components/mdx/code-block";
import { Callout } from "@/components/mdx/callout";
import { MdxImage } from "@/components/mdx/mdx-image";
import { MdxLink } from "@/components/mdx/mdx-link";
import {
  MdxTable,
  MdxThead,
  MdxTbody,
  MdxTr,
  MdxTh,
  MdxTd,
} from "@/components/mdx/mdx-table";
import {
  PublicationCallout,
  EvidenceBlock,
  ADRCard,
  BenchmarkCard,
  EngineeringTimeline,
  ResearchNote,
} from "@/components/publication";
import {
  AstraSequenceDiagram,
  EdiOcrPipelineDiagram,
  EdiSpatialGraphDiagram,
  EdiLeaderRayDiagram,
  EdiValidationEngineDiagram,
} from "@/components/diagrams";

/**
 * Returns the MDX component map used by `@next/mdx` across the entire app.
 *
 * Passing `components` allows page-level overrides to be merged on top of
 * the global defaults (e.g., a blog layout can swap the `h1` style without
 * affecting every other MDX page).
 *
 * @param components - Optional component overrides to merge with the defaults.
 * @returns Merged MDX component map.
 */
export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    // ── Headings ──────────────────────────────────────────────────────────────
    h2: ({ children, ...props }) => (
      <h2
        className="mb-4 mt-10 scroll-mt-20 text-[clamp(1.5rem,3vw,2.25rem)] font-semibold leading-tight tracking-tight text-[var(--color-foreground)]"
        {...props}
      >
        {children}
      </h2>
    ),
    h3: ({ children, ...props }) => (
      <h3
        className="mb-3 mt-8 scroll-mt-20 text-[clamp(1.25rem,2.5vw,1.75rem)] font-semibold leading-tight tracking-tight text-[var(--color-foreground)]"
        {...props}
      >
        {children}
      </h3>
    ),
    h4: ({ children, ...props }) => (
      <h4
        className="mb-2 mt-6 scroll-mt-20 text-xl font-semibold leading-snug text-[var(--color-foreground)]"
        {...props}
      >
        {children}
      </h4>
    ),
    h5: ({ children, ...props }) => (
      <h5
        className="mb-2 mt-6 scroll-mt-20 text-lg font-semibold text-[var(--color-foreground)]"
        {...props}
      >
        {children}
      </h5>
    ),
    h6: ({ children, ...props }) => (
      <h6
        className="mb-2 mt-4 scroll-mt-20 text-base font-semibold text-[var(--color-foreground)]"
        {...props}
      >
        {children}
      </h6>
    ),

    // ── Body text ──────────────────────────────────────────────────────────────
    p: ({ children, ...props }) => (
      <p
        className="mb-5 leading-[1.75] text-[var(--color-muted-foreground)]"
        {...props}
      >
        {children}
      </p>
    ),

    // ── Inline code ────────────────────────────────────────────────────────────
    code: ({ children, ...props }) => (
      <code
        className="rounded-[var(--radius-sm)] bg-[var(--color-muted)] px-[0.35em] py-[0.15em] font-mono text-[0.875em] text-[var(--color-foreground)]"
        {...props}
      >
        {children}
      </code>
    ),

    // ── Code blocks (fenced) ───────────────────────────────────────────────────
    // `pre` wraps `code` for fenced blocks; CodeBlock handles the inner `code`.
    pre: CodeBlock,

    // ── Block elements ────────────────────────────────────────────────────────
    blockquote: Callout,

    // ── Lists ─────────────────────────────────────────────────────────────────
    ul: ({ children, ...props }) => (
      <ul
        className="mb-5 ml-6 list-disc space-y-1.5 text-[var(--color-muted-foreground)] [&>li]:leading-[1.75]"
        {...props}
      >
        {children}
      </ul>
    ),
    ol: ({ children, ...props }) => (
      <ol
        className="mb-5 ml-6 list-decimal space-y-1.5 text-[var(--color-muted-foreground)] [&>li]:leading-[1.75]"
        {...props}
      >
        {children}
      </ol>
    ),
    li: ({ children, ...props }) => (
      <li className="pl-1" {...props}>
        {children}
      </li>
    ),

    // ── Horizontal rule ───────────────────────────────────────────────────────
    hr: ({ ...props }) => (
      <hr className="my-10 border-[var(--color-border)]" {...props} />
    ),

    // ── Table ─────────────────────────────────────────────────────────────────
    table: MdxTable,
    thead: MdxThead,
    tbody: MdxTbody,
    tr: MdxTr,
    th: MdxTh,
    td: MdxTd,

    // ── Media ─────────────────────────────────────────────────────────────────
    img: MdxImage,

    // ── Links ─────────────────────────────────────────────────────────────────
    a: MdxLink,

    // ── Strong / Em ───────────────────────────────────────────────────────────
    strong: ({ children, ...props }) => (
      <strong
        className="font-semibold text-[var(--color-foreground)]"
        {...props}
      >
        {children}
      </strong>
    ),
    em: ({ children, ...props }) => (
      <em className="italic text-[var(--color-muted-foreground)]" {...props}>
        {children}
      </em>
    ),

    // ── Page-level overrides (last) ────────────────────────────────────────────
    ...components,

    // ── Publication primitives (SL-035) ───────────────────────────────────────
    // These are registered last so page-level overrides in `...components`
    // can still be overridden per-MDX-file if needed.
    PublicationCallout,
    EvidenceBlock,
    ADRCard,
    BenchmarkCard,
    EngineeringTimeline,
    ResearchNote,

    // ── Diagram System (SL-037) ────────────────────────────────────────────────
    AstraSequenceDiagram,
    EdiOcrPipelineDiagram,
    EdiSpatialGraphDiagram,
    EdiLeaderRayDiagram,
    EdiValidationEngineDiagram,
  };
}
