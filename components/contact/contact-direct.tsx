/**
 * components/contact/contact-direct.tsx
 *
 * Direct verified communication channels for the Contact page.
 *
 * Server Component.
 */

import { siteConfig } from "@/config/site";
import { socialLinks } from "@/config/social";

export function ContactDirect() {
  const channels = [
    {
      title: "Direct Email",
      value: siteConfig.author.email,
      href: `mailto:${siteConfig.author.email}`,
      description:
        "Primary channel for consulting, architecture inquiries, and research partnerships.",
    },
    {
      title: "GitHub",
      value: `github.com/${socialLinks.github.handle}`,
      href: socialLinks.github.href,
      description:
        "Open source repositories, issue trackers, and code artifacts.",
    },
    {
      title: "LinkedIn",
      value: `linkedin.com/in/${socialLinks.linkedin.handle}`,
      href: socialLinks.linkedin.href,
      description: "Professional background and industry connections.",
    },
  ];

  return (
    <section
      aria-labelledby="direct-channels-heading"
      className="flex flex-col gap-6"
    >
      <div>
        <p className="font-mono text-[10px] uppercase tracking-widest text-[var(--color-muted-foreground)]">
          Alternative Channels
        </p>
        <h2
          id="direct-channels-heading"
          className="text-xl font-bold tracking-tight text-[var(--color-foreground)]"
        >
          Direct Endpoints
        </h2>
      </div>

      <div className="flex flex-col gap-4">
        {channels.map((channel) => (
          <div
            key={channel.title}
            className="rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-card)] p-5 shadow-sm"
          >
            <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-[var(--color-foreground)]">
              {channel.title}
            </h3>
            <a
              href={channel.href}
              target={channel.href.startsWith("http") ? "_blank" : undefined}
              rel={
                channel.href.startsWith("http")
                  ? "noopener noreferrer"
                  : undefined
              }
              className="mt-1 block font-mono text-sm font-semibold text-[var(--color-primary)] hover:underline focus:outline-none focus-visible:underline"
            >
              {channel.value}
            </a>
            <p className="mt-2 text-xs leading-relaxed text-[var(--color-muted-foreground)]">
              {channel.description}
            </p>
          </div>
        ))}
      </div>

      <div className="rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-muted)] p-5 text-xs text-[var(--color-muted-foreground)] leading-relaxed">
        <strong className="block font-semibold text-[var(--color-foreground)] mb-1">
          Security & Vulnerability Disclosures
        </strong>
        If disclosing a security vulnerability or sensitive system concern,
        please include <code>[SECURITY]</code> in your message subject.
      </div>
    </section>
  );
}
