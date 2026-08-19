/**
 * lib/contact/__tests__/schema.test.ts
 *
 * Unit tests for Contact Submission Schema & Honeypot Validation (SL-045).
 */

import { describe, it, expect } from "vitest";
import { contactSubmissionSchema } from "@/lib/contact/schema";

describe("Contact Submission Schema Validation", () => {
  it("validates a valid contact form submission", () => {
    const validData = {
      name: "Sameer Singh",
      email: "engineer@domain.com",
      topic: "research-collaboration",
      message:
        "I would like to discuss hybrid document intelligence pipelines.",
    };

    const result = contactSubmissionSchema.safeParse(validData);
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.name).toBe("Sameer Singh");
      expect(result.data.email).toBe("engineer@domain.com");
      expect(result.data.topic).toBe("research-collaboration");
    }
  });

  it("fails when name is shorter than 2 characters", () => {
    const invalidData = {
      name: "S",
      email: "engineer@domain.com",
      topic: "general",
      message: "Valid message with enough characters.",
    };

    const result = contactSubmissionSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.flatten().fieldErrors.name).toBeDefined();
    }
  });

  it("fails on invalid email format", () => {
    const invalidData = {
      name: "Sameer",
      email: "not-an-email",
      topic: "general",
      message: "Valid message with enough characters.",
    };

    const result = contactSubmissionSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.flatten().fieldErrors.email).toBeDefined();
    }
  });

  it("fails on unsupported topic value", () => {
    const invalidData = {
      name: "Sameer",
      email: "engineer@domain.com",
      topic: "unsupported-topic",
      message: "Valid message with enough characters.",
    };

    const result = contactSubmissionSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.flatten().fieldErrors.topic).toBeDefined();
    }
  });

  it("fails when message is shorter than 10 characters", () => {
    const invalidData = {
      name: "Sameer",
      email: "engineer@domain.com",
      topic: "general",
      message: "Short",
    };

    const result = contactSubmissionSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.flatten().fieldErrors.message).toBeDefined();
    }
  });

  it("fails when honeypot field (organization_url) contains text", () => {
    const spamData = {
      name: "Bot User",
      email: "bot@spam.com",
      topic: "general",
      message: "Valid message length for spam.",
      organization_url: "https://spam-bot.xyz",
    };

    const result = contactSubmissionSchema.safeParse(spamData);
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.flatten().fieldErrors.organization_url).toBeDefined();
    }
  });
});
