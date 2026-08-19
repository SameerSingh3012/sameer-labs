/**
 * app/observatory/page.tsx
 *
 * The Observatory Route (/observatory).
 *
 * Async Server Component.
 * Pre-calculates deterministic graph layout on the server and serves the SVG viewport shell.
 */

import type { Metadata } from "next";
import { buildMetadata } from "@/lib/metadata";
import { Section } from "@/components/core/section";
import { Container } from "@/components/core/container";
import { buildObservatoryGraph } from "@/lib/content/observatory-graph";
import { ObservatoryHero } from "@/components/observatory/observatory-hero";
import { ObservatoryViewport } from "@/components/observatory/observatory-viewport";

// ─── Metadata ─────────────────────────────────────────────────────────────────

export const metadata: Metadata = buildMetadata({
  title: "The Observatory — Visual Knowledge Map — Sameer Labs",
  description:
    "Interactive topology map visualizing the evolution and connections between Systems, Research, Experiments, and Insights.",
  path: "/observatory",
});

// ─── Page ─────────────────────────────────────────────────────────────────────

interface ObservatoryPageProps {
  searchParams: Promise<{ node?: string }>;
}

export default async function ObservatoryPage({
  searchParams,
}: ObservatoryPageProps) {
  const { node: initialSelectedNodeId } = await searchParams;
  const graphData = await buildObservatoryGraph();

  return (
    <Section spacing="default" className="env-polar">
      <Container>
        <ObservatoryHero graphData={graphData} />

        <ObservatoryViewport
          graphData={graphData}
          initialSelectedNodeId={initialSelectedNodeId}
        />
      </Container>
    </Section>
  );
}
