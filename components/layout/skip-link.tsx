import { cn } from "@/lib/utils";

/**
 * Accessibility: Skip to main content link.
 * The first focusable element on every page — must be rendered before <Navbar>.
 * Visually hidden until focused via keyboard (focus-visible, not focus).
 */
function SkipLink() {
  return (
    <a
      href="#main-content"
      className={cn(
        // Position
        "fixed left-4 top-4 z-[100]",
        // Shape & type
        "rounded-[var(--radius)] px-4 py-2",
        "text-sm font-medium",
        // Colours
        "bg-[var(--color-background)] text-[var(--color-foreground)]",
        "border border-[var(--color-border)] shadow-md",
        // Hidden by default — revealed on keyboard focus only
        "-translate-y-20 opacity-0",
        "transition-all duration-150",
        "focus-visible:translate-y-0 focus-visible:opacity-100",
        "focus-visible:outline-none focus-visible:ring-2",
        "focus-visible:ring-[var(--color-foreground)]",
      )}
    >
      Skip to main content
    </a>
  );
}

export { SkipLink };
