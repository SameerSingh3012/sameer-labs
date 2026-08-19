/**
 * components/blog/blog-post-card.tsx
 *
 * Article preview card component for the /blog index feed.
 *
 * Server Component.
 */

import Link from "next/link";
import type { ParsedContent } from "@/lib/content/parser";
import type { BlogFrontmatter, ResearchLifecycleStage } from "@/types";
import { formatDate, estimateReadingTime } from "@/lib/utils";
import { Badge } from "@/components/core/badge";

const STAGE_BADGE_VARIANTS: Record<
  ResearchLifecycleStage,
  "default" | "secondary" | "outline" | "muted"
> = {
  observe: "outline",
  question: "secondary",
  experiment: "default",
  discover: "secondary",
  engineer: "default",
  evolve: "muted",
};

interface BlogPostCardProps {
  post: ParsedContent<BlogFrontmatter>;
}

export function BlogPostCard({ post }: BlogPostCardProps) {
  const { frontmatter, body } = post;
  const {
    slug,
    title,
    description,
    publishedAt,
    tags,
    lifecycleStage,
    featured,
  } = frontmatter;
  const readingTime = estimateReadingTime(body);

  return (
    <article
      aria-labelledby={`blog-post-${slug}`}
      className="group flex flex-col justify-between rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-card)] p-6 sm:p-7 shadow-sm transition-all duration-200 hover:border-[var(--color-foreground)] hover:shadow-md"
    >
      <div>
        {/* Meta Header */}
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-[var(--color-border)] pb-3 font-mono text-xs text-[var(--color-muted-foreground)]">
          <div className="flex items-center gap-2">
            <time dateTime={publishedAt}>
              {formatDate(publishedAt, {
                year: "numeric",
                month: "short",
                day: "numeric",
              })}
            </time>
            <span>·</span>
            <span>{readingTime} min read</span>
          </div>

          <div className="flex items-center gap-2">
            {featured && (
              <Badge
                variant="default"
                className="font-mono text-[9px] uppercase"
              >
                Featured
              </Badge>
            )}
            {lifecycleStage && (
              <Badge
                variant={STAGE_BADGE_VARIANTS[lifecycleStage]}
                className="font-mono text-[9px] uppercase"
              >
                {lifecycleStage}
              </Badge>
            )}
          </div>
        </div>

        {/* Title */}
        <h2
          id={`blog-post-${slug}`}
          className="text-xl font-bold tracking-tight text-[var(--color-foreground)] transition-colors group-hover:text-[var(--color-primary)]"
        >
          <Link
            href={`/blog/${slug}`}
            className="focus:outline-none focus-visible:underline"
          >
            {title}
          </Link>
        </h2>

        {/* Excerpt */}
        <p className="mt-2.5 text-sm leading-relaxed text-[var(--color-muted-foreground)] line-clamp-3">
          {description}
        </p>
      </div>

      {/* Footer / Tags & Read Link */}
      <div className="mt-6 border-t border-[var(--color-border)] pt-4">
        <div className="mb-3 flex flex-wrap gap-1.5">
          {tags.map((tag) => (
            <Link
              key={tag}
              href={`/blog?tag=${encodeURIComponent(tag)}`}
              className="focus:outline-none focus-visible:underline"
            >
              <Badge
                variant="muted"
                className="font-mono text-[10px] hover:border-[var(--color-foreground)]"
              >
                #{tag}
              </Badge>
            </Link>
          ))}
        </div>

        <div className="flex items-center justify-between pt-1 font-mono text-xs">
          <Link
            href={`/blog/${slug}`}
            className="font-semibold text-[var(--color-foreground)] group-hover:text-[var(--color-primary)] focus:outline-none focus-visible:underline"
          >
            Read Article →
          </Link>
        </div>
      </div>
    </article>
  );
}
