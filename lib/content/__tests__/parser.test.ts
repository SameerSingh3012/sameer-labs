/**
 * lib/content/__tests__/parser.test.ts
 *
 * Unit tests for lib/content/parser.ts (SL-038).
 *
 * All inputs are inline raw MDX strings — no filesystem access.
 * Tests validate the Zod schema contracts for every content collection.
 *
 * Key invariant: the slug is ALWAYS injected from the filename argument, never
 * from the frontmatter YAML.  Every test that reads `frontmatter.slug`
 * must assert it matches the argument passed to the parser function.
 */

import { describe, it, expect } from "vitest";
import {
  parseResearch,
  parseProject,
  parseBlogPost,
  parseArchitectureDoc,
  parseSimpleContent,
} from "@/lib/content/parser";

// ─── Helpers ──────────────────────────────────────────────────────────────────

/** Minimal valid research frontmatter as a raw MDX string. */
const VALID_RESEARCH_MDX = `---
title: "Document Uncertainty"
program: "ai-systems"
question: "How should pipelines surface uncertainty?"
hypothesis: "Field-level confidence envelopes reduce silent errors."
lifecycleStage: "experiment"
confidenceState: "emerging"
version: "v1.1.0"
status: "active"
started: "2025-01-15"
updated: "2025-07-10"
relatedSystems:
  - "Astra"
relatedResearch:
  - "llm-output-schemas"
---

Body content here.
`;

/** Minimal valid project frontmatter as a raw MDX string. */
const VALID_PROJECT_MDX = `---
title: "Astra Workflow Engine"
description: "A production-grade autonomous workflow engine."
status: "live"
publishedAt: "2025-01-10"
tags:
  - "Python"
primaryTag: "AI Engineering"
coverImage:
  src: "/images/projects/astra/cover.png"
  alt: "Astra system diagram"
  width: 1200
  height: 630
featured: true
---

Project body.
`;

/** Minimal valid blog post frontmatter. */
const VALID_BLOG_MDX = `---
title: "Engineering Intelligence Platforms"
description: "A deep dive into building portfolio-as-product."
publishedAt: "2025-06-01"
featured: false
---

Blog body.
`;

/** Minimal valid architecture doc frontmatter. */
const VALID_ARCH_MDX = `---
title: "Astra System Architecture"
description: "Architecture decisions for the Astra workflow engine."
publishedAt: "2025-04-01"
---

Architecture body.
`;

// ─── parseResearch ────────────────────────────────────────────────────────────

describe("parseResearch()", () => {
  it("parses a fully valid research frontmatter into a typed result", () => {
    const result = parseResearch(VALID_RESEARCH_MDX, "document-uncertainty");

    expect(result.frontmatter.title).toBe("Document Uncertainty");
    expect(result.frontmatter.program).toBe("ai-systems");
    expect(result.frontmatter.question).toBe(
      "How should pipelines surface uncertainty?",
    );
    expect(result.frontmatter.lifecycleStage).toBe("experiment");
    expect(result.frontmatter.confidenceState).toBe("emerging");
    expect(result.frontmatter.version).toBe("v1.1.0");
    expect(result.frontmatter.status).toBe("active");
    expect(result.frontmatter.relatedSystems).toEqual(["Astra"]);
    expect(result.frontmatter.relatedResearch).toEqual(["llm-output-schemas"]);
  });

  it("injects slug from the filename argument, not from YAML", () => {
    const result = parseResearch(VALID_RESEARCH_MDX, "my-custom-slug");
    expect(result.frontmatter.slug).toBe("my-custom-slug");
  });

  it("strips the frontmatter block from body", () => {
    const result = parseResearch(VALID_RESEARCH_MDX, "document-uncertainty");
    expect(result.body).toContain("Body content here.");
    expect(result.body).not.toContain("---");
  });

  it("throws when the required 'question' field is absent", () => {
    const raw = VALID_RESEARCH_MDX.replace(
      /^question: .+$/m,
      "", // remove the question line
    );
    expect(() => parseResearch(raw, "bad-slug")).toThrow(/question/i);
  });

  it("throws when lifecycleStage has an invalid enum value", () => {
    const raw = VALID_RESEARCH_MDX.replace(
      'lifecycleStage: "experiment"',
      'lifecycleStage: "launch"',
    );
    expect(() => parseResearch(raw, "bad-slug")).toThrow(/lifecycleStage/i);
  });

  it("includes the slug in the error message when validation fails", () => {
    const raw = VALID_RESEARCH_MDX.replace(/^question: .+$/m, "");
    expect(() => parseResearch(raw, "error-slug")).toThrow(/error-slug/);
  });

  it("defaults relatedSystems to [] when absent", () => {
    const raw = VALID_RESEARCH_MDX.replace(
      /^relatedSystems:\n  - "Astra"\n/m,
      "",
    );
    const result = parseResearch(raw, "defaults-slug");
    expect(result.frontmatter.relatedSystems).toEqual([]);
  });

  it("defaults version to 'v1.0.0' when absent", () => {
    const raw = VALID_RESEARCH_MDX.replace(/^version: .+$/m, "");
    const result = parseResearch(raw, "defaults-slug");
    expect(result.frontmatter.version).toBe("v1.0.0");
  });
});

