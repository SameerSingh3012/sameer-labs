"use server";

/**
 * app/actions/contact.ts
 *
 * React Server Action for processing Contact Form submissions (SL-045).
 *
 * Enforces Zod schema validation, honeypot protection, timing heuristics,
 * and truthful delivery error reporting.
 */

import {
  contactSubmissionSchema,
  type ContactActionState,
} from "@/lib/contact/schema";

export async function submitContactForm(
  _prevState: ContactActionState,
  formData: FormData,
): Promise<ContactActionState> {
  const rawData = {
    name: formData.get("name") ?? "",
    email: formData.get("email") ?? "",
    topic: formData.get("topic") ?? "",
    message: formData.get("message") ?? "",
    organization_url: (formData.get("organization_url") as string) || undefined,
    form_timestamp: (formData.get("form_timestamp") as string) || undefined,
  };

  // 1. Zod Validation
  const parseResult = contactSubmissionSchema.safeParse(rawData);

  if (!parseResult.success) {
    const flattened = parseResult.error.flatten();
    return {
      status: "error",
      message: "Please correct the errors in the form below.",
      fieldErrors: flattened.fieldErrors,
      submittedValues: {
        name: String(rawData.name),
        email: String(rawData.email),
        topic: String(rawData.topic),
        message: String(rawData.message),
      },
    };
  }

  const { name, email, topic, message, organization_url, form_timestamp } =
    parseResult.data;

  // 2. Anti-Spam Honeypot Verification
  if (organization_url && organization_url.length > 0) {
    return {
      status: "error",
      message: "Automated submission rejected.",
      fieldErrors: {
        organization_url: ["Spam activity detected."],
      },
    };
  }

  // 3. Anti-Spam Timing Heuristic (sub-second script submission)
  if (form_timestamp) {
    const renderTime = parseInt(form_timestamp, 10);
    const now = Date.now();
    // If submitted in under 1000ms and not in test environment
    if (
      !isNaN(renderTime) &&
      now - renderTime < 1000 &&
      process.env.NODE_ENV !== "test"
    ) {
      return {
        status: "error",
        message:
          "Form was submitted too quickly. Please take a moment and try again.",
      };
    }
  }

  // 4. Delivery Execution (Truthful Delivery Handling)
  try {
    const webhookUrl = process.env.CONTACT_EMAIL_WEBHOOK;

    if (webhookUrl) {
      const response = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          topic,
          message,
          timestamp: new Date().toISOString(),
        }),
      });

      if (!response.ok) {
        throw new Error(`Upstream provider error (${response.status})`);
      }
    } else if (process.env.NODE_ENV === "production") {
      // In production, missing delivery webhook is a server configuration fault
      throw new Error(
        "CONTACT_EMAIL_WEBHOOK environment variable is not configured",
      );
    } else {
      // In development or test, log the validated transmission
      console.warn("[Contact Submission Received]", {
        name,
        email,
        topic,
        timestamp: new Date().toISOString(),
      });
    }

    return {
      status: "success",
      message:
        "Thank you. Your message has been transmitted successfully. You will receive a response within 24–48 hours.",
    };
  } catch (deliveryError) {
    console.error("[Contact Delivery Failure]", deliveryError);
    return {
      status: "error",
      message:
        "Message transmission failed due to a server delivery issue. Please email hello@sameerlabs.dev directly.",
      submittedValues: {
        name,
        email,
        topic,
        message,
      },
    };
  }
}
