/**
 * components/project/gallery-section.tsx
 *
 * Renders a grid of project screenshots and diagrams.
 *
 * Sourced from `ProjectFrontmatter.screenshots[]`.
 * Renders nothing when the array is absent or empty.
 *
 * Uses `next/image` with explicit dimensions from frontmatter.
 * Each image is wrapped in a `<figure>` with a `<figcaption>` derived
 * from the `alt` text — consistent with the `MdxImage` convention.
 *
 * Server Component — no client JS required.
 */

import Image from "next/image";
import type { ProjectScreenshot } from "@/types";
import { cn } from "@/lib/utils";

// ─── Types ────────────────────────────────────────────────────────────────────

interface GallerySectionProps {
  screenshots: ProjectScreenshot[];
  className?: string;
}

// ─── Component ────────────────────────────────────────────────────────────────

/**
 * Renders a responsive image gallery for project screenshots and diagrams.
 *
 * Single screenshot: renders full-width.
 * Multiple screenshots: 1-column mobile, 2-column from `sm` upward.
 *
 * @param props.screenshots - Screenshot entries from `ProjectFrontmatter.screenshots`.
 * @param props.className   - Optional additional class names.
 */
export function GallerySection({
  screenshots,
  className,
}: GallerySectionProps) {
  if (screenshots.length === 0) return null;

  return (
    <section
      aria-labelledby="gallery-heading"
      className={cn("mt-12", className)}
    >
      <h2
        id="gallery-heading"
        className="mb-6 text-xs font-mono font-medium uppercase tracking-widest text-[var(--color-muted-foreground)]"
      >
        Screenshots
      </h2>

      <ul
        className={cn(
          "grid gap-4",
          screenshots.length === 1
            ? "grid-cols-1"
            : "grid-cols-1 sm:grid-cols-2",
        )}
        aria-label="Project screenshots"
      >
        {screenshots.map((shot) => (
          <li key={shot.src}>
            <figure className="overflow-hidden rounded-[var(--radius-lg)] border border-[var(--color-border)]">
              <Image
                src={shot.src}
                alt={shot.alt}
                width={shot.width}
                height={shot.height}
                className="w-full object-cover"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 600px"
              />
              <figcaption className="border-t border-[var(--color-border)] bg-[var(--color-muted)] px-4 py-2.5 text-xs text-[var(--color-muted-foreground)]">
                {shot.alt}
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  );
}
