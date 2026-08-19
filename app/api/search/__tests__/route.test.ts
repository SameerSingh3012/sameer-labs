/**
 * app/api/search/__tests__/route.test.ts
 *
 * Integration tests for the /api/search route handler (SL-029 / SL-038).
 *
 * searchKnowledgeGraph() is mocked via vi.mock so the test doesn't require
 * a real Knowledge Graph or filesystem.  The test exercises the HTTP layer:
 * query-string parsing, response shape, and status code.
 *
 * Next.js 16 ships its own Request/Response implementation (based on the Web
 * Fetch API / undici). These globals are available in the Node test
 * environment without additional polyfills.
 */

import { describe, it, expect, vi, beforeEach } from "vitest";

// ─── Mock the search module BEFORE importing the route handler ────────────────

vi.mock("@/lib/search/score", () => ({
  searchKnowledgeGraph: vi.fn(),
}));

import { GET } from "@/app/api/search/route";
import { searchKnowledgeGraph } from "@/lib/search/score";
import type { SearchResultItem } from "@/lib/search/score";

// ─── Typed mock reference ─────────────────────────────────────────────────────

const mockSearch = vi.mocked(searchKnowledgeGraph);

// ─── Fixture result items ─────────────────────────────────────────────────────

function makeResult(id: string): SearchResultItem {
  return {
    id,
    kind: "system",
    title: `Title: ${id}`,
    subtitle: `Subtitle: ${id}`,
    lifecycleStage: "engineer",
    version: "v1.0.0",
    lastEvolution: "2025-08-01",
    href: `/projects/${id}`,
    tags: [],
    researchCount: 0,
    experimentCount: 0,
    insightCount: 0,
    systemCount: 0,
    articleCount: 0,
    score: 100,
  };
}

const ASTRA_RESULT = makeResult("astra");
const PRANAQUANT_RESULT = makeResult("pranaquant");
const ALL_RESULTS = [ASTRA_RESULT, PRANAQUANT_RESULT];

// ─── Helper to build a real Request object ────────────────────────────────────

function buildRequest(query: string): Request {
  const url = `http://localhost:3000/api/search?q=${encodeURIComponent(query)}`;
  return new Request(url);
}

function buildRequestNoQ(): Request {
  return new Request("http://localhost:3000/api/search");
}

// ─── Tests ────────────────────────────────────────────────────────────────────

beforeEach(() => {
  vi.clearAllMocks();
});

describe("GET /api/search", () => {
  it("returns HTTP 200 with JSON body", async () => {
    mockSearch.mockResolvedValue([ASTRA_RESULT]);

    const response = await GET(buildRequest("astra"));

    expect(response.status).toBe(200);
    const body = await response.json();
    expect(Array.isArray(body)).toBe(true);
  });

  it("passes the 'q' query parameter value to searchKnowledgeGraph()", async () => {
    mockSearch.mockResolvedValue([ASTRA_RESULT]);

    await GET(buildRequest("astra"));

    expect(mockSearch).toHaveBeenCalledWith("astra");
  });

  it("returns all results when 'q' is an empty string", async () => {
    mockSearch.mockResolvedValue(ALL_RESULTS);

    const response = await GET(buildRequest(""));
    const body: SearchResultItem[] = await response.json();

    expect(body).toHaveLength(2);
    expect(mockSearch).toHaveBeenCalledWith("");
  });

  it("defaults 'q' to empty string when the parameter is absent from the URL", async () => {
    mockSearch.mockResolvedValue(ALL_RESULTS);

    await GET(buildRequestNoQ());

    // When q is absent, the route falls back to "" via ?? ""
    expect(mockSearch).toHaveBeenCalledWith("");
  });

  it("returns the correct result shape for a matching query", async () => {
    mockSearch.mockResolvedValue([ASTRA_RESULT]);

    const response = await GET(buildRequest("astra"));
    const body: SearchResultItem[] = await response.json();

    expect(body[0].id).toBe("astra");
    expect(body[0].kind).toBe("system");
    expect(body[0].score).toBe(100);
  });

  it("returns an empty array when no results match", async () => {
    mockSearch.mockResolvedValue([]);

    const response = await GET(buildRequest("zzzznothing"));
    const body: SearchResultItem[] = await response.json();

    expect(body).toHaveLength(0);
  });
});
