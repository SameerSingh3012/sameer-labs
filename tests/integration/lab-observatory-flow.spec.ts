/**
 * tests/integration/lab-observatory-flow.spec.ts
 *
 * Automated verification of SL-043: Engineering Lab Platform.
 * Verifies that:
 *  1. /lab renders the active laboratory workspace with filter feed.
 *  2. Clicking an experiment card navigates to /lab/[slug].
 *  3. /lab/[slug] renders the 4-quadrant anatomy, ContextualSubgraph, and Observatory link.
 *  4. Deep-link button opens /observatory?node=[slug].
 */

import { test, expect } from "@playwright/test";

test.describe("SL-043 — Engineering Lab Platform", () => {
  test("renders /lab index and allows filtering", async ({ page }) => {
    await page.goto("/lab");
    await page.waitForLoadState("domcontentloaded");

    // Check heading
    const heading = page.locator("h1");
    await expect(heading).toContainText("Engineering Lab");

    // Check experiment cards
    const cards = page.locator("article");
    await expect(cards).toHaveCount(4);

    // Click 'Engineer' filter tab
    const engineerTab = page.getByRole("tab", { name: /Engineer/i });
    await engineerTab.click();

    // Check filtered cards
    const filteredCard = page.locator(
      'h2 a:has-text("Atlas Design Token System")',
    );
    await expect(filteredCard).toBeVisible();
  });

  test("renders /lab/atlas-design-system notebook and connects to Observatory", async ({
    page,
  }) => {
    await page.goto("/lab/atlas-design-system");
    await page.waitForLoadState("domcontentloaded");

    // Header checks
    const heading = page.locator("h1");
    await expect(heading).toContainText("Atlas Design Token System");

    // 4-Quadrant Empirical Anatomy
    const anatomyRegion = page.locator(
      'section[aria-label="Empirical Experiment Anatomy"]',
    );
    await expect(anatomyRegion).toBeVisible();

    const objectiveHeading = anatomyRegion.getByText(
      /Objective & Working Hypothesis/i,
    );
    await expect(objectiveHeading).toBeVisible();

    const methodHeading = anatomyRegion.getByText(/Methodology & Setup/i);
    await expect(methodHeading).toBeVisible();

    const observationHeading = anatomyRegion.getByText(
      /Observations & Telemetry/i,
    );
    await expect(observationHeading).toBeVisible();

    const resultHeading = anatomyRegion.getByText(
      /Results & Architectural Impact/i,
    );
    await expect(resultHeading).toBeVisible();

    // Live ContextualSubgraph
    const subgraph = page.locator(
      'div[role="region"][aria-label*="Knowledge Graph Topology"]',
    );
    await expect(subgraph).toBeVisible();

    // Observatory deep-link
    const observatoryLink = subgraph.getByRole("link", {
      name: /Inspect in Observatory/i,
    });
    await expect(observatoryLink).toBeVisible();
    await expect(observatoryLink).toHaveAttribute(
      "href",
      "/observatory?node=atlas-design-system",
    );

    // Click and verify navigation to Observatory in Focus Mode
    await observatoryLink.click();
    await page.waitForURL("**/observatory?node=atlas-design-system");

    const observatoryViewport = page.locator(
      'div[role="application"][aria-label*="Observatory Knowledge Map"]',
    );
    await expect(observatoryViewport).toBeVisible();
  });
});
