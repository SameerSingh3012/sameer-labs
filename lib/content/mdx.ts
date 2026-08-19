/**
 * lib/content/mdx.ts
 *
 * Server-side utilities for compiling and rendering MDX body strings.
 *
 * The repository layer (`repository.ts`) returns a `ParsedContent<T>` where
 * `body` is a raw MDX string (frontmatter already stripped by gray-matter).
 * This module transforms that raw string into a React Server Component–
 * compatible structure using `@mdx-js/mdx`.
 *
 * Architecture position:
 *   filesystem.ts
 *       ↓
 *   parser.ts
 *       ↓
 *   repository.ts   ← returns ParsedContent<T> with raw `body`
 *       ↓
 *   mdx.ts          ← THIS FILE: compiles body → renderable JSX source
 *       ↓
 *   Page RSC        ← evaluates compiled source, passes useMDXComponents
 *
 * This module runs exclusively on the server. It must never be imported into
 * Client Components.
 *
 * Implementation note:
 *   `@next/mdx` with `mdxRs: true` handles MDX *files* (`.mdx` page routes).
 *   For MDX *strings* from the content pipeline (arbitrary body strings stored
 *   in the content directory), we use `@mdx-js/mdx` directly to compile the
 *   string to a JavaScript module string, then evaluate it with React's
 *   `run` helper and the project's `useMDXComponents`.
 */

import { compile, run } from "@mdx-js/mdx";
import * as runtime from "react/jsx-runtime";
import type { MDXComponents } from "mdx/types";
import type { FC } from "react";
import { useMDXComponents } from "@/mdx-components";

// ─── Types ────────────────────────────────────────────────────────────────────

/**
 * The result of compiling an MDX body string.
 * `Content` is a React component ready to be rendered in a Server Component.
 */
export interface CompiledMDX {
  /** The compiled MDX as a renderable React component. */
  Content: FC<{ components?: MDXComponents }>;
}

// ─── Compiler options ─────────────────────────────────────────────────────────

/**
 * Shared compile options.
 * `outputFormat: "function-body"` is required by `run()` to evaluate the
 * compiled output without a full module system.
 */
const COMPILE_OPTIONS = {
  outputFormat: "function-body",
  development: process.env.NODE_ENV === "development",
} as const;

// ─── Public API ───────────────────────────────────────────────────────────────

/**
 * Compiles a raw MDX body string into a renderable React component.
 *
 * The returned `Content` component accepts an optional `components` prop
 * for page-level overrides, which are merged on top of the global
 * `useMDXComponents` defaults defined in `mdx-components.tsx`.
 *
 * @param body - The raw MDX string (frontmatter already stripped).
 * @returns A `CompiledMDX` object containing the `Content` component.
 *
 * @throws {Error} When MDX compilation fails (syntax error in content).
 *   The error message includes the MDX parse error from `@mdx-js/mdx`.
 *
 * @example
 * ```ts
 * const post = getPostBySlug("my-post");
 * if (!post) notFound();
 *
 * const { Content } = await compileMDX(post.body);
 * // In your RSC:
 * return <Content />;
 * ```
 */
export async function compileMDX(body: string): Promise<CompiledMDX> {
  let compiled: Awaited<ReturnType<typeof compile>>;

  try {
    compiled = await compile(body, COMPILE_OPTIONS);
  } catch (error) {
    throw new Error(
      `MDX compilation failed: ${error instanceof Error ? error.message : String(error)}`,
    );
  }

  // `run` evaluates the compiled function-body string in the React JSX runtime.
  // It returns an object with a `default` export which is the MDX component.
  const { default: MdxContent } = await run(compiled, {
    ...(runtime as Parameters<typeof run>[1]),
    baseUrl: import.meta.url,
  });

  /**
   * Wrap the raw MDX default export so page-level `components` overrides are
   * merged with the global `useMDXComponents` map before rendering.
   */
  const Content: FC<{ components?: MDXComponents }> = ({
    components: pageComponents = {},
  }) => {
    const mergedComponents = useMDXComponents(pageComponents);
    return MdxContent({ components: mergedComponents });
  };

  return { Content };
}

/**
 * Validates that an MDX body string is parseable without evaluating it.
 *
 * Useful for build-time content validation scripts where you want to catch
 * MDX syntax errors early without paying the full compilation cost.
 *
 * @param body  - The raw MDX string to validate.
 * @param slug  - The content slug, used in the error message for context.
 * @returns `true` if the MDX is valid; throws otherwise.
 *
 * @throws {Error} When the MDX contains a syntax error.
 */
export async function validateMDX(body: string, slug: string): Promise<true> {
  try {
    await compile(body, COMPILE_OPTIONS);
    return true;
  } catch (error) {
    throw new Error(
      `MDX validation failed for slug "${slug}": ${
        error instanceof Error ? error.message : String(error)
      }`,
    );
  }
}
