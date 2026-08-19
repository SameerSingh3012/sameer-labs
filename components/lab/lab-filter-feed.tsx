"use client";

/**
 * components/lab/lab-filter-feed.tsx
 *
 * Client-enhanced filtering interface for the /lab experiment feed.
 *
 * Allows filtering by primary Lifecycle Stage and Operational Status.
 */

import * as React from "react";
import type { LabExperiment, ResearchLifecycleStage } from "@/config/lab";
import { LabExperimentCard } from "./lab-experiment-card";

interface LabFilterFeedProps {
  experiments: readonly LabExperiment[];
}

const LIFECYCLE_TABS: Array<{
  value: "all" | ResearchLifecycleStage;
  label: string;
}> = [
  { value: "all", label: "All Inquiries" },
  { value: "observe", label: "Observe" },
  { value: "question", label: "Question" },
  { value: "experiment", label: "Experiment" },
  { value: "discover", label: "Discover" },
  { value: "engineer", label: "Engineer" },
  { value: "evolve", label: "Evolve" },
];

export function LabFilterFeed({ experiments }: LabFilterFeedProps) {
  const [selectedStage, setSelectedStage] = React.useState<
    "all" | ResearchLifecycleStage
  >("all");
  const [selectedStatus, setSelectedStatus] = React.useState<
    "all" | "active" | "archived"
  >("all");

  const filtered = React.useMemo(() => {
    return experiments.filter((exp) => {
      const matchStage =
        selectedStage === "all" || exp.lifecycleStage === selectedStage;
      const matchStatus =
        selectedStatus === "all" || exp.status === selectedStatus;
      return matchStage && matchStatus;
    });
  }, [experiments, selectedStage, selectedStatus]);

  return (
    <div>
      {/* Filter Control Bar */}
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-[var(--color-border)] pb-4">
        {/* Lifecycle Tabs */}
        <div
          className="flex flex-wrap items-center gap-1.5"
          role="tablist"
          aria-label="Filter by lifecycle stage"
        >
          {LIFECYCLE_TABS.map((tab) => {
            const isSelected = selectedStage === tab.value;
            return (
              <button
                key={tab.value}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedStage(tab.value)}
                className={`rounded-[var(--radius-sm)] px-2.5 py-1 font-mono text-xs transition-colors ${
                  isSelected
                    ? "bg-[var(--color-foreground)] text-[var(--color-background)] font-semibold"
                    : "text-[var(--color-muted-foreground)] hover:bg-[var(--color-muted)] hover:text-[var(--color-foreground)]"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Status Filter Toggle */}
        <div className="flex items-center gap-2 font-mono text-xs">
          <span className="text-[var(--color-muted-foreground)]">Status:</span>
          {(["all", "active", "archived"] as const).map((status) => {
            const isSelected = selectedStatus === status;
            return (
              <button
                key={status}
                type="button"
                onClick={() => setSelectedStatus(status)}
                className={`rounded-[var(--radius-sm)] border border-[var(--color-border)] px-2 py-0.5 capitalize transition-colors ${
                  isSelected
                    ? "border-[var(--color-foreground)] bg-[var(--color-muted)] font-semibold text-[var(--color-foreground)]"
                    : "text-[var(--color-muted-foreground)] hover:text-[var(--color-foreground)]"
                }`}
              >
                {status}
              </button>
            );
          })}
        </div>
      </div>

      {/* Experiment Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-[var(--radius-md)] border border-dashed border-[var(--color-border)] p-12 text-center">
          <p className="font-mono text-sm text-[var(--color-muted-foreground)]">
            No lab experiments found matching the selected filters.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {filtered.map((experiment) => (
            <LabExperimentCard key={experiment.id} experiment={experiment} />
          ))}
        </div>
      )}
    </div>
  );
}
