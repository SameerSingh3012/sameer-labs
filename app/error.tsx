"use client";

import * as React from "react";
import Link from "next/link";
import { Section } from "@/components/core/section";
import { Container } from "@/components/core/container";
import { Button } from "@/components/core/button";

interface ErrorPageProps {
  error: Error & { digest?: string };
  reset: () => void;
}

/**
 * Route-level Error Boundary (Client Component).
 * Catches unhandled runtime exceptions within the current route segment
 * and presents an accessible, branded recovery interface.
 */
export default function ErrorPage({ error, reset }: ErrorPageProps) {
  React.useEffect(() => {
    // Log exception to console or monitoring service
    console.error("[Runtime Route Error]", error);
  }, [error]);

  return (
    <Section spacing="lg">
      <Container>
        <div
          role="alert"
          aria-labelledby="error-heading"
          className="flex min-h-[60vh] flex-col items-center justify-center text-center"
        >
          <p className="mb-4 font-mono text-sm uppercase tracking-widest text-[var(--color-destructive)]">
            System Error
          </p>

          <h1
            id="error-heading"
            className="text-2xl font-semibold text-[var(--color-foreground)]"
          >
            An unexpected error occurred
          </h1>

          <p className="mt-3 max-w-md text-sm text-[var(--color-muted-foreground)]">
            The application encountered an unexpected runtime fault while
            rendering this segment. You may attempt to recover or return to the
            platform home.
          </p>

          {error.digest && (
            <p className="mt-2 font-mono text-xs text-[var(--color-muted-foreground)] opacity-70">
              Error Reference: {error.digest}
            </p>
          )}

          <div className="mt-8 flex items-center gap-3">
            <Button type="button" variant="default" onClick={() => reset()}>
              Try again
            </Button>
            <Button asChild variant="outline">
              <Link href="/">Return home</Link>
            </Button>
          </div>
        </div>
      </Container>
    </Section>
  );
}
