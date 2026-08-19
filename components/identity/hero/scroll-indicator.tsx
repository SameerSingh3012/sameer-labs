"use client";

/**
 * components/identity/hero/scroll-indicator.tsx
 *
 * ScrollIndicator — a subtle downward affordance at the bottom of the hero.
 *
 * Visual: a short vertical line with a descending animated dot.
 * Semantic: communicates "more content below" without explicit text.
 *
 * Client Component — Framer Motion loop animation.
 * Hides when user has scrolled past the hero (via IntersectionObserver).
 * Reduced motion: renders static, no animation.
 */

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { motionTokens } from "@/design/motion";

const { duration, easing } = motionTokens;

// ─── Component ────────────────────────────────────────────────────────────────

/**
 * Renders the scroll indicator at the bottom of the hero section.
 * The dot animates downward on a loop to suggest scrollability.
 */
export function ScrollIndicator() {
  const prefersReduced = useReducedMotion();
  const [visible, setVisible] = React.useState(true);
  const ref = React.useRef<HTMLDivElement>(null);

  // Hide once the user scrolls past the indicator
  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        // Hide when the indicator scrolls off the top of the viewport
        if (!entry.isIntersecting && (entry.boundingClientRect.top ?? 0) < 0) {
          setVisible(false);
        } else {
          setVisible(true);
        }
      },
      { threshold: 0 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  if (!visible) return null;

  return (
    <div ref={ref} className="flex flex-col items-center" aria-hidden="true">
      {/* Track line */}
      <div
        className={[
          "relative w-px h-12",
          "bg-[var(--color-border)]",
          "overflow-hidden",
        ].join(" ")}
      >
        {/* Animated dot — descends along the track */}
        {!prefersReduced ? (
          <motion.div
            className="absolute top-0 left-0 w-full"
            animate={{ y: ["0%", "100%"] }}
            transition={{
              repeat: Infinity,
              repeatType: "loop",
              duration: duration.seconds.slow * 3,
              ease: easing.framer.inOut,
            }}
          >
            <div
              className={[
                "h-4 w-px",
                "bg-gradient-to-b",
                "from-transparent via-[var(--color-muted-foreground)] to-transparent",
              ].join(" ")}
            />
          </motion.div>
        ) : null}
      </div>

      {/* Label */}
      <p
        className={[
          "mt-2 font-mono text-[9px] uppercase tracking-[0.2em]",
          "text-[var(--color-border)]",
        ].join(" ")}
      >
        Scroll
      </p>
    </div>
  );
}
