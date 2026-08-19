/**
 * lib/__tests__/utils.test.ts
 *
 * Unit tests for lib/utils.ts (SL-038).
 *
 * Pure functions only — no mocking required.
 * Tests are ordered to mirror the export order in utils.ts.
 */

import { describe, it, expect, afterEach } from "vitest";
import {
  cn,
  formatDate,
  estimateReadingTime,
  normaliseTag,
  truncate,
  absoluteUrl,
} from "@/lib/utils";

// ─── cn ───────────────────────────────────────────────────────────────────────

describe("cn()", () => {
  it("returns an empty string when called with no arguments", () => {
    expect(cn()).toBe("");
  });

  it("passes through a single class name unchanged", () => {
    expect(cn("text-sm")).toBe("text-sm");
  });

  it("merges multiple class names with a space", () => {
    expect(cn("text-sm", "font-bold")).toBe("text-sm font-bold");
  });

  it("resolves Tailwind conflicts — last padding wins", () => {
    // tailwind-merge collapses px-2 and px-4 into the last one
    expect(cn("px-2", "px-4")).toBe("px-4");
  });

  it("omits falsy conditional classes", () => {
    expect(cn("text-sm", false && "hidden", undefined, null, "font-mono")).toBe(
      "text-sm font-mono",
    );
  });

  it("handles object syntax from clsx", () => {
    expect(cn({ "text-red-500": true, "text-blue-500": false })).toBe(
      "text-red-500",
    );
  });
});

// ─── formatDate ───────────────────────────────────────────────────────────────

describe("formatDate()", () => {
  it("formats a valid ISO date string with default long options", () => {
    // Default options: { year: 'numeric', month: 'long', day: 'numeric' }
    const result = formatDate("2025-08-01");
    // en-US locale → "August 1, 2025"
    expect(result).toBe("August 1, 2025");
  });

  it("respects custom format options", () => {
    const result = formatDate("2025-08-01", {
      year: "numeric",
      month: "short",
    });
    // "Aug 2025"
    expect(result).toBe("Aug 2025");
  });

  it("handles ISO strings with time component", () => {
    const result = formatDate("2025-01-15T00:00:00.000Z");
    // Should not throw; exact output depends on UTC offset but must be a string
    expect(typeof result).toBe("string");
    expect(result.length).toBeGreaterThan(0);
  });
});

// ─── estimateReadingTime ──────────────────────────────────────────────────────

describe("estimateReadingTime()", () => {
  it("returns 1 for an empty string", () => {
    expect(estimateReadingTime("")).toBe(1);
  });

  it("returns 1 for whitespace-only input", () => {
    expect(estimateReadingTime("   \n\t  ")).toBe(1);
  });

  it("returns 1 for a short paragraph under 200 words", () => {
    const text = "Hello world ".repeat(10); // 20 words
    expect(estimateReadingTime(text)).toBe(1);
  });

  it("returns 2 for approximately 400 words (2 × 200wpm)", () => {
    // 400 words exactly — 200wpm ÷ 400 = 2 minutes
    const text = "word ".repeat(400);
    expect(estimateReadingTime(text)).toBe(2);
  });

  it("never returns less than 1", () => {
    expect(estimateReadingTime("a")).toBe(1);
  });
});

// ─── normaliseTag ─────────────────────────────────────────────────────────────

describe("normaliseTag()", () => {
  it("lowercases the tag", () => {
    expect(normaliseTag("TypeScript")).toBe("typescript");
  });

  it("replaces spaces with hyphens", () => {
    expect(normaliseTag("System Design")).toBe("system-design");
  });

  it("strips special characters like dots", () => {
    // 'Next.js' → strip '.' → 'nextjs'
    expect(normaliseTag("Next.js")).toBe("nextjs");
  });

  it("trims leading and trailing whitespace", () => {
    expect(normaliseTag("  react  ")).toBe("react");
  });

  it("collapses multiple spaces into a single hyphen", () => {
    expect(normaliseTag("AI   Engineering")).toBe("ai-engineering");
  });

  it("returns an already-normalised tag unchanged", () => {
    expect(normaliseTag("react")).toBe("react");
  });
});

// ─── truncate ─────────────────────────────────────────────────────────────────

describe("truncate()", () => {
  it("returns the string unchanged when it is shorter than maxLength", () => {
    expect(truncate("hello", 10)).toBe("hello");
  });

  it("returns the string unchanged when it equals maxLength exactly", () => {
    expect(truncate("hello", 5)).toBe("hello");
  });

  it("truncates with '...' when the string exceeds maxLength", () => {
    const result = truncate("hello world", 8);
    expect(result).toBe("hello...");
    expect(result.length).toBe(8);
  });

  it("handles maxLength of 3 (minimum meaningful truncation)", () => {
    const result = truncate("abcdef", 3);
    expect(result).toBe("...");
    expect(result.length).toBe(3);
  });
});

// ─── absoluteUrl ─────────────────────────────────────────────────────────────

describe("absoluteUrl()", () => {
  const originalEnv = process.env.NEXT_PUBLIC_SITE_URL;

  afterEach(() => {
    // Restore env after each test
    if (originalEnv === undefined) {
      delete process.env.NEXT_PUBLIC_SITE_URL;
    } else {
      process.env.NEXT_PUBLIC_SITE_URL = originalEnv;
    }
  });

  it("falls back to localhost:3000 when NEXT_PUBLIC_SITE_URL is not set", () => {
    delete process.env.NEXT_PUBLIC_SITE_URL;
    expect(absoluteUrl("/projects")).toBe("http://localhost:3000/projects");
  });

  it("uses the NEXT_PUBLIC_SITE_URL env var as the base when set", () => {
    process.env.NEXT_PUBLIC_SITE_URL = "https://sameerlabs.com";
    expect(absoluteUrl("/projects")).toBe("https://sameerlabs.com/projects");
  });

  it("does not produce a double slash when path already has a leading slash", () => {
    process.env.NEXT_PUBLIC_SITE_URL = "https://sameerlabs.com";
    const result = absoluteUrl("/blog/post-1");
    expect(result).not.toContain("//blog");
    expect(result).toBe("https://sameerlabs.com/blog/post-1");
  });

  it("handles a base URL with a trailing slash correctly", () => {
    process.env.NEXT_PUBLIC_SITE_URL = "https://sameerlabs.com/";
    expect(absoluteUrl("/about")).toBe("https://sameerlabs.com/about");
  });

  it("handles a path without a leading slash", () => {
    process.env.NEXT_PUBLIC_SITE_URL = "https://sameerlabs.com";
    expect(absoluteUrl("contact")).toBe("https://sameerlabs.com/contact");
  });
});
