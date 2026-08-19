"use client";

/**
 * hooks/use-arrival.ts
 *
 * Controls whether the Arrival Experience should play and when it completes.
 *
 * Behaviour:
 *   - Checks sessionStorage on mount. If "arrival-complete" is set, skip.
 *   - Respects `prefers-reduced-motion`. When reduced motion is preferred,
 *     the experience completes instantly (0ms) and writes the session key.
 *   - After `ARRIVAL_DURATION_MS`, marks the experience complete, writes
 *     the session key, and calls back.
 *   - Exposes a `skip()` function the Skip button calls to complete early.
 *
 * sessionStorage key: "sl-arrival-complete"
 * (scoped to the Sameer Labs domain to avoid conflicts with embeds)
 */

import * as React from "react";
import { useReducedMotion } from "framer-motion";
import { ARRIVAL_DURATION_MS } from "@/lib/animation/arrival";

const SESSION_KEY = "sl-arrival-complete";

export interface UseArrivalReturn {
  /** Whether the arrival screen should render. */
  shouldPlay: boolean;
  /** Whether the animation is in the dissolve (exit) phase. */
  isDissolving: boolean;
  /** Whether the experience has fully completed (screen unmounted). */
  isComplete: boolean;
  /** Call to immediately skip and complete the experience. */
  skip: () => void;
}

/**
 * Manages the Arrival Experience lifecycle.
 *
 * @returns State and controls for the arrival screen.
 */
export function useArrival(): UseArrivalReturn {
  const prefersReduced = useReducedMotion();

  // Determine initial state synchronously before first render.
  // sessionStorage is only available client-side, so we initialise to
  // "should play" and correct on mount via useEffect.
  const [shouldPlay, setShouldPlay] = React.useState(true);
  const [isDissolving, setIsDissolving] = React.useState(false);
  const [isComplete, setIsComplete] = React.useState(false);

  const completeRef = React.useRef(false);

  const complete = React.useCallback(() => {
    if (completeRef.current) return;
    completeRef.current = true;

    try {
      sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      // sessionStorage unavailable (private browsing, storage quota) — ignore.
    }

    // Dissolve phase: set isDissolving first so components animate out,
    // then unmount after the dissolve duration.
    setIsDissolving(true);

    const dissolveMs = 600; // matches PHASES.dissolveStart → end
    setTimeout(() => {
      setIsComplete(true);
      setShouldPlay(false);
    }, dissolveMs);
  }, []);

  React.useEffect(() => {
    // Check if already completed this session
    try {
      if (sessionStorage.getItem(SESSION_KEY)) {
        setShouldPlay(false);
        setIsComplete(true);
        return;
      }
    } catch {
      // Ignore
    }

    // Reduced motion: complete instantly without animating
    if (prefersReduced) {
      complete();
      return;
    }

    // Schedule automatic completion after the full duration
    const timer = setTimeout(complete, ARRIVAL_DURATION_MS);
    return () => clearTimeout(timer);
  }, [prefersReduced, complete]);

  const skip = React.useCallback(() => {
    complete();
  }, [complete]);

  return { shouldPlay, isDissolving, isComplete, skip };
}
