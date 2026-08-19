/**
 * lib/content/__tests__/blog.test.ts
 *
 * Unit tests for the Technical Writing & Engineering Blog DAL (SL-044).
 * Tests: getAllPosts(), getPostBySlug(), Zod frontmatter validation, reading time estimation.
 */

import { describe, it, expect } from "vitest";
import { getAllPosts, getPostBySlug } from "@/lib/content/repository";
import { estimateReadingTime } from "@/lib/utils";

describe("Technical Writing & Blog DAL", () => {
  it("retrieves all published blog posts sorted by date descending", async () => {
    const posts = await getAllPosts();

    expect(posts.length).toBeGreaterThanOrEqual(3);

    for (const post of posts) {
      expect(post.frontmatter.slug).toBeDefined();
      expect(post.frontmatter.title).toBeDefined();
      expect(post.frontmatter.description).toBeDefined();
      expect(post.frontmatter.publishedAt).toMatch(/^\d{4}-\d{2}-\d{2}/);
      expect(Array.isArray(post.frontmatter.tags)).toBe(true);
      expect(post.body).toBeDefined();
      expect(post.body.length).toBeGreaterThan(50);
    }

    // Verify date sorting descending
    for (let i = 0; i < posts.length - 1; i++) {
      const currentDate = new Date(posts[i].frontmatter.publishedAt).getTime();
      const nextDate = new Date(posts[i + 1].frontmatter.publishedAt).getTime();
      expect(currentDate).toBeGreaterThanOrEqual(nextDate);
    }
  });

  it("retrieves a single blog post by slug correctly", () => {
    const post = getPostBySlug("designing-llm-extraction-pipelines");

    expect(post).toBeDefined();
    expect(post?.frontmatter.title).toContain(
      "Designing Deterministic LLM Extraction",
    );
    expect(post?.frontmatter.lifecycleStage).toBe("engineer");
    expect(post?.frontmatter.relatedSystems).toContain(
      "engineering-drawing-intelligence",
    );
    expect(post?.frontmatter.relatedResearch).toContain("document-uncertainty");
  });

  it("returns null for non-existent post slug", () => {
    const post = getPostBySlug("non-existent-blog-post");
    expect(post).toBeNull();
  });

  it("calculates positive reading time accurately", () => {
    const post = getPostBySlug("designing-llm-extraction-pipelines");
    expect(post).toBeDefined();

    const readingTime = estimateReadingTime(post!.body);
    expect(typeof readingTime).toBe("number");
    expect(readingTime).toBeGreaterThanOrEqual(1);
  });
});
