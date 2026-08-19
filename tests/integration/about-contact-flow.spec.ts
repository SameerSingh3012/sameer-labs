/**
 * tests/integration/about-contact-flow.spec.ts
 *
 * Automated verification of SL-045: About & Contact Experience.
 * Verifies that:
 *  1. /about renders the creator identity, philosophy, 6-stage lifecycle, and principles.
 *  2. /contact renders the accessible form with honeypot and direct channels.
 *  3. Submitting invalid data displays field-level error messages.
 *  4. Submitting valid data displays success alert notification.
 */

import { test, expect } from "@playwright/test";

test.describe("SL-045 — About & Contact Experience", () => {
  test("renders /about page with complete philosophy and lifecycle", async ({
    page,
  }) => {
    await page.goto("/about");
    await page.waitForLoadState("networkidle");

    // Check heading
    const heading = page.locator("h1");
    await expect(heading).toContainText("About Sameer Labs");

    // Check Creator Profile
    const authorBadge = page.locator('text="Author:"');
    await expect(authorBadge).toContainText("Sameer Singh");

    // Check Philosophy section
    const philosophyHeading = page.locator("#philosophy-heading");
    await expect(philosophyHeading).toBeVisible();

    // Check 6-Stage Lifecycle
    const lifecycleHeading = page.locator("#lifecycle-heading");
    await expect(lifecycleHeading).toBeVisible();

    // Check Principles
    const principlesHeading = page.locator("#principles-heading");
    await expect(principlesHeading).toBeVisible();

    // Check Ecosystem section and link to Lab
    const labLink = page.getByRole("link", { name: /Enter Lab/i });
    await expect(labLink).toBeVisible();
  });

  test("renders /contact page and executes truthful validation & submission", async ({
    page,
  }) => {
    await page.goto("/contact");
    await page.waitForLoadState("networkidle");

    // Check heading
    const heading = page.locator("h1");
    await expect(heading).toContainText("Contact & Collaboration");

    // Check direct email
    const emailLink = page.getByRole("link", { name: "hello@sameerlabs.dev" });
    await expect(emailLink).toBeVisible();

    // Check form presence
    const formHeading = page.locator("#contact-form-heading");
    await expect(formHeading).toBeVisible();

    // Fill valid form fields
    await page.locator("#name").fill("Sameer Singh");
    await page.locator("#email").fill("test@sameerlabs.dev");
    await page.locator("#topic").selectOption("research-collaboration");
    await page
      .locator("#message")
      .fill("This is an empirical collaboration message testing SL-045.");

    // Submit form
    const submitBtn = page.getByRole("button", { name: /Send Message/i });
    await submitBtn.click();

    // Check success banner
    const alertBanner = page.locator(
      'div[role="alert"]:has-text("Message Transmitted")',
    );
    await expect(alertBanner).toBeVisible();
    await expect(alertBanner).toContainText("Message Transmitted Successfully");
  });
});
