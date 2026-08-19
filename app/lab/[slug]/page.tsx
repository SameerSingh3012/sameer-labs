/**
 * app/lab/[slug]/page.tsx
 *
 * Engineering Lab Experiment Detail Notebook Route (/lab/[slug]).
 *
 * Async Server Component.
 * Implements static pre-rendering via generateStaticParams and renders
 * the 4-Quadrant empirical anatomy + live Knowledge Graph ContextualSubgraph.
 */

import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getAllLabExperiments, getLabExperimentBySlug } from "@/config/lab";
import { buildMetadata } from "@/lib/metadata";
import { Section } from "@/components/core/section";
import { Container } from "@/components/core/container";
import { LabExperimentHeader } from "@/components/lab/lab-experiment-header";
import { LabAnatomySection } from "@/components/lab/lab-anatomy-section";
import { LabNavigation } from "@/components/lab/lab-navigation";
import { ContextualSubgraph } from "@/components/knowledge-graph/contextual-subgraph";

// ─── Static Params ────────────────────────────────────────────────────────────

export async function generateStaticParams() {
  const experiments = getAllLabExperiments();
  return experiments.map((exp) => ({
    slug: exp.slug,
  }));
}

// ─── Metadata ─────────────────────────────────────────────────────────────────

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const experiment = getLabExperimentBySlug(slug);

  if (!experiment) {
    return buildMetadata({
      title: "Experiment Not Found",
      noIndex: true,
    });
  }

  return buildMetadata({
    title: `${experiment.title} — Engineering Lab — Sameer Labs`,
    description: experiment.description,
    path: `/lab/${experiment.slug}`,
  });
}

// ─── Page ─────────────────────────────────────────────────────────────────────

interface LabDetailPageProps {
  params: Promise<{ slug: string }>;
}

export default async function LabDetailPage({ params }: LabDetailPageProps) {
  const { slug } = await params;
  const experiment = getLabExperimentBySlug(slug);

  if (!experiment) {
    notFound();
  }

  return (
    <Section spacing="default" className="env-clean">
      <Container size="default">
        {/* Notebook Header */}
        <LabExperimentHeader experiment={experiment} />

        {/* Live Relational Topology Subgraph */}
        <ContextualSubgraph
          entityId={experiment.id}
          title="Connected Laboratory Topology"
        />

        {/* 4-Stage Empirical Anatomy Grid */}
        <LabAnatomySection experiment={experiment} />

        {/* Traversal Navigation */}
        <LabNavigation currentSlug={experiment.slug} />
      </Container>
    </Section>
  );
}
