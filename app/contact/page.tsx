/**
 * app/contact/page.tsx
 *
 * Contact & Collaboration Route (/contact).
 *
 * Async Server Component.
 * Hosts the accessible contact form gateway alongside direct communication channels.
 */

import type { Metadata } from "next";
import { buildMetadata } from "@/lib/metadata";
import { Section } from "@/components/core/section";
import { Container } from "@/components/core/container";
import { ContactHero } from "@/components/contact/contact-hero";
import { ContactForm } from "@/components/contact/contact-form";
import { ContactDirect } from "@/components/contact/contact-direct";

export const metadata: Metadata = buildMetadata({
  title: "Contact & Collaboration — Sameer Labs",
  description:
    "Direct communication gateway for AI systems engineering, research partnerships, and technical advisory inquiries with Sameer Singh.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <Section spacing="default" className="env-clean">
      <Container size="default">
        {/* Contact Header */}
        <ContactHero />

        {/* Form and Direct Channels 2-Column Grid */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
          <div className="lg:col-span-5">
            <ContactDirect />
          </div>
        </div>
      </Container>
    </Section>
  );
}
