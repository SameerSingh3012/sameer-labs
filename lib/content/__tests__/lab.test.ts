/**
 * lib/content/__tests__/lab.test.ts
 *
 * Unit tests for the Engineering Lab schema, queries, and empirical anatomy (SL-043).
 */

import { describe, it, expect } from "vitest";
import { getAllLabExperiments, getLabExperimentBySlug } from "@/config/lab";

describe("Engineering Lab Schema & Queries", () => {
  it("returns all lab experiments with complete empirical anatomy", () => {
    const experiments = getAllLabExperiments();

    expect(experiments.length).toBeGreaterThanOrEqual(4);

    for (const exp of experiments) {
      expect(exp.id).toBeDefined();
      expect(exp.slug).toBeDefined();
      expect(exp.title).toBeDefined();
      expect(exp.description).toBeDefined();
      expect(["active", "archived"]).toContain(exp.status);
      expect([
        "observe",
        "question",
        "experiment",
        "discover",
        "engineer",
        "evolve",
      ]).toContain(exp.lifecycleStage);

      // 4-Stage Empirical Anatomy
      expect(exp.objective).toBeDefined();
      expect(exp.objective.length).toBeGreaterThan(10);
      expect(exp.method).toBeDefined();
      expect(exp.method.length).toBeGreaterThan(10);
      expect(exp.observation).toBeDefined();
      expect(exp.observation.length).toBeGreaterThan(10);
      expect(exp.result).toBeDefined();
      expect(exp.result.length).toBeGreaterThan(10);

      // Relational Pointers
      expect(Array.isArray(exp.tags)).toBe(true);
      expect(Array.isArray(exp.relatedSystems)).toBe(true);
      expect(Array.isArray(exp.relatedResearch)).toBe(true);
    }
  });

  it("finds a lab experiment by slug correctly", () => {
    const exp = getLabExperimentBySlug("atlas-design-system");
    expect(exp).toBeDefined();
    expect(exp?.title).toBe("Atlas Design Token System");
    expect(exp?.lifecycleStage).toBe("engineer");
    expect(exp?.evidenceLevel).toBe("measured");
  });

  it("returns undefined for non-existent slug", () => {
    const exp = getLabExperimentBySlug("non-existent-experiment");
    expect(exp).toBeUndefined();
  });
});
