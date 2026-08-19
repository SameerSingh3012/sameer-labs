/**
 * components/research/research-index-header.tsx
 *
 * Header component for the Research Platform index and program routes.
 *
 * Renders page title, description, and program navigation tabs.
 * Server Component — no client JS.
 */

import Link from "next/link";
import type { ResearchProgram } from "@/types";
import { Divider } from "@/components/core/divider";
import { cn } from "@/lib/utils";

// ─── Component ────────────────────────────────────────────────────────────────

interface ResearchIndexHeaderProps {
  programs: readonly ResearchProgram[];
  activeProgramId?: string;
  totalEntries: number;
}

export function ResearchIndexHeader({
  programs,
  activeProgramId,
  totalEntries,
}: ResearchIndexHeaderProps) {
  return (
    <div className="mb-10">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p
            aria-hidden="true"
            className="mb-2 font-mono text-xs uppercase tracking-widest text-[var(--color-muted-foreground)]"
          >
            Laboratory Inquiries & Knowledge Base
          </p>
          <h1 className="text-3xl font-bold tracking-tight text-[var(--color-foreground)] sm:text-4xl">
            Research Platform
          </h1>
        </div>

        <div className="rounded-[var(--radius-sm)] border border-[var(--color-border)] bg-[var(--color-muted)] px-3 py-1.5 font-mono text-xs text-[var(--color-muted-foreground)]">
          Active Threads:{" "}
          <span className="font-semibold text-[var(--color-foreground)]">
            {totalEntries}
          </span>
        </div>
      </div>

      <p className="max-w-2xl text-sm leading-relaxed text-[var(--color-muted-foreground)]">
        The locus of active inquiries, working hypotheses, empirical
        discoveries, and engineering knowledge. Every thread progresses through
        the Sameer Labs evolution lifecycle.
      </p>

      {/* Program Navigation Filter Tabs */}
      <div className="mt-6 flex flex-wrap items-center gap-2 border-b border-[var(--color-border)] pb-4">
        <Link
          href="/research"
          className={cn(
            "rounded-[var(--radius-sm)] px-3 py-1.5 font-mono text-xs font-medium transition-colors",
            !activeProgramId
              ? "bg-[var(--color-foreground)] text-[var(--color-background)]"
              : "text-[var(--color-muted-foreground)] hover:text-[var(--color-foreground)]",
          )}
        >
          All Programs
        </Link>

        {programs.map((program) => {
          const isActive = program.id === activeProgramId;
          return (
            <Link
              key={program.id}
              href={`/research/program/${program.id}`}
              className={cn(
                "rounded-[var(--radius-sm)] px-3 py-1.5 font-mono text-xs font-medium transition-colors",
                isActive
                  ? "bg-[var(--color-foreground)] text-[var(--color-background)]"
                  : "text-[var(--color-muted-foreground)] hover:text-[var(--color-foreground)]",
              )}
            >
              {program.name}
            </Link>
          );
        })}
      </div>

      <Divider spacing="default" />
    </div>
  );
}
