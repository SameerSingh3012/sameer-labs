"use client";

/**
 * components/observatory/observatory-controls.tsx
 *
 * Floating pan/zoom & view reset controls for The Observatory (SL-041 Evolution).
 *
 * Includes Focus Mode indicator / reset and accessible tooltips.
 */

import { Button } from "@/components/core/button";

// ─── Inline SVGs ──────────────────────────────────────────────────────────────

function PlusIcon() {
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
      <line x1="12" y1="5" x2="12" y2="19" />
      <line x1="5" y1="12" x2="19" y2="12" />
    </svg>
  );
}

function MinusIcon() {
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
    </svg>
  );
}

function ResetIcon() {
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
      <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
      <path d="M3 3v5h5" />
    </svg>
  );
}

function TargetIcon() {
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
      <circle cx="12" cy="12" r="10" />
      <circle cx="12" cy="12" r="6" />
      <circle cx="12" cy="12" r="2" />
    </svg>
  );
}

// ─── Component ────────────────────────────────────────────────────────────────

interface ObservatoryControlsProps {
  isFocusMode: boolean;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onReset: () => void;
  onClearFocus: () => void;
}

export function ObservatoryControls({
  isFocusMode,
  onZoomIn,
  onZoomOut,
  onReset,
  onClearFocus,
}: ObservatoryControlsProps) {
  return (
    <div
      className="absolute bottom-4 left-4 z-20 flex items-center gap-1.5 rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-card)]/90 p-1.5 backdrop-blur-md shadow-md"
      role="toolbar"
      aria-label="Observatory Viewport Controls"
    >
      <Button
        variant="ghost"
        size="icon-sm"
        onClick={onZoomIn}
        aria-label="Zoom in (+ or = key)"
      >
        <PlusIcon />
      </Button>

      <Button
        variant="ghost"
        size="icon-sm"
        onClick={onZoomOut}
        aria-label="Zoom out (- key)"
      >
        <MinusIcon />
      </Button>

      <div className="h-4 w-px bg-[var(--color-border)]" aria-hidden="true" />

      <Button
        variant="ghost"
        size="sm"
        onClick={onReset}
        className="px-2 font-mono text-[10px]"
        aria-label="Reset viewport position and zoom (0 or R key)"
      >
        <ResetIcon />
        <span className="ml-1 hidden sm:inline">Fit</span>
      </Button>

      {isFocusMode && (
        <>
          <div
            className="h-4 w-px bg-[var(--color-border)]"
            aria-hidden="true"
          />
          <Button
            variant="secondary"
            size="sm"
            onClick={onClearFocus}
            className="px-2 font-mono text-[10px] text-[var(--color-primary)] font-semibold"
            aria-label="Clear node focus mode (Esc key)"
          >
            <TargetIcon />
            <span className="ml-1 hidden sm:inline">Focus Active</span>
          </Button>
        </>
      )}
    </div>
  );
}
