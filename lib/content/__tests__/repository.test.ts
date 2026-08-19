/**
 * lib/content/__tests__/repository.test.ts
 *
 * Unit tests for lib/content/repository.ts (SL-038).
 *
 * Tests the sort contracts and null-on-miss contract.
 * lib/content/filesystem.ts is mocked to avoid real disk I/O.
 * Raw MDX content is provided as inline strings.
 */

import { describe, it, expect, vi, beforeEach } from "vitest";

// ─── Mock filesystem module BEFORE importing repository ───────────────────────

vi.mock("@/lib/content/filesystem", () => ({
  getSlugsForCollection: vi.fn(),
  readContentFile: vi.fn(),
}));

import {
  getAllProjects,
  getProjectBySlug,
  getAllResearch,
  getResearchBySlug,
} from "@/lib/content/repository";
import {
  getSlugsForCollection,
  readContentFile,
} from "@/lib/content/filesystem";

const mockGetSlugs = vi.mocked(getSlugsForCollection);
const mockReadFile = vi.mocked(readContentFile);

// ─── Fixture MDX content ──────────────────────────────────────────────────────

/** Older project — should appear AFTER newer-project when sorted desc. */
const OLDER_PROJECT_MDX = `---
title: "Older Project"
description: "An older project."
status: "live"
publishedAt: "2025-01-10"
tags: []
primaryTag: "TypeScript"
coverImage:
  src: "/cover.png"
  alt: "cover"
  width: 1200
  height: 630
featured: false
---
Older project body.
`;

/** Newer project — should appear FIRST when sorted desc. */
const NEWER_PROJECT_MDX = `---
title: "Newer Project"
description: "A newer project."
status: "in-progress"
publishedAt: "2025-08-01"
tags: []
primaryTag: "Python"
coverImage:
  src: "/cover-new.png"
  alt: "cover new"
  width: 1200
  height: 630
featured: true
---
Newer project body.
`;

/** Malformed project — missing required 'coverImage' — should be skipped with warning. */
const MALFORMED_PROJECT_MDX = `---
title: "Malformed Project"
description: "Missing coverImage."
status: "live"
publishedAt: "2025-06-01"
tags: []
primaryTag: "Python"
featured: false
---
Malformed body.
`;

/** Valid research with 'updated' field. */
const OLDER_RESEARCH_MDX = `---
title: "Older Research"
program: "ai-systems"
question: "Older question?"
hypothesis: "Older hypothesis."
lifecycleStage: "experiment"
confidenceState: "exploring"
version: "v1.0.0"
status: "active"
started: "2025-01-01"
updated: "2025-03-01"
relatedSystems: []
relatedResearch: []
---
Older body.
`;

const NEWER_RESEARCH_MDX = `---
title: "Newer Research"
program: "content-infrastructure"
question: "Newer question?"
hypothesis: "Newer hypothesis."
lifecycleStage: "discover"
confidenceState: "supported"
version: "v1.2.0"
status: "active"
started: "2025-02-01"
updated: "2025-08-01"
relatedSystems: []
relatedResearch: []
---
Newer body.
`;

// ─── Tests ────────────────────────────────────────────────────────────────────

beforeEach(() => {
  vi.clearAllMocks();
  // Suppress console.warn so malformed-file tests don't pollute test output
  vi.spyOn(console, "warn").mockImplementation(() => undefined);
});

describe("getAllProjects()", () => {
  it("returns projects sorted by publishedAt descending (newest first)", async () => {
    mockGetSlugs.mockResolvedValue(["older-project", "newer-project"]);
    mockReadFile
      .mockImplementationOnce(() => OLDER_PROJECT_MDX) // older-project
      .mockImplementationOnce(() => NEWER_PROJECT_MDX); // newer-project

    const results = await getAllProjects();

    expect(results).toHaveLength(2);
    expect(results[0].frontmatter.slug).toBe("newer-project");
    expect(results[1].frontmatter.slug).toBe("older-project");
  });

  it("injects slug from the collection enumeration, not from YAML", async () => {
    mockGetSlugs.mockResolvedValue(["newer-project"]);
    mockReadFile.mockReturnValue(NEWER_PROJECT_MDX);

    const results = await getAllProjects();
    expect(results[0].frontmatter.slug).toBe("newer-project");
  });

  it("skips a malformed file and still returns valid items (partial failure isolation)", async () => {
    mockGetSlugs.mockResolvedValue(["valid-project", "malformed-project"]);
    mockReadFile
      .mockImplementationOnce(() => NEWER_PROJECT_MDX) // valid
      .mockImplementationOnce(() => MALFORMED_PROJECT_MDX); // malformed (missing coverImage)

    const results = await getAllProjects();

    // Only the valid project should be returned
    expect(results).toHaveLength(1);
    expect(results[0].frontmatter.slug).toBe("valid-project");
  });

  it("logs a warning (not an error) when a file fails to parse", async () => {
    mockGetSlugs.mockResolvedValue(["malformed-project"]);
    mockReadFile.mockReturnValue(MALFORMED_PROJECT_MDX);

    await getAllProjects();

    expect(console.warn).toHaveBeenCalledOnce();
  });
});

describe("getProjectBySlug()", () => {
  it("returns a parsed project when the slug matches an existing file", () => {
    mockReadFile.mockReturnValue(NEWER_PROJECT_MDX);

    const result = getProjectBySlug("newer-project");

    expect(result).not.toBeNull();
    expect(result?.frontmatter.slug).toBe("newer-project");
    expect(result?.frontmatter.title).toBe("Newer Project");
  });

  it("returns null (not throws) when the slug does not exist", () => {
    // readContentFile throws when file not found — repository catches and returns null
    mockReadFile.mockImplementation(() => {
      throw new Error("Content file not found");
    });

    const result = getProjectBySlug("nonexistent-project");
    expect(result).toBeNull();
  });
});

describe("getAllResearch()", () => {
  it("sorts research entries by 'updated' field descending, not 'publishedAt'", async () => {
    mockGetSlugs.mockResolvedValue(["older-research", "newer-research"]);
    mockReadFile
      .mockImplementationOnce(() => OLDER_RESEARCH_MDX) // updated: 2025-03-01
      .mockImplementationOnce(() => NEWER_RESEARCH_MDX); // updated: 2025-08-01

    const results = await getAllResearch();

    expect(results).toHaveLength(2);
    // Newer updated date (2025-08-01) should be first
    expect(results[0].frontmatter.slug).toBe("newer-research");
    expect(results[1].frontmatter.slug).toBe("older-research");
  });
});

describe("getResearchBySlug()", () => {
  it("returns a parsed research entry when the slug matches", () => {
    mockReadFile.mockReturnValue(NEWER_RESEARCH_MDX);

    const result = getResearchBySlug("newer-research");

    expect(result).not.toBeNull();
    expect(result?.frontmatter.slug).toBe("newer-research");
  });

  it("returns null when the research slug does not exist", () => {
    mockReadFile.mockImplementation(() => {
      throw new Error("Content file not found");
    });

    const result = getResearchBySlug("nonexistent");
    expect(result).toBeNull();
  });
});
