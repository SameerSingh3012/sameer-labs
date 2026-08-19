/**
 * components/blog/blog-post-header.tsx
 *
 * Publication header component for individual technical articles (/blog/[slug]).
 *
 * Server Component.
 */

import Link from "next/link";
import type { BlogFrontmatter, ResearchLifecycleStage } from "@/types";
import { formatDate } from "@/lib/utils";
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

interface BlogPostHeaderProps {
  frontmatter: BlogFrontmatter;
  readingTime: number;
}

export function BlogPostHeader({
  frontmatter,
  readingTime,
}: BlogPostHeaderProps) {
  const {
    slug,
    title,
    description,
    publishedAt,
    updatedAt,
    tags,
    lifecycleStage,
  } = frontmatter;

  return (
    <header className="mb-8 border-b border-[var(--color-border)] pb-8">
      {/* Breadcrumb / Back Link */}
      <div className="mb-4 flex items-center gap-2 font-mono text-xs text-[var(--color-muted-foreground)]">
        <Link
          href="/blog"
          className="hover:text-[var(--color-foreground)] focus:outline-none focus-visible:underline"
        >
          ← Technical Writing
        </Link>
        <span>/</span>
        <span className="text-[var(--color-foreground)]">{slug}</span>
      </div>

      {/* Meta Bar */}
      <div className="mb-4 flex flex-wrap items-center gap-3 font-mono text-xs text-[var(--color-muted-foreground)]">
        <time dateTime={publishedAt}>
          Published:{" "}
          {formatDate(publishedAt, {
            year: "numeric",
            month: "short",
            day: "numeric",
          })}
        </time>

        {updatedAt && (
          <>
            <span>·</span>
            <time dateTime={updatedAt}>
              Updated:{" "}
              {formatDate(updatedAt, {
                year: "numeric",
                month: "short",
                day: "numeric",
              })}
            </time>
          </>
        )}

        <span>·</span>
        <span>{readingTime} min read</span>

        {lifecycleStage && (
          <>
            <span>·</span>
            <Badge
              variant={STAGE_BADGE_VARIANTS[lifecycleStage]}
              className="font-mono text-[9px] uppercase tracking-wider"
            >
              {lifecycleStage}
            </Badge>
          </>
        )}
      </div>

      {/* Title */}
      <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[var(--color-foreground)]">
        {title}
      </h1>

      {/* Abstract */}
      <p className="mt-4 text-base sm:text-lg leading-relaxed text-[var(--color-muted-foreground)]">
        {description}
      </p>

      {/* Tags */}
      {tags.length > 0 && (
        <div className="mt-6 flex flex-wrap gap-1.5">
          {tags.map((tag) => (
            <Link key={tag} href={`/blog?tag=${encodeURIComponent(tag)}`}>
              <Badge
                variant="muted"
                className="font-mono text-xs hover:border-[var(--color-foreground)]"
              >
                #{tag}
              </Badge>
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
