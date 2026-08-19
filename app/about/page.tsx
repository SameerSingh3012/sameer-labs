/**
 * app/about/page.tsx
 *
 * About & Philosophy Route (/about).
 *
 * 100% React Server Component.
 * Communicates the Sameer Labs purpose, the 6-stage lifecycle,
 * engineering principles, and the interconnected ecosystem.
 */

import type { Metadata } from "next";
import { buildMetadata } from "@/lib/metadata";
import { Section } from "@/components/core/section";
import { Container } from "@/components/core/container";
import { AboutHero } from "@/components/about/about-hero";
import { AboutPhilosophy } from "@/components/about/about-philosophy";
import { AboutLifecycle } from "@/components/about/about-lifecycle";
import { AboutPrinciples } from "@/components/about/about-principles";
import { AboutExplorer } from "@/components/about/about-explorer";

export const metadata: Metadata = buildMetadata({
  title: "About & Philosophy — Sameer Labs",
  description:
    "Engineering intelligence research laboratory investigating deterministic data pipelines, AI systems engineering, and empirical software architecture by Sameer Singh.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <Section spacing="default" className="env-clean">
      <Container size="default">
        {/* Creator & Mission Header */}
        <AboutHero />

        {/* Foundational Ethos */}
        <AboutPhilosophy />

        {/* 6-Stage Research Lifecycle */}
        <AboutLifecycle />

        {/* Core Principles */}
        <AboutPrinciples />

        {/* Platform Ecosystem Map */}
        <AboutExplorer />
      </Container>
    </Section>
  );
}
