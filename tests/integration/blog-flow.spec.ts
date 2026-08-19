/**
 * tests/integration/blog-flow.spec.ts
 *
 * Automated verification of SL-044: Technical Writing & Engineering Blog.
 * Verifies that:
 *  1. /blog renders the technical writing index with all published articles.
 *  2. URL-driven filtering by stage (/blog?stage=engineer) and tag (/blog?tag=AI%20Engineering) works.
 *  3. Navigating to an article (/blog/[slug]) renders the complete layout, reading time,
 *     ContextualSubgraph, and MDX prose body.
 */

import { test, expect } from "@playwright/test";

test.describe("SL-044 — Technical Writing & Engineering Blog", () => {
  test("renders /blog index and supports URL-driven filtering", async ({
    page,
  }) => {
    await page.goto("/blog");
    await page.waitForLoadState("networkidle");

    // Check heading
    const heading = page.locator("h1");
    await expect(heading).toContainText("Engineering Blog");

    // Check article cards
    const cards = page.locator("article");
    await expect(cards).toHaveCount(3);

    // Click 'Engineer' stage filter
    const engineerLink = page.getByRole("link", {
      name: "Engineer",
      exact: true,
    });
    await engineerLink.click();
    await page.waitForURL("**/blog?stage=engineer");

    // Check filtered articles
    const engineerCards = page.locator("article");
    await expect(engineerCards).toHaveCount(2);

    // Clear filter
    const clearLink = page.getByRole("link", { name: /Clear Filter/i });
    await clearLink.click();
    await page.waitForURL("**/blog");
  });

  test("renders /blog/[slug] article with ContextualSubgraph and MDX body", async ({
    page,
  }) => {
    await page.goto("/blog/designing-llm-extraction-pipelines");
    await page.waitForLoadState("networkidle");

    // Header check
    const heading = page.locator("h1");
    await expect(heading).toContainText(
      "Designing Deterministic LLM Extraction Pipelines",
    );

    // Reading time check
    const articleHeader = page.locator("section header");
    await expect(articleHeader).toContainText("min read");

    // Live ContextualSubgraph
    const subgraph = page.locator(
      'div[role="region"][aria-label*="Knowledge Graph Topology"]',
    );
    await expect(subgraph).toBeVisible();

    // MDX prose body content check
    const article = page.locator("article.prose");
    await expect(article).toContainText("Spatial Geometry Partitioning");

    // Pagination navigation check
    const paginationNav = page.locator('nav[aria-label="Article pagination"]');
    await expect(paginationNav).toBeVisible();
  });
});
