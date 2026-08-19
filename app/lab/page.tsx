/**
 * app/lab/page.tsx
 *
 * The Engineering Lab Index Route (/lab).
 *
 * Async Server Component.
 * Surfaces all active experiments, proof-of-concepts, and performance benchmarks.
 */

import type { Metadata } from "next";
import { buildMetadata } from "@/lib/metadata";
import { getAllLabExperiments } from "@/config/lab";
import { Section } from "@/components/core/section";
import { Container } from "@/components/core/container";
import { LabHero } from "@/components/lab/lab-hero";
import { LabFilterFeed } from "@/components/lab/lab-filter-feed";

// ─── Metadata ─────────────────────────────────────────────────────────────────

export const metadata: Metadata = buildMetadata({
  title: "Engineering Lab — Experiments & Proof-of-Concepts — Sameer Labs",
  description:
    "Active engineering laboratory exploring proof-of-concepts, runtime benchmarks, design token systems, and architectural patterns.",
  path: "/lab",
});

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function LabPage() {
  const experiments = getAllLabExperiments();

  return (
    <Section spacing="default" className="env-clean">
      <Container>
        <LabHero />
        <LabFilterFeed experiments={experiments} />
      </Container>
    </Section>
  );
}
