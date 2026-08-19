/**
 * lib/contact/__tests__/action.test.ts
 *
 * Unit tests for submitContactForm Server Action (SL-045).
 */

import { describe, it, expect } from "vitest";
import { submitContactForm } from "@/app/actions/contact";

describe("submitContactForm Server Action", () => {
  it("returns field errors for missing/invalid form fields", async () => {
    const formData = new FormData();
    formData.append("name", "A");
    formData.append("email", "invalid-email");
    formData.append("topic", "general");
    formData.append("message", "short");

    const result = await submitContactForm({ status: "idle" }, formData);

    expect(result.status).toBe("error");
    expect(result.fieldErrors?.name).toBeDefined();
    expect(result.fieldErrors?.email).toBeDefined();
    expect(result.fieldErrors?.message).toBeDefined();
    expect(result.submittedValues?.name).toBe("A");
  });

  it("rejects honeypot submission", async () => {
    const formData = new FormData();
    formData.append("name", "Valid User");
    formData.append("email", "user@domain.com");
    formData.append("topic", "general");
    formData.append(
      "message",
      "This is a legitimate message with enough length.",
    );
    formData.append("organization_url", "http://spam.org");

    const result = await submitContactForm({ status: "idle" }, formData);

    expect(result.status).toBe("error");
    expect(result.fieldErrors?.organization_url).toBeDefined();
  });

  it("processes valid submission successfully", async () => {
    const formData = new FormData();
    formData.append("name", "Valid User");
    formData.append("email", "user@domain.com");
    formData.append("topic", "research-collaboration");
    formData.append(
      "message",
      "This is a legitimate message inquiring about research collaboration.",
    );

    const result = await submitContactForm({ status: "idle" }, formData);

    expect(result.status).toBe("success");
    expect(result.message).toContain("transmitted successfully");
  });
});
