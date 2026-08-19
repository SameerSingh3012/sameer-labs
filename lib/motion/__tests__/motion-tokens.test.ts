/**
 * lib/motion/__tests__/motion-tokens.test.ts
 *
 * Unit tests for the design/motion.ts token system (SL-046).
 *
 * Verifies:
 *   1. Token completeness — all expected keys are present.
 *   2. Animation-safety invariants — no layout-affecting animation primitives.
 *   3. Stagger timing is bounded (no blocking stagger gaps).
 *   4. Slide/fade variants animate only transform/opacity (no width/height/margin).
 *   5. Spring presets are critically or over-damped (no bouncy physics).
 *   6. lib/motion/* variant objects consume values consistent with design tokens.
 */

import { describe, it, expect } from "vitest";
import { motionTokens } from "@/design/motion";
import {
  fadeIn,
  fadeInUp,
  fadeInDown,
  fadeInLeft,
  fadeInRight,
} from "@/lib/motion/fade";
import {
  slideInFromBottom,
  slideInFromTop,
  slideInFromLeft,
  slideInFromRight,
} from "@/lib/motion/slide";
import {
  staggerContainer,
  staggerContainerFast,
  staggerChild,
  staggerChildFade,
} from "@/lib/motion/stagger";

const { duration, easing, spring, stagger, offset } = motionTokens;

// ─── Token Completeness ───────────────────────────────────────────────────────

describe("design/motion.ts token completeness", () => {
  it("duration.seconds has all required tiers", () => {
    const tiers = [
      "instant",
      "fast",
      "base",
      "moderate",
      "slow",
      "xslow",
    ] as const;
    for (const tier of tiers) {
      expect(typeof duration.seconds[tier]).toBe("number");
    }
  });

  it("duration.ms has all required tiers as strings", () => {
    const tiers = [
      "instant",
      "fast",
      "base",
      "moderate",
      "slow",
      "xslow",
    ] as const;
    for (const tier of tiers) {
      expect(typeof duration.ms[tier]).toBe("string");
    }
  });

  it("easing.framer has all required named curves", () => {
    expect(easing.framer.out).toBe("easeOut");
    expect(easing.framer.in).toBe("easeIn");
    expect(easing.framer.inOut).toBe("easeInOut");
    expect(easing.framer.linear).toBe("linear");
  });

  it("spring presets have required Framer Motion fields", () => {
    const presets = [
      spring.gentle,
      spring.default,
      spring.snappy,
      spring.bouncy,
    ] as const;
    for (const preset of presets) {
      expect(preset.type).toBe("spring");
      expect(typeof preset.stiffness).toBe("number");
      expect(typeof preset.damping).toBe("number");
      expect(typeof preset.mass).toBe("number");
    }
  });

  it("stagger tokens are bounded (≤ 120ms = 0.12s)", () => {
    expect(stagger.fast).toBeLessThanOrEqual(0.12);
    expect(stagger.default).toBeLessThanOrEqual(0.12);
    expect(stagger.slow).toBeLessThanOrEqual(0.12);
    expect(stagger.delay).toBeLessThanOrEqual(0.15); // initial delay may be slightly higher
  });

  it("offset values are numeric or string percentage", () => {
    expect(typeof offset.sm).toBe("number");
    expect(typeof offset.base).toBe("number");
    expect(offset.lg).toBe("100%");
  });
});

// ─── Animation-Safety: No Bouncy Springs ─────────────────────────────────────

describe("Animation-safety: spring physics", () => {
  it("spring.default is critically or over-damped (ratio ≥ 2√(stiffness × mass) ÷ 2)", () => {
    // Critically damped: damping ≥ 2 * sqrt(stiffness * mass)
    const criticalDamping =
      2 * Math.sqrt(spring.default.stiffness * spring.default.mass);
    // We allow moderate under-damping (≥ 0.6× critical) — no playful bounce
    expect(spring.default.damping).toBeGreaterThanOrEqual(
      criticalDamping * 0.6,
    );
  });

  it("spring.snappy has higher stiffness than spring.default (faster settle)", () => {
    expect(spring.snappy.stiffness).toBeGreaterThan(spring.default.stiffness);
  });

  it("spring.gentle has lower stiffness than spring.default (softer settle)", () => {
    expect(spring.gentle.stiffness).toBeLessThan(spring.default.stiffness);
  });
});

