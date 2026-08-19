import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

/**
 * Standard Next.js App Router robots.txt generator.
 * Emits https://sameerlabs.dev/robots.txt at build time.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/"],
    },
    sitemap: `${siteConfig.url}/sitemap.xml`,
  };
}
