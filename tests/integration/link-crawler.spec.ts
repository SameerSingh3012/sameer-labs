/**
 * tests/integration/link-crawler.spec.ts
 *
 * Automated verification of SL-047: V1 Launch Readiness & Link Integrity.
 * Verifies:
 *  1. /robots.txt and /sitemap.xml respond with HTTP 200 and valid schemas.
 *  2. OpenGraph preview assets (/opengraph-image, /og/default.png) respond with HTTP 200.
 *  3. Production HTTP security headers are present.
 *  4. Crawls all internal links across the platform to ensure 0 dead links / 0 404s.
 */

import { test, expect } from "@playwright/test";

test.describe("SL-047 — Launch Readiness & Link Integrity", () => {
  // ─── 1. Robots & Sitemap Endpoints ──────────────────────────────────────────

  test("serves valid /robots.txt", async ({ request }) => {
    const res = await request.get("/robots.txt");
    expect(res.status()).toBe(200);
    const body = await res.text();
    expect(body.toLowerCase()).toContain("user-agent: *");
    expect(body.toLowerCase()).toContain("allow: /");
    expect(body.toLowerCase()).toContain("sitemap:");
  });

  test("serves valid /sitemap.xml", async ({ request }) => {
    const res = await request.get("/sitemap.xml");
    expect(res.status()).toBe(200);
    const body = await res.text();
    expect(body).toContain("<urlset");
    expect(body).toContain("/projects");
    expect(body).toContain("/research");
    expect(body).toContain("/lab");
    expect(body).toContain("/blog");
    expect(body).toContain("/observatory");
    expect(body).toContain("/about");
    expect(body).toContain("/contact");
  });

  // ─── 2. OpenGraph Image Endpoints ───────────────────────────────────────────

  test("serves valid /og/default.png asset", async ({ request }) => {
    const res = await request.get("/og/default.png");
    expect(res.status()).toBe(200);
    const contentType = res.headers()["content-type"];
    expect(contentType).toContain("image/png");
  });

  test("serves dynamic /opengraph-image", async ({ request }) => {
    const res = await request.get("/opengraph-image");
    expect(res.status()).toBe(200);
    const contentType = res.headers()["content-type"];
    expect(contentType).toContain("image/png");
  });

  // ─── 3. HTTP Security Headers ───────────────────────────────────────────────

  test("homepage response includes production security headers", async ({
    request,
  }) => {
    const res = await request.get("/");
    expect(res.status()).toBe(200);
    const headers = res.headers();

    expect(headers["x-frame-options"]).toBe("DENY");
    expect(headers["x-content-type-options"]).toBe("nosniff");
    expect(headers["referrer-policy"]).toBe("strict-origin-when-cross-origin");
  });

  // ─── 4. Full Internal Link Crawler ──────────────────────────────────────────

  test("crawls all internal links and asserts zero broken links / zero 404s", async ({
    request,
  }) => {
    const seedUrls = [
      "/",
      "/projects",
      "/research",
      "/lab",
      "/blog",
      "/observatory",
      "/about",
      "/contact",
    ];

    const visited = new Set<string>();
    const queue = [...seedUrls];

    while (queue.length > 0) {
      const currentUrl = queue.shift()!;
      if (visited.has(currentUrl)) continue;
      visited.add(currentUrl);

      const response = await request.get(currentUrl);
      expect(response.status(), `Expected 200 OK for ${currentUrl}`).toBe(200);

      const html = await response.text();
      // Ensure page is not rendering the 404 not-found template
      expect(html, `URL returned 404 template: ${currentUrl}`).not.toContain(
        "Page Not Found — Sameer Labs",
      );

      // Extract hrefs from HTML
      const hrefMatches = html.matchAll(/href=["'](\/[^"'#?]*)/g);
      for (const match of hrefMatches) {
        const href = match[1];
        if (
          href &&
          href.startsWith("/") &&
          !href.startsWith("/api/") &&
          !href.startsWith("/_next/") &&
          !visited.has(href) &&
          !queue.includes(href)
        ) {
          queue.push(href);
        }
      }
    }

    // Verify all core routes and content items were discovered and verified 200 OK
    expect(visited.size).toBeGreaterThanOrEqual(15);
  });
});
