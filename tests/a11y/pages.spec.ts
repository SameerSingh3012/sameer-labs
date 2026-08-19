/**
 * tests/a11y/pages.spec.ts
 *
 * Automated accessibility quality gate testing using axe-core and Playwright (SL-039).
 *
 * Tests key static routes against WCAG 2.0 / 2.1 Level A and AA standards.
 * Fails on critical and serious accessibility violations.
 */

import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const ACCESSIBILITY_TAGS = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"];

test.describe("Accessibility Quality Gates (axe-core)", () => {
  const routes = [
    { path: "/", name: "Homepage" },
    { path: "/projects", name: "Projects Index" },
    { path: "/projects/astra", name: "Project Case Study (Astra)" },
    { path: "/research", name: "Research Platform" },
    { path: "/observatory", name: "Observatory" },
    { path: "/lab", name: "Engineering Lab Index" },
    {
      path: "/lab/atlas-design-system",
      name: "Lab Notebook (Atlas Design Token System)",
    },
    { path: "/blog", name: "Engineering Blog Index" },
    {
      path: "/blog/designing-llm-extraction-pipelines",
      name: "Blog Article (LLM Extraction Pipelines)",
    },
    { path: "/about", name: "About & Philosophy" },
    { path: "/contact", name: "Contact & Collaboration" },
  ];

  for (const { path, name } of routes) {
    test(`${name} (${path}) meets WCAG Level A & AA standards without critical/serious violations`, async ({
      page,
    }) => {
      await page.goto(path);
      await page.waitForLoadState("networkidle");
      await expect(page.locator("h1")).toBeVisible();

      const scanResults = await new AxeBuilder({ page })
        .withTags(ACCESSIBILITY_TAGS)
        .analyze();

      // Enforce zero critical or serious WCAG violations
      const severeViolations = scanResults.violations.filter(
        (v) => v.impact === "critical" || v.impact === "serious",
      );

      expect(
        severeViolations,
        `Found ${severeViolations.length} severe accessibility violation(s) on ${path}:\n` +
          severeViolations
            .map(
              (v) =>
                `[${v.impact?.toUpperCase()}] ${v.id}: ${v.description} (${v.helpUrl})\nAffected nodes:\n` +
                v.nodes
                  .map((n) => `  - ${n.target.join(" ")} (${n.failureSummary})`)
                  .join("\n"),
            )
            .join("\n\n"),
      ).toEqual([]);
    });
  }
});
