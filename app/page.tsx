/**
 * app/page.tsx
 *
 * Homepage — Sameer Labs (SL-031 — Experience Composition).
 *
 * Designed to read like four continuous narrative chapters:
 *   Chapter I   · Laboratory Purpose & Thesis
 *   Chapter II  · Systems & Engineering Architecture
 *   Chapter III · Active Research Inquiries & Evolution
 *   Chapter IV  · The Observatory — Visual Knowledge Topology
 *
 * Server-rendered (RSC-first). Zero layout shift.
 */

import type { Metadata } from "next";
import Link from "next/link";
import { buildMetadata } from "@/lib/metadata";
import { ArrivalScreen } from "@/components/experience/arrival/arrival-screen";
import { Hero } from "@/components/identity/hero";
import { SystemsExperienceSection } from "@/components/systems/systems-section";
import { ResearchFeed } from "@/components/research-feed/research-feed";
import { Section } from "@/components/core/section";
import { Container } from "@/components/core/container";
import { Button } from "@/components/core/button";
import { Divider } from "@/components/core/divider";
import { CapabilitiesSection } from "@/components/home/capabilities-section";
import { PhilosophySection } from "@/components/home/philosophy-section";
import { ContactCTASection } from "@/components/home/contact-cta-section";

// ─── SVGs ─────────────────────────────────────────────────────────────────────

function ArrowRightIcon() {
  return (
    <svg
      aria-hidden="true"
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  );
}

// ─── Metadata ─────────────────────────────────────────────────────────────────

export const metadata: Metadata = buildMetadata({
  path: "/",
});

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function HomePage() {
  return (
    <>
      {/* Session arrival screen */}
      <ArrivalScreen />

      {/* ── CHAPTER I: LABORATORY PURPOSE & THESIS ─────────────────────── */}
      <div id="chapter-1" className="env-grid">
        <Hero />
      </div>

      {/* ── CHAPTER II: SYSTEMS & ENGINEERING ARCHITECTURE ─────────────── */}
      <div id="chapter-2" className="env-grid">
        <SystemsExperienceSection />
      </div>

      {/* ── CHAPTER III: ACTIVE RESEARCH INQUIRIES & EVOLUTION ──────────── */}
      <div id="chapter-3" className="env-ruled">
        <Section spacing="default" background="default">
          <Container>
            <div className="mb-8">
              <p className="mb-2 font-mono text-xs uppercase tracking-widest text-[var(--color-muted-foreground)]">
                Chapter III · Active Research Inquiries & Evolution
              </p>
              <h2 className="text-2xl font-bold tracking-tight text-[var(--color-foreground)] sm:text-3xl">
                Research Platform & Feed
              </h2>
              <p className="mt-1 text-sm text-[var(--color-muted-foreground)] max-w-xl">
                Continuous observations, hypotheses, and experimental validation
                logs tracking system lifecycle evolution.
              </p>
              <Divider spacing="lg" />
            </div>

            <ResearchFeed />
          </Container>
        </Section>
      </div>

      <CapabilitiesSection />
      <PhilosophySection />

      {/* ── CHAPTER IV: THE OBSERVATORY — VISUAL KNOWLEDGE TOPOLOGY ─────── */}
      <div id="chapter-4">
        <Section
          spacing="default"
          background="muted"
          aria-labelledby="chapter-4-heading"
        >
          <Container>
            <div className="rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-card)] p-8 md:p-12 text-center flex flex-col items-center justify-center">
              <p className="font-mono text-xs uppercase tracking-widest text-[var(--color-muted-foreground)] mb-3">
                Chapter IV · The Visual Brain
              </p>
              <h2
                id="chapter-4-heading"
                className="text-3xl font-bold tracking-tight text-[var(--color-foreground)] sm:text-4xl mb-4"
              >
                The Observatory
              </h2>
              <p className="max-w-xl text-sm leading-relaxed text-[var(--color-muted-foreground)] mb-6">
                An interactive topological map visualizing how engineering
                systems, active research threads, experiments, and architectural
                insights connect across Sameer Labs.
              </p>

              {/* Requirement 5: Explicit quote & CTA */}
              <div className="mb-8 flex flex-col items-center gap-2">
                <blockquote className="font-mono text-base font-semibold tracking-tight text-[var(--color-foreground)] italic">
                  &ldquo;Everything is connected.&rdquo;
                </blockquote>
              </div>

              <Button
                asChild
                size="lg"
                variant="default"
                className="font-mono text-xs gap-2"
              >
                <Link href="/observatory">
                  Launch Observatory <ArrowRightIcon />
                </Link>
              </Button>
            </div>
          </Container>
        </Section>
      </div>

      <ContactCTASection />
    </>
  );
}
