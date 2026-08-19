/**
 * components/blog/blog-navigation.tsx
 *
 * Traversal pagination links between consecutive blog articles (/blog/[slug]).
 *
 * Server Component.
 */

import Link from "next/link";
import type { ParsedContent } from "@/lib/content/parser";
import type { BlogFrontmatter } from "@/types";

interface BlogNavigationProps {
  posts: ParsedContent<BlogFrontmatter>[];
  currentSlug: string;
}

export function BlogNavigation({ posts, currentSlug }: BlogNavigationProps) {
  const currentIndex = posts.findIndex(
    (p) => p.frontmatter.slug === currentSlug,
  );

  if (currentIndex === -1) return null;

  // posts are sorted by publishedAt descending, so:
  // prev = older post (currentIndex + 1)
  // next = newer post (currentIndex - 1)
  const nextPost = currentIndex > 0 ? posts[currentIndex - 1] : null;
  const prevPost =
    currentIndex < posts.length - 1 ? posts[currentIndex + 1] : null;

  return (
    <nav
      aria-label="Article pagination"
      className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--color-border)] pt-8"
    >
      {prevPost ? (
        <Link
          href={`/blog/${prevPost.frontmatter.slug}`}
          className="group flex flex-col gap-1 rounded-[var(--radius-sm)] p-2 transition-colors hover:bg-[var(--color-muted)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
        >
          <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--color-muted-foreground)]">
            ← Older Article
          </span>
          <span className="text-sm font-semibold text-[var(--color-foreground)] group-hover:text-[var(--color-primary)]">
            {prevPost.frontmatter.title}
          </span>
        </Link>
      ) : (
        <div />
      )}

      {nextPost ? (
        <Link
          href={`/blog/${nextPost.frontmatter.slug}`}
          className="group flex flex-col gap-1 text-right rounded-[var(--radius-sm)] p-2 transition-colors hover:bg-[var(--color-muted)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
        >
          <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--color-muted-foreground)]">
            Newer Article →
          </span>
          <span className="text-sm font-semibold text-[var(--color-foreground)] group-hover:text-[var(--color-primary)]">
            {nextPost.frontmatter.title}
          </span>
        </Link>
      ) : (
        <div />
      )}
    </nav>
  );
}
