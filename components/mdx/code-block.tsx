/**
 * components/mdx/code-block.tsx
 *
 * Async Server Component — syntax-highlighted code block.
 *
 * Uses Shiki to highlight code at build/request time on the server.
 * No client-side JavaScript is needed for the highlighting itself.
 * The copy-to-clipboard interaction is delegated to `CopyButton` (Client).
 *
 * Shiki bundles only the languages and themes that are explicitly requested,
 * keeping the server bundle lean. The theme respects the project's
 * light/dark token system via CSS variables.
 *
 * This component is mapped to the `pre` element in `mdx-components.tsx`
 * because MDX wraps fenced code blocks as `<pre><code>`.
 */

import { codeToHtml } from "shiki";
import type { ComponentPropsWithoutRef } from "react";
import { CopyButton } from "./copy-button";

// ─── Constants ────────────────────────────────────────────────────────────────

/**
 * Shiki theme used for syntax highlighting.
 * `github-dark` is a widely recognised dark theme with good contrast.
 * A dual-theme approach (light/dark) can be added later when the design
 * calls for it by switching to `codeToHast` with `themes` option.
 */
const SHIKI_THEME = "github-dark" as const;

/**
 * Languages that Shiki loads eagerly.
 * Only used as a fallback — Shiki will auto-detect most languages.
 * Keep this list minimal; Shiki's language registry is comprehensive.
 */
const DEFAULT_LANGUAGE = "plaintext" as const;

// ─── Types ────────────────────────────────────────────────────────────────────

type PreProps = ComponentPropsWithoutRef<"pre">;

/** Props accepted by the inner `<code>` child from MDX. */
interface CodeChild {
  props?: {
    className?: string;
    children?: string;
  };
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

/**
 * Extracts the language identifier from a MDX code fence class name.
 * MDX produces `className="language-typescript"` on the `<code>` element.
 *
 * @param className - The class name string from the `<code>` child.
 * @returns The language id (e.g., "typescript") or the default fallback.
 */
function extractLanguage(className?: string): string {
  if (!className) return DEFAULT_LANGUAGE;
  const match = /language-(\w+)/.exec(className);
  return match?.[1] ?? DEFAULT_LANGUAGE;
}

/**
 * Extracts the raw code string from the MDX-rendered `<pre><code>` structure.
 *
 * @param children - The `children` prop of the `<pre>` element.
 * @returns Tuple of [rawCode, language].
 */
function extractCodeAndLanguage(
  children: PreProps["children"],
): [string, string] {
  const child = children as CodeChild;
  const code = child?.props?.children?.trimEnd() ?? "";
  const lang = extractLanguage(child?.props?.className);
  return [code, lang];
}

// ─── Component ────────────────────────────────────────────────────────────────

/**
 * Async Server Component that renders a syntax-highlighted code block.
 *
 * Shiki processes the code server-side — no highlighting JavaScript is
 * shipped to the browser. The copy button is the only interactive element
 * and is rendered as a separate Client Component (`CopyButton`).
 *
 * @param props - Standard `<pre>` props; `children` must be the MDX `<code>`.
 */
export async function CodeBlock({ children, ...props }: PreProps) {
  const [code, language] = extractCodeAndLanguage(children);

  let highlightedHtml: string;

  try {
    highlightedHtml = await codeToHtml(code, {
      lang: language,
      theme: SHIKI_THEME,
    });
  } catch {
    // Graceful fallback: if Shiki can't highlight (unknown language, etc.),
    // render a plain <pre><code> block rather than crashing the page.
    return (
      <div className="relative my-6">
        <pre
          className="overflow-x-auto rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-card)] p-4 text-sm leading-relaxed text-[var(--color-foreground)]"
          {...props}
        >
          <code>{code}</code>
        </pre>
        <CopyButton code={code} />
      </div>
    );
  }

  return (
    <div className="group relative my-6">
      {/* Language badge */}
      {language !== DEFAULT_LANGUAGE && (
        <span
          aria-hidden="true"
          className={[
            "absolute left-4 top-0 -translate-y-1/2",
            "rounded-[var(--radius-sm)] px-2 py-0.5",
            "text-[10px] font-mono font-medium uppercase tracking-wider",
            "border border-[var(--color-border)]",
            "bg-[var(--color-card)] text-[var(--color-muted-foreground)]",
          ].join(" ")}
        >
          {language}
        </span>
      )}

      {/* Highlighted HTML from Shiki — safe: Shiki generates escaped output */}
      <div
        className={[
          "overflow-hidden rounded-[var(--radius-lg)]",
          "[&>pre]:overflow-x-auto [&>pre]:p-5 [&>pre]:text-sm [&>pre]:leading-relaxed",
          "[&>pre]:font-mono [&>pre_code]:!bg-transparent",
        ].join(" ")}
        dangerouslySetInnerHTML={{ __html: highlightedHtml }}
      />

      <CopyButton code={code} />
    </div>
  );
}
