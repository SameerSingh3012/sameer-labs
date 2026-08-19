import * as React from "react";
import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { Container } from "@/components/core/container";
import { Divider } from "@/components/core/divider";
import { primaryNav, contactNav } from "@/config/navigation";
import { socialLinks } from "@/config/social";
import { siteConfig } from "@/config/site";

// ─── Inline SVG icons ─────────────────────────────────────────────────────────
// lucide-react v1.x removed Github and Linkedin. We use minimal inline SVGs
// that match the same 24×24 viewBox convention as Lucide icons.

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg
      role="img"
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg
      role="img"
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

/**
 * Maps a social key to its inline SVG icon component.
 * Adding a new social platform requires: an entry in config/social.ts
 * and a corresponding icon here.
 */
const socialIcons: Record<
  keyof typeof socialLinks,
  React.ComponentType<{ className?: string }>
> = {
  github: GitHubIcon,
  linkedin: LinkedInIcon,
};

/**
 * Site-wide footer.
 *
 * - Fully server-rendered — no client-side JS required.
 * - Navigation sourced from config/navigation.ts.
 * - Social links sourced from config/social.ts.
 * - Site identity sourced from config/site.ts.
 * - All external links include rel="noopener noreferrer".
 */
function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      className="border-t border-[var(--color-border)] bg-[var(--color-background)]"
      aria-label="Site footer"
    >
      <Container>
        <div className="py-12">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {/* Brand */}
            <div className="lg:col-span-2">
              <Link
                href="/"
                className="inline-flex items-center gap-2 text-sm font-semibold"
                aria-label={`${siteConfig.name} — home`}
              >
                {siteConfig.name}
              </Link>
              <p className="mt-2 text-xs text-[var(--color-muted-foreground)] max-w-xs leading-relaxed">
                {siteConfig.tagline}. Production-grade software, system design,
                and engineering thinking by {siteConfig.author.name}.
              </p>
            </div>

            {/* Navigation */}
            <nav aria-label="Footer navigation">
              <p className="text-xs font-semibold uppercase tracking-widest text-[var(--color-muted-foreground)] mb-3">
                Navigation
              </p>
              <ul className="flex flex-col gap-2" role="list">
                {primaryNav.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-sm text-[var(--color-muted-foreground)] hover:text-[var(--color-foreground)] transition-colors duration-[var(--transition-base)]"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    href={contactNav.href}
                    className="text-sm text-[var(--color-muted-foreground)] hover:text-[var(--color-foreground)] transition-colors duration-[var(--transition-base)]"
                  >
                    {contactNav.label}
                  </Link>
                </li>
              </ul>
            </nav>

            {/* External profiles */}
            <nav aria-label="Social links">
              <p className="text-xs font-semibold uppercase tracking-widest text-[var(--color-muted-foreground)] mb-3">
                Elsewhere
              </p>
              <ul className="flex flex-col gap-2" role="list">
                {(
                  Object.entries(socialLinks) as [
                    keyof typeof socialLinks,
                    (typeof socialLinks)[keyof typeof socialLinks],
                  ][]
                ).map(([key, social]) => {
                  const Icon = socialIcons[key];
                  return (
                    <li key={key}>
                      <a
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm text-[var(--color-muted-foreground)] hover:text-[var(--color-foreground)] transition-colors duration-[var(--transition-base)]"
                        aria-label={`${social.label} profile (opens in new tab)`}
                      >
                        <Icon className="h-3.5 w-3.5" />
                        {social.label}
                        <ExternalLink
                          className="h-3 w-3 opacity-50"
                          aria-hidden="true"
                        />
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </div>
        </div>

        <Divider />

        {/* Copyright */}
        <div className="flex flex-col items-center justify-between gap-3 py-6 text-xs text-[var(--color-muted-foreground)] sm:flex-row">
          <p>
            &copy; {currentYear} {siteConfig.author.name}. All rights reserved.
          </p>
          <p>Built with Next.js, TypeScript, and Tailwind CSS.</p>
        </div>
      </Container>
    </footer>
  );
}

export { Footer };
