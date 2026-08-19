"use client";

/**
 * components/navigation/command-palette/index.tsx
 *
 * CommandPalette — Intelligence Search (SL-029).
 *
 * Keyboard-first, overlay-only search engine built on Radix Dialog.
 * Directly consumes SL-028 Knowledge Graph via searchKnowledgeGraph() without duplicated indexing.
 * Displays relationship counts (e.g. "4 Research · 2 Experiments · 3 Insights") for every entity.
 */

import * as React from "react";
import * as Dialog from "@radix-ui/react-dialog";
import Link from "next/link";
import type { SearchResultItem } from "@/lib/search/score";
import { Badge } from "@/components/core/badge";
import { cn } from "@/lib/utils";

// ─── Inline SVGs ──────────────────────────────────────────────────────────────

function SearchIcon() {
  return (
    <svg
      aria-hidden="true"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="shrink-0 text-[var(--color-muted-foreground)]"
    >
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.35-4.35" />
    </svg>
  );
}

function ArrowRightIcon() {
  return (
    <svg
      aria-hidden="true"
      width="12"
      height="12"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="shrink-0 opacity-50"
    >
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  );
}

// ─── Kind Badge Variants ──────────────────────────────────────────────────────

const KIND_VARIANTS: Record<
  SearchResultItem["kind"],
  "default" | "secondary" | "outline" | "muted"
> = {
  system: "default",
  research: "secondary",
  experiment: "outline",
  architecture: "muted",
  article: "outline",
};

// ─── Types ────────────────────────────────────────────────────────────────────

export interface CommandPaletteProps {
  /** Whether the palette is open. */
  open: boolean;
  /** Called to close the palette. */
  onClose: () => void;
}

// ─── Component ────────────────────────────────────────────────────────────────

