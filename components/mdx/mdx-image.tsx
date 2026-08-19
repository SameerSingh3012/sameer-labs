/**
 * components/mdx/mdx-image.tsx
 *
 * Image component for MDX content.
 *
 * Wraps `next/image` in a `<figure>` element and renders an optional
 * `<figcaption>` when the markdown `alt` text is provided.
 *
 * Usage in MDX:
 *   ![A descriptive caption](/images/my-image.png)
 *
 * The `alt` attribute doubles as the visible caption. Provide a meaningful
 * description — it is both the accessible alt text and the rendered caption.
 *
 * This component is mapped to the `img` element in `mdx-components.tsx`.
 *
 * NOTE: `next/image` requires explicit `width` and `height`. Because MDX
 * images come from markdown syntax and do not carry dimensions, this component
 * uses `fill` layout inside a fixed-aspect-ratio container. Authors must
 * ensure images are served at an appropriate resolution.
 */

import Image from "next/image";
import type { ComponentPropsWithoutRef } from "react";

// ─── Types ────────────────────────────────────────────────────────────────────

type ImgProps = ComponentPropsWithoutRef<"img">;

// ─── Component ────────────────────────────────────────────────────────────────

/**
 * MDX-aware image component built on `next/image`.
 *
 * Renders the image inside a `<figure>` block. When `alt` is provided and
 * non-empty, a `<figcaption>` is shown below the image.
 *
 * @param props - Standard `<img>` props forwarded from the MDX renderer.
 *   `src` and `alt` are the only required values for normal usage.
 */
export function MdxImage({ src, alt, ...props }: ImgProps) {
  if (!src) return null;

  const caption = alt && alt.trim().length > 0 ? alt : undefined;

  return (
    <figure className="my-8">
      <div className="relative w-full overflow-hidden rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-muted)]">
        {/* aspect-video wrapper keeps images at a consistent 16:9 ratio */}
        <div className="aspect-video w-full">
          <Image
            src={src as string}
            alt={alt ?? ""}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 72rem"
            {...(props as Record<string, unknown>)}
          />
        </div>
      </div>

      {caption && (
        <figcaption className="mt-2 text-center text-sm text-[var(--color-muted-foreground)]">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
