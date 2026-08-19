/**
 * app/blog/page.tsx
 *
 * Technical Writing & Engineering Blog Index Route (/blog).
 *
 * Async Server Component.
 * Supports URL-driven filtering via searchParams (?tag=... or ?stage=...)
 * with 100% server-rendered HTML.
 */

import type { Metadata } from "next";
import { buildMetadata } from "@/lib/metadata";
import { getAllPosts } from "@/lib/content/repository";
import { Section } from "@/components/core/section";
import { Container } from "@/components/core/container";
import { BlogHero } from "@/components/blog/blog-hero";
import { BlogFilterBar } from "@/components/blog/blog-filter-bar";
import { BlogPostCard } from "@/components/blog/blog-post-card";

// ─── Metadata ─────────────────────────────────────────────────────────────────

export const metadata: Metadata = buildMetadata({
  title: "Engineering Blog — Technical Writing & System Insights — Sameer Labs",
  description:
    "In-depth technical write-ups, architectural trade-off analyses, and engineering explorations across AI systems, data infrastructure, and platform design.",
  path: "/blog",
});

// ─── Page Component ───────────────────────────────────────────────────────────

interface BlogPageProps {
  searchParams: Promise<{
    tag?: string;
    stage?: string;
  }>;
}

export default async function BlogPage({ searchParams }: BlogPageProps) {
  const { tag, stage } = await searchParams;
  const allPosts = await getAllPosts();
  const publishedPosts = allPosts.filter((p) => !p.frontmatter.draft);

  // Extract all unique tags across published posts
  const availableTags = Array.from(
    new Set(publishedPosts.flatMap((p) => p.frontmatter.tags)),
  ).sort((a, b) => a.localeCompare(b));

  // URL-driven server-side filtering
  const filteredPosts = publishedPosts.filter((post) => {
    if (tag) {
      const matchTag = post.frontmatter.tags.some(
        (t) => t.toLowerCase() === tag.toLowerCase(),
      );
      if (!matchTag) return false;
    }

    if (stage) {
      const matchStage =
        post.frontmatter.lifecycleStage?.toLowerCase() === stage.toLowerCase();
      if (!matchStage) return false;
    }

    return true;
  });

  const activeFilter = tag
    ? { type: "tag" as const, value: tag }
    : stage
      ? { type: "stage" as const, value: stage }
      : undefined;

  return (
    <Section spacing="default" className="env-clean">
      <Container size="default">
        {/* Blog Header */}
        <BlogHero
          totalCount={publishedPosts.length}
          activeFilter={activeFilter}
        />

        {/* Server-Side URL Filter Bar */}
        <BlogFilterBar
          availableTags={availableTags}
          currentTag={tag}
          currentStage={stage}
        />

        {/* Article Grid */}
        {filteredPosts.length === 0 ? (
          <div className="rounded-[var(--radius-md)] border border-dashed border-[var(--color-border)] p-12 text-center">
            <p className="font-mono text-sm text-[var(--color-muted-foreground)]">
              No technical articles found matching the active filter.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredPosts.map((post) => (
              <BlogPostCard key={post.frontmatter.slug} post={post} />
            ))}
          </div>
        )}
      </Container>
    </Section>
  );
}
