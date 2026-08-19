/**
 * Site-level configuration.
 * Single source of truth for all site-wide constants.
 * Update this file to change global behaviour — no component edits required.
 */
export const siteConfig = {
  name: "Sameer Labs",
  tagline: "Engineering Intelligence Platform",
  description:
    "Production-grade software engineering, system design, AI engineering, and technical writing by Sameer Singh.",
  author: {
    name: "Sameer Singh",
    role: "Principal Software Engineer",
    email: "hello@sameerlabs.dev",
  },
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://sameerlabs.dev",
  locale: "en_US",
  language: "en",
  /** Twitter/X handle (without @) */
  twitterHandle: "sameerlabs",
} as const;

export type SiteConfig = typeof siteConfig;
