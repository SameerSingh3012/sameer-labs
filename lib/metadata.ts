import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { absoluteUrl } from "./utils";

/**
 * Constructs a full Next.js Metadata object for a page.
 *
 * All site-level strings are derived from config/site.ts — there are no
 * hardcoded values in this file. To change site name, URL, or description,
 * update config/site.ts only.
 *
 * The title template (`%s — Sameer Labs`) is applied automatically when a
 * per-page title is provided. The default title is used on the root layout.
 */
export function buildMetadata({
  title,
  description,
  path = "/",
  ogImage,
  noIndex = false,
}: {
  title?: string;
  description?: string;
  path?: string;
  ogImage?: string;
  noIndex?: boolean;
}): Metadata {
  const resolvedTitle = title ?? `${siteConfig.name} — ${siteConfig.tagline}`;
  const resolvedDescription = description ?? siteConfig.description;
  const resolvedUrl = absoluteUrl(path);
  const resolvedOgImage = ogImage ?? `${siteConfig.url}/og/default.png`;

  return {
    title: resolvedTitle,
    description: resolvedDescription,
    metadataBase: new URL(siteConfig.url),
    alternates: {
      canonical: resolvedUrl,
    },
    openGraph: {
      title: resolvedTitle ?? `${siteConfig.name} — ${siteConfig.tagline}`,
      description: resolvedDescription,
      url: resolvedUrl,
      siteName: siteConfig.name,
      images: [
        {
          url: resolvedOgImage,
          width: 1200,
          height: 630,
          alt: resolvedTitle ?? siteConfig.name,
        },
      ],
      locale: siteConfig.locale,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: resolvedTitle ?? `${siteConfig.name} — ${siteConfig.tagline}`,
      description: resolvedDescription,
      images: [resolvedOgImage],
      creator: `@${siteConfig.twitterHandle}`,
    },
    robots: noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true },
  };
}
