import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import {
  getAllProjects,
  getAllResearch,
  getAllPosts,
} from "@/lib/content/repository";
import { getAllLabExperiments } from "@/config/lab";

/**
 * Dynamic XML Sitemap Generator (App Router).
 * Automatically aggregates static platform routes and all published content slugs.
 * Emits https://sameerlabs.dev/sitemap.xml
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = siteConfig.url;

  // ─── 1. Core Static Routes ───────────────────────────────────────────────────
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/projects`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/research`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/lab`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/blog`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/observatory`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.6,
    },
  ];

  // ─── 2. Research Program Routes ──────────────────────────────────────────────
  const researchPrograms = [
    "ai-systems",
    "content-infrastructure",
    "developer-tooling",
  ];
  const programRoutes: MetadataRoute.Sitemap = researchPrograms.map(
    (programId) => ({
      url: `${baseUrl}/research/program/${programId}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    }),
  );

  // ─── 3. Dynamic Content Collections ──────────────────────────────────────────
  const [projects, research, posts] = await Promise.all([
    getAllProjects(),
    getAllResearch(),
    getAllPosts(),
  ]);
  const labExperiments = getAllLabExperiments();

  const projectRoutes: MetadataRoute.Sitemap = projects.map((p) => ({
    url: `${baseUrl}/projects/${p.frontmatter.slug}`,
    lastModified: p.frontmatter.updatedAt
      ? new Date(p.frontmatter.updatedAt)
      : new Date(p.frontmatter.publishedAt),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const researchRoutes: MetadataRoute.Sitemap = research.map((r) => ({
    url: `${baseUrl}/research/${r.frontmatter.slug}`,
    lastModified: r.frontmatter.updated
      ? new Date(r.frontmatter.updated)
      : new Date(r.frontmatter.started),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const labRoutes: MetadataRoute.Sitemap = labExperiments.map((l) => ({
    url: `${baseUrl}/lab/${l.slug}`,
    lastModified: new Date(l.updatedAt),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const blogRoutes: MetadataRoute.Sitemap = posts
    .filter((post) => !post.frontmatter.draft)
    .map((post) => ({
      url: `${baseUrl}/blog/${post.frontmatter.slug}`,
      lastModified: post.frontmatter.updatedAt
        ? new Date(post.frontmatter.updatedAt)
        : new Date(post.frontmatter.publishedAt),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    }));

  return [
    ...staticRoutes,
    ...programRoutes,
    ...projectRoutes,
    ...researchRoutes,
    ...labRoutes,
    ...blogRoutes,
  ];
}
