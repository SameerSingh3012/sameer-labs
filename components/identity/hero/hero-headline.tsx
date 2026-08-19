/**
 * components/identity/hero/hero-headline.tsx
 *
 * HeroHeadline — the primary identity block in the hero left column.
 *
 * Renders:
 *   - Classification label (mono, uppercase eyebrow)
 *   - Laboratory name (h1 — page heading)
 *   - Discipline subtitle
 *
 * Server Component — no client JS. Static content from config/identity.ts.
 * Motion stagger is handled by the parent HeroContent client wrapper.
 */

import { laboratoryIdentity } from "@/config/identity";

// ─── Component ────────────────────────────────────────────────────────────────

/**
 * Renders the laboratory name and classification as the page's h1 block.
 *
 * Heading hierarchy:
 *   h1 — Laboratory name ("Sameer Labs")
 *   p  — Classification + discipline (not headings — they are labels)
 */
export function HeroHeadline() {
  return (
    <div className="flex flex-col gap-2">
      {/* Classification — eyebrow */}
      <p
        className={[
          "font-mono text-xs uppercase tracking-[0.2em]",
          "text-[var(--color-muted-foreground)]",
        ].join(" ")}
      >
        {laboratoryIdentity.classification}
      </p>

      {/* Primary name — page h1 */}
      <h1
        className={[
          "font-semibold leading-none tracking-tight",
          "text-[clamp(2.5rem,5vw,4rem)]",
          "text-[var(--color-foreground)]",
        ].join(" ")}
      >
        {laboratoryIdentity.name}
      </h1>

      {/* Discipline subtitle */}
      <p
        className={[
          "text-base font-medium",
          "text-[var(--color-muted-foreground)]",
        ].join(" ")}
      >
        {laboratoryIdentity.discipline}
      </p>
    </div>
  );
}
