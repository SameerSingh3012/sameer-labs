/**
 * lib/__tests__/sitemap-robots.test.ts
 *
 * Unit tests for SEO sitemap.ts and robots.ts generators (SL-047).
 */

import { describe, it, expect } from "vitest";
import robots from "@/app/robots";
import sitemap from "@/app/sitemap";
import { siteConfig } from "@/config/site";

describe("robots() generator", () => {
  it("generates correct robots rules and points to sitemap.xml", () => {
    const res = robots();
    expect(res.rules).toEqual({
      userAgent: "*",
      allow: "/",
      disallow: ["/api/"],
    });
    expect(res.sitemap).toBe(`${siteConfig.url}/sitemap.xml`);
  });
});

describe("sitemap() generator", () => {
  it("aggregates static routes and dynamic collection slugs", async () => {
    const entries = await sitemap();

    expect(Array.isArray(entries)).toBe(true);
    expect(entries.length).toBeGreaterThanOrEqual(15);

    const urls = entries.map((e) => e.url);

    // Verify core static routes
    expect(urls).toContain(`${siteConfig.url}`);
    expect(urls).toContain(`${siteConfig.url}/projects`);
    expect(urls).toContain(`${siteConfig.url}/research`);
    expect(urls).toContain(`${siteConfig.url}/lab`);
    expect(urls).toContain(`${siteConfig.url}/blog`);
    expect(urls).toContain(`${siteConfig.url}/observatory`);
    expect(urls).toContain(`${siteConfig.url}/about`);
    expect(urls).toContain(`${siteConfig.url}/contact`);

    // Verify dynamic collections
    expect(urls).toContain(`${siteConfig.url}/projects/astra`);
    expect(urls).toContain(`${siteConfig.url}/research/document-uncertainty`);
    expect(urls).toContain(`${siteConfig.url}/lab/atlas-design-system`);
    expect(urls).toContain(
      `${siteConfig.url}/blog/designing-llm-extraction-pipelines`,
    );

    // Verify all entries have valid URLs and lastModified dates
    for (const entry of entries) {
      expect(entry.url.startsWith("http")).toBe(true);
      expect(entry.lastModified).toBeDefined();
    }
  });
});