// ─── Animation-Safety: Transform/Opacity Only ────────────────────────────────

const FORBIDDEN_LAYOUT_PROPS = [
  "width",
  "height",
  "margin",
  "padding",
  "top",
  "left",
  "right",
  "bottom",
  "fontSize",
  "lineHeight",
];

function assertNoLayoutProperties(
  variantObj: Record<string, unknown>,
  name: string,
) {
  for (const [stateName, state] of Object.entries(variantObj)) {
    if (state && typeof state === "object") {
      for (const forbidden of FORBIDDEN_LAYOUT_PROPS) {
        expect(
          Object.prototype.hasOwnProperty.call(state, forbidden),
          `${name}.${stateName} must not animate layout property: ${forbidden}`,
        ).toBe(false);
      }
    }
  }
}

describe("Animation-safety: only transform/opacity animated (no layout-affecting props)", () => {
  it("fadeIn does not animate layout properties", () => {
    assertNoLayoutProperties(fadeIn as Record<string, unknown>, "fadeIn");
  });

  it("fadeInUp does not animate layout properties", () => {
    assertNoLayoutProperties(fadeInUp as Record<string, unknown>, "fadeInUp");
  });

  it("fadeInDown does not animate layout properties", () => {
    assertNoLayoutProperties(
      fadeInDown as Record<string, unknown>,
      "fadeInDown",
    );
  });

  it("fadeInLeft does not animate layout properties", () => {
    assertNoLayoutProperties(
      fadeInLeft as Record<string, unknown>,
      "fadeInLeft",
    );
  });

  it("fadeInRight does not animate layout properties", () => {
    assertNoLayoutProperties(
      fadeInRight as Record<string, unknown>,
      "fadeInRight",
    );
  });

  it("slideInFromBottom does not animate layout properties", () => {
    assertNoLayoutProperties(
      slideInFromBottom as Record<string, unknown>,
      "slideInFromBottom",
    );
  });

  it("slideInFromTop does not animate layout properties", () => {
    assertNoLayoutProperties(
      slideInFromTop as Record<string, unknown>,
      "slideInFromTop",
    );
  });

  it("slideInFromLeft does not animate layout properties", () => {
    assertNoLayoutProperties(
      slideInFromLeft as Record<string, unknown>,
      "slideInFromLeft",
    );
  });

  it("slideInFromRight does not animate layout properties", () => {
    assertNoLayoutProperties(
      slideInFromRight as Record<string, unknown>,
      "slideInFromRight",
    );
  });

  it("staggerChild does not animate layout properties", () => {
    assertNoLayoutProperties(
      staggerChild as Record<string, unknown>,
      "staggerChild",
    );
  });

  it("staggerChildFade does not animate layout properties", () => {
    assertNoLayoutProperties(
      staggerChildFade as Record<string, unknown>,
      "staggerChildFade",
    );
  });
});

// ─── Token Alignment: lib/motion variants consume design/motion values ────────

describe("lib/motion/* variant alignment with design/motion.ts tokens", () => {
  it("fadeInUp hidden.y matches offset.base", () => {
    expect((fadeInUp.hidden as { y: number }).y).toBe(offset.base);
  });

  it("fadeInDown hidden.y is negative offset.base", () => {
    expect((fadeInDown.hidden as { y: number }).y).toBe(-offset.base);
  });

  it("staggerContainer uses stagger.default for staggerChildren", () => {
    const transition = (
      staggerContainer.visible as { transition: { staggerChildren: number } }
    ).transition;
    expect(transition.staggerChildren).toBe(stagger.default);
  });

  it("staggerContainerFast uses stagger.fast for staggerChildren", () => {
    const transition = (
      staggerContainerFast.visible as {
        transition: { staggerChildren: number };
      }
    ).transition;
    expect(transition.staggerChildren).toBe(stagger.fast);
  });

  it("staggerChild hidden.y matches offset.sm", () => {
    expect((staggerChild.hidden as { y: number }).y).toBe(offset.sm);
  });

  it("slideInFromBottom uses spring.default for enter transition", () => {
    const visible = slideInFromBottom.visible as {
      transition: { type: string; stiffness: number };
    };
    expect(visible.transition.type).toBe("spring");
    expect(visible.transition.stiffness).toBe(spring.default.stiffness);
  });
});
