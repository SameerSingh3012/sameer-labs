/**
 * tests/integration/project-observatory-flow.spec.ts
 *
 * Automated verification of SL-042: Project Case Study Topology Integration.
 * Verifies that:
 *  1. /projects/astra renders the ContextualSubgraph with "Inspect in Observatory".
 *  2. Clicking "Inspect in Observatory" navigates to /observatory?node=astra.
 *  3. /projects/pdf-extraction-tool handles unindexed gracefully (no crash).
 */

import { test, expect } from "@playwright/test";

test.describe("SL-042 — Project Case Study Topology Integration", () => {
  test("renders ContextualSubgraph on /projects/astra and links to Observatory", async ({
    page,
  }) => {
    await page.goto("/projects/astra");
    await page.waitForLoadState("domcontentloaded");

    // Check ContextualSubgraph presence
    const subgraphRegion = page.locator(
      'div[role="region"][aria-label*="Knowledge Graph Topology for Astra"]',
    );
    await expect(subgraphRegion).toBeVisible();

    // Check 'Inspect in Observatory' link
    const observatoryLink = subgraphRegion.getByRole("link", {
      name: /Inspect in Observatory/i,
    });
    await expect(observatoryLink).toBeVisible();
    await expect(observatoryLink).toHaveAttribute(
      "href",
      "/observatory?node=astra",
    );

    // Click and verify navigation
    await observatoryLink.click();
    await page.waitForURL("**/observatory?node=astra");

    // Verify Observatory viewport rendered
    const observatoryViewport = page.locator(
      'div[role="application"][aria-label*="Observatory Knowledge Map"]',
    );
    await expect(observatoryViewport).toBeVisible();

    // Verify Astra node inspector drawer is active
    const drawer = page.locator(
      'aside[aria-label*="Node Inspection Panel for Astra"]',
    );
    await expect(drawer).toBeVisible();
  });

  test("handles unindexed project /projects/pdf-extraction-tool gracefully without rendering broken subgraph", async ({
    page,
  }) => {
    await page.goto("/projects/pdf-extraction-tool");
    await page.waitForLoadState("domcontentloaded");

    // Header and content render normally
    const heading = page.locator("h1");
    await expect(heading).toContainText("PDF Extraction Tool");

    // ContextualSubgraph correctly suppresses rendering (returns null)
    const subgraphRegion = page.locator(
      'div[role="region"][aria-label*="Knowledge Graph Topology"]',
    );
    await expect(subgraphRegion).toHaveCount(0);
  });
});
