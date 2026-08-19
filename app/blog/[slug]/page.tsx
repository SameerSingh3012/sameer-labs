/**
 * app/blog/[slug]/page.tsx
 *
 * Technical Article Publication Route (/blog/[slug]).
 *
 * Async Server Component.
 * Implements SSG via generateStaticParams and renders the long-form
 * reading layout with MDX compilation and live ContextualSubgraph.
 */

import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getAllPosts, getPostBySlug } from "@/lib/content/repository";
import { compileMDX } from "@/lib/content/mdx";
import { buildMetadata } from "@/lib/metadata";
import { estimateReadingTime } from "@/lib/utils";
import { Section } from "@/components/core/section";
import { Container } from "@/components/core/container";
import { BlogPostHeader } from "@/components/blog/blog-post-header";
import { BlogNavigation } from "@/components/blog/blog-navigation";
import { ContextualSubgraph } from "@/components/knowledge-graph/contextual-subgraph";

// ─── Static Params ────────────────────────────────────────────────────────────

export async function generateStaticParams() {
  const posts = await getAllPosts();
  return posts
    .filter((p) => !p.frontmatter.draft)
    .map((p) => ({
      slug: p.frontmatter.slug,
    }));
}

// ─── Metadata ─────────────────────────────────────────────────────────────────

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post || post.frontmatter.draft) {
    return buildMetadata({
      title: "Article Not Found",
      noIndex: true,
    });
  }

  const { title, description, coverImage, slug: postSlug } = post.frontmatter;

  return buildMetadata({
    title,
    description,
    path: `/blog/${postSlug}`,
    ogImage: coverImage?.src,
  });
}

// ─── Page Component ───────────────────────────────────────────────────────────

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post || post.frontmatter.draft) {
    notFound();
  }

  const { frontmatter, body } = post;
  const allPosts = (await getAllPosts()).filter((p) => !p.frontmatter.draft);
  const readingTime = estimateReadingTime(body);
  const { Content } = await compileMDX(body);

  return (
    <Section spacing="default" className="env-clean">
      <Container size="narrow">
        {/* Article Publication Header */}
        <BlogPostHeader frontmatter={frontmatter} readingTime={readingTime} />

        {/* Live Relational Topology Subgraph */}
        <ContextualSubgraph entityId={slug} title="Related Platform Topology" />

        {/* Long-Form MDX Prose Body */}
        <article className="prose prose-neutral dark:prose-invert max-w-none text-base leading-relaxed">
          <Content />
        </article>

        {/* Pagination Traversal */}
        <BlogNavigation posts={allPosts} currentSlug={slug} />
      </Container>
    </Section>
  );
}
