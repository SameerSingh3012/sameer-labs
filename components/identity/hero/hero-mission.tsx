/**
 * components/identity/hero/hero-mission.tsx
 *
 * HeroMission — the mission statement block in the hero left column.
 *
 * Renders:
 *   - Section label ("Mission")
 *   - Mission statement text
 *
 * Server Component — no client JS.
 * Content sourced from config/identity.ts.
 */

import { laboratoryIdentity } from "@/config/identity";

// ─── Component ────────────────────────────────────────────────────────────────

/**
 * Renders the laboratory mission statement with a monospace section label.
 *
 * The label is `aria-hidden` — it is a visual organiser, not a semantic
 * heading. The mission text is a `<p>` within the broader section context.
 */
export function HeroMission() {
  return (
    <div className="flex flex-col gap-3">
      {/* Section label */}
      <p
        aria-hidden="true"
        className={[
          "font-mono text-[10px] uppercase tracking-[0.25em]",
          "text-[var(--color-border)]",
        ].join(" ")}
      >
        Mission
      </p>

      {/* Mission statement */}
      <p
        className={[
          "max-w-md text-base leading-relaxed",
          "text-[var(--color-muted-foreground)]",
        ].join(" ")}
      >
        {laboratoryIdentity.mission}
      </p>
    </div>
  );
}
