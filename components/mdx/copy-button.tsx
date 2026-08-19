/**
 * components/mdx/copy-button.tsx
 *
 * Client Component — clipboard copy button for code blocks.
 *
 * Kept intentionally isolated so that the parent `CodeBlock` can remain
 * a pure async Server Component (Shiki runs at build/request time on the
 * server; no client JS is needed for highlighting).
 */

"use client";

import { useState, useCallback } from "react";

// ─── Types ────────────────────────────────────────────────────────────────────

interface CopyButtonProps {
  /** The plain-text source code to write to the clipboard. */
  code: string;
}

// ─── Component ────────────────────────────────────────────────────────────────

/**
 * Renders a button that copies `code` to the system clipboard.
 * Shows a transient "Copied!" confirmation for 2 seconds after success.
 *
 * @param props.code - The text content to copy.
 */
export function CopyButton({ code }: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API may be unavailable in insecure contexts — fail silently.
    }
  }, [code]);

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={copied ? "Copied to clipboard" : "Copy code to clipboard"}
      className={[
        "absolute right-3 top-3 z-10",
        "rounded-[var(--radius-sm)] px-2.5 py-1",
        "text-xs font-medium",
        "border border-[var(--color-border)]",
        "bg-[var(--color-card)] text-[var(--color-muted-foreground)]",
        "transition-colors duration-[var(--transition-base)]",
        "hover:bg-[var(--color-muted)] hover:text-[var(--color-foreground)]",
        "focus-visible:outline focus-visible:outline-2",
        "focus-visible:outline-[var(--color-foreground)]",
        "focus-visible:outline-offset-2",
      ].join(" ")}
    >
      {copied ? "Copied!" : "Copy"}
    </button>
  );
}