export function CommandPalette({ open, onClose }: CommandPaletteProps) {
  const [query, setQuery] = React.useState("");
  const [activeCategory, setActiveCategory] = React.useState<string>("all");
  const [results, setResults] = React.useState<SearchResultItem[]>([]);
  const [activeIndex, setActiveIndex] = React.useState(0);
  const inputRef = React.useRef<HTMLInputElement>(null);

  // Fetch search results from Knowledge Graph API
  React.useEffect(() => {
    if (!open) return;
    let isMounted = true;

    fetch(`/api/search?q=${encodeURIComponent(query)}`)
      .then((res) => res.json())
      .then((items: SearchResultItem[]) => {
        if (isMounted) {
          setResults(items);
          setActiveIndex(0);
        }
      })
      .catch(() => {
        if (isMounted) setResults([]);
      });

    return () => {
      isMounted = false;
    };
  }, [query, open]);

  // Reset state when opened
  React.useEffect(() => {
    if (open) {
      setQuery("");
      setActiveCategory("all");
      setActiveIndex(0);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [open]);

  // Filter results by category tab
  const filteredResults = React.useMemo(() => {
    if (activeCategory === "all") return results;
    return results.filter((r) => r.kind === activeCategory);
  }, [results, activeCategory]);

  // Clamp active index when results change
  React.useEffect(() => {
    setActiveIndex((prev) =>
      Math.min(prev, Math.max(filteredResults.length - 1, 0)),
    );
  }, [filteredResults]);

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((i) => Math.min(i + 1, filteredResults.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter" && filteredResults[activeIndex]) {
      e.preventDefault();
      const targetItem = filteredResults[activeIndex];
      onClose();
      if (e.altKey) {
        window.location.href = `/observatory?node=${targetItem.id}`;
      } else {
        const link = document.querySelector<HTMLAnchorElement>(
          `[data-cmd-item="${activeIndex}"]`,
        );
        link?.click();
      }
    }
  }

  return (
    <Dialog.Root open={open} onOpenChange={(v) => !v && onClose()}>
      <Dialog.Portal>
        {/* Backdrop — z-overlay (60) */}
        <Dialog.Overlay
          className={cn(
            "fixed inset-0",
            "z-[var(--z-overlay)]",
            "bg-[var(--color-background)]/80 backdrop-blur-sm",
            "data-[state=open]:animate-in data-[state=closed]:animate-out",
            "data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0",
          )}
        />

        {/* Panel — z-modal (70) */}
        <Dialog.Content
          onKeyDown={handleKeyDown}
          aria-label="Intelligence Search Command Palette"
          className={cn(
            "fixed left-1/2 top-[15%] -translate-x-1/2",
            "z-[var(--z-modal)]",
            "w-full max-w-xl",
            "rounded-[var(--radius-lg)] border border-[var(--color-border)]",
            "bg-[var(--color-card)] shadow-[var(--shadow-lg)]",
            "overflow-hidden flex flex-col",
            "data-[state=open]:animate-in data-[state=closed]:animate-out",
            "data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0",
            "data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95",
          )}
        >
          {/* Search input row */}
          <div className="flex items-center gap-3 border-b border-[var(--color-border)] px-4 py-3">
            <SearchIcon />
            <input
              ref={inputRef}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search Systems, Research, Architecture..."
              aria-label="Search Knowledge Graph"
              autoComplete="off"
              spellCheck={false}
              className={cn(
                "flex-1 bg-transparent text-sm outline-none font-medium",
                "text-[var(--color-foreground)]",
                "placeholder:text-[var(--color-muted-foreground)]",
              )}
            />
            <kbd
              className={cn(
                "hidden items-center gap-0.5 md:inline-flex",
                "rounded-[var(--radius-sm)] border border-[var(--color-border)]",
                "bg-[var(--color-muted)] px-1.5 py-0.5",
                "font-mono text-[10px] text-[var(--color-muted-foreground)]",
              )}
              aria-hidden="true"
            >
              Esc
            </kbd>
          </div>

          {/* Category Filter Tabs */}
          <div className="flex items-center gap-1.5 border-b border-[var(--color-border)] px-4 py-2 text-xs font-mono">
            <span className="text-[10px] uppercase text-[var(--color-muted-foreground)] mr-1">
              Filter:
            </span>
            {["all", "system", "research", "architecture"].map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  setActiveCategory(cat);
                  setActiveIndex(0);
                }}
                className={cn(
                  "rounded-[var(--radius-sm)] px-2 py-0.5 uppercase text-[10px] font-medium transition-colors",
                  activeCategory === cat
                    ? "bg-[var(--color-foreground)] text-[var(--color-background)]"
                    : "text-[var(--color-muted-foreground)] hover:text-[var(--color-foreground)]",
                )}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Results list */}
          <div
            className="max-h-80 overflow-y-auto p-2"
            role="listbox"
            aria-label="Search results"
          >
            {filteredResults.length === 0 ? (
              <p className="px-3 py-6 text-center font-mono text-xs text-[var(--color-muted-foreground)]">
                No matching Knowledge Graph entities for &ldquo;{query}&rdquo;
              </p>
            ) : (
              filteredResults.map((item, i) => {
                // Build relationship telemetry string
                const relParts: string[] = [];
                if (item.systemCount > 0 && item.kind !== "system")
                  relParts.push(`${item.systemCount} Systems`);
                if (item.researchCount > 0 && item.kind !== "research")
                  relParts.push(`${item.researchCount} Research`);
                if (item.experimentCount > 0 && item.kind !== "experiment")
                  relParts.push(`${item.experimentCount} Experiments`);
                if (item.insightCount > 0 && item.kind !== "architecture")
                  relParts.push(`${item.insightCount} Insights`);

                const relTelemetryString =
                  relParts.length > 0
                    ? relParts.join(" · ")
                    : "Knowledge Entity";

                return (
                  <Link
                    key={item.id}
                    href={item.href}
                    onClick={onClose}
                    data-cmd-item={i}
                    role="option"
                    aria-selected={i === activeIndex}
                    className={cn(
                      "flex flex-col gap-1",
                      "rounded-[var(--radius)] p-3",
                      "text-sm transition-colors duration-[var(--transition-base)] select-none",
                      i === activeIndex
                        ? "bg-[var(--color-muted)] text-[var(--color-foreground)]"
                        : "text-[var(--color-muted-foreground)] hover:bg-[var(--color-muted)] hover:text-[var(--color-foreground)]",
                    )}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-semibold text-sm leading-snug tracking-tight text-[var(--color-foreground)]">
                        {item.title}
                      </span>
                      <Badge
                        variant={KIND_VARIANTS[item.kind]}
                        className="font-mono text-[9px] uppercase"
                      >
                        {item.kind}
                      </Badge>
                    </div>

                    <div className="flex items-center gap-2 font-mono text-xs text-[var(--color-muted-foreground)]">
                      <span>{item.subtitle}</span>
                      <span>·</span>
                      <span className="uppercase text-[10px]">
                        {item.lifecycleStage}
                      </span>
                      <span>·</span>
                      <span className="text-[10px]">{item.version}</span>
                    </div>

                    {/* Relationship Telemetry (e.g. "4 Research · 2 Experiments · 3 Insights") */}
                    <div className="mt-1 flex items-center justify-between font-mono text-[10px] font-medium text-[var(--color-muted-foreground)]">
                      <span>
                        <strong className="text-[var(--color-foreground)] font-semibold">
                          Topology:
                        </strong>{" "}
                        {relTelemetryString}
                      </span>
                      <div className="flex items-center gap-2">
                        <Link
                          href={`/observatory?node=${item.id}`}
                          onClick={(e) => {
                            e.stopPropagation();
                            onClose();
                          }}
                          className="hidden sm:inline-flex items-center gap-1 rounded-[var(--radius-sm)] border border-[var(--color-border)] px-1.5 py-0.5 text-[9px] text-[var(--color-muted-foreground)] hover:border-[var(--color-foreground)] hover:text-[var(--color-foreground)]"
                          aria-label={`Inspect ${item.title} in Observatory`}
                        >
                          Inspect Map ↗
                        </Link>
                        <ArrowRightIcon />
                      </div>
                    </div>
                  </Link>
                );
              })
            )}
          </div>

          {/* Footer hint */}
          <div className="flex flex-wrap items-center justify-between border-t border-[var(--color-border)] px-4 py-2 font-mono text-[10px] text-[var(--color-muted-foreground)] gap-2">
            <div className="flex items-center gap-3">
              <span>↑↓ Navigate</span>
              <span>↵ Open</span>
              <span>Alt+↵ Inspect Map</span>
              <span>Esc Close</span>
            </div>
            <span>Reusing Knowledge Graph (SL-028)</span>
          </div>

          <Dialog.Title className="sr-only">
            Intelligence Search Command Palette
          </Dialog.Title>
          <Dialog.Description className="sr-only">
            Search Systems, Research, Architecture, and Observatory Nodes.
          </Dialog.Description>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
