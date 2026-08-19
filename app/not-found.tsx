import type { Metadata } from "next";
import Link from "next/link";
import { buildMetadata } from "@/lib/metadata";
import { Section } from "@/components/core/section";
import { Container } from "@/components/core/container";
import { Button } from "@/components/core/button";

export const metadata: Metadata = buildMetadata({
  title: "Page Not Found",
  description: "The page you are looking for does not exist.",
  noIndex: true,
});

/**
 * Custom 404 page — consistent with platform design.
 * Fully server-rendered, no client-side JS required.
 */
export default function NotFound() {
  return (
    <Section spacing="lg">
      <Container>
        <div className="flex min-h-[60vh] flex-col items-center justify-center text-center">
          <p className="text-sm font-mono text-[var(--color-muted-foreground)] mb-4">
            404
          </p>
          <h1 className="text-2xl font-semibold text-[var(--color-foreground)]">
            Page not found
          </h1>
          <p className="mt-3 max-w-sm text-sm text-[var(--color-muted-foreground)]">
            The page you are looking for does not exist or has been moved.
          </p>
          <div className="mt-8 flex items-center gap-3">
            <Button asChild variant="default">
              <Link href="/">Go home</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/projects">View projects</Link>
            </Button>
          </div>
        </div>
      </Container>
    </Section>
  );
}