// ─── parseProject ─────────────────────────────────────────────────────────────

describe("parseProject()", () => {
  it("parses a fully valid project frontmatter", () => {
    const result = parseProject(VALID_PROJECT_MDX, "astra");

    expect(result.frontmatter.title).toBe("Astra Workflow Engine");
    expect(result.frontmatter.status).toBe("live");
    expect(result.frontmatter.primaryTag).toBe("AI Engineering");
    expect(result.frontmatter.coverImage.src).toBe(
      "/images/projects/astra/cover.png",
    );
    expect(result.frontmatter.coverImage.width).toBe(1200);
  });

  it("injects slug from the filename argument", () => {
    const result = parseProject(VALID_PROJECT_MDX, "astra");
    expect(result.frontmatter.slug).toBe("astra");
  });

  it("throws when the required 'coverImage' object is absent", () => {
    const raw = VALID_PROJECT_MDX.replace(/^coverImage:.*$/m, "")
      .replace(/^  src:.*$/m, "")
      .replace(/^  alt:.*$/m, "")
      .replace(/^  width:.*$/m, "")
      .replace(/^  height:.*$/m, "");
    expect(() => parseProject(raw, "bad-project")).toThrow(/coverImage/i);
  });

  it("defaults 'draft' to false when absent", () => {
    const result = parseProject(VALID_PROJECT_MDX, "astra");
    expect(result.frontmatter.draft).toBe(false);
  });

  it("defaults 'featured' to false when absent", () => {
    const raw = VALID_PROJECT_MDX.replace(/^featured: true$/m, "");
    const result = parseProject(raw, "astra");
    expect(result.frontmatter.featured).toBe(false);
  });
});

// ─── parseBlogPost ────────────────────────────────────────────────────────────

describe("parseBlogPost()", () => {
  it("parses a fully valid blog post frontmatter", () => {
    const result = parseBlogPost(VALID_BLOG_MDX, "engineering-platforms");

    expect(result.frontmatter.title).toBe("Engineering Intelligence Platforms");
    expect(result.frontmatter.featured).toBe(false);
    expect(result.frontmatter.slug).toBe("engineering-platforms");
  });

  it("defaults tags to [] when absent", () => {
    const result = parseBlogPost(VALID_BLOG_MDX, "engineering-platforms");
    expect(result.frontmatter.tags).toEqual([]);
  });

  it("throws when required 'title' field is absent", () => {
    const raw = VALID_BLOG_MDX.replace(/^title: .+$/m, "");
    expect(() => parseBlogPost(raw, "bad-post")).toThrow(/title/i);
  });
});

// ─── parseArchitectureDoc ─────────────────────────────────────────────────────

describe("parseArchitectureDoc()", () => {
  it("parses a valid architecture doc frontmatter", () => {
    const result = parseArchitectureDoc(VALID_ARCH_MDX, "astra-architecture");

    expect(result.frontmatter.title).toBe("Astra System Architecture");
    expect(result.frontmatter.slug).toBe("astra-architecture");
  });

  it("defaults diagramCount to 0 when absent", () => {
    const result = parseArchitectureDoc(VALID_ARCH_MDX, "astra-architecture");
    expect(result.frontmatter.diagramCount).toBe(0);
  });

  it("parses diagramCount correctly when present", () => {
    const raw = VALID_ARCH_MDX.replace(
      "---\n\nArchitecture body.",
      "diagramCount: 4\n---\n\nArchitecture body.",
    );
    const result = parseArchitectureDoc(raw, "astra-architecture");
    expect(result.frontmatter.diagramCount).toBe(4);
  });
});

// ─── parseSimpleContent ───────────────────────────────────────────────────────

describe("parseSimpleContent()", () => {
  const VALID_SIMPLE_MDX = `---
title: "A Simple Note"
description: "Short description."
publishedAt: "2025-05-01"
---

Note body.
`;

  it("parses valid simple frontmatter", () => {
    const result = parseSimpleContent(VALID_SIMPLE_MDX, "simple-note");

    expect(result.frontmatter.title).toBe("A Simple Note");
    expect(result.frontmatter.slug).toBe("simple-note");
    expect(result.body).toContain("Note body.");
  });

  it("defaults tags to [] when absent", () => {
    const result = parseSimpleContent(VALID_SIMPLE_MDX, "simple-note");
    expect(result.frontmatter.tags).toEqual([]);
  });
});
