/**
 * lib/contact/schema.ts
 *
 * Zod validation schema and types for the Contact Experience (/contact).
 *
 * Includes field-level validation invariants, anti-spam honeypot verification,
 * and form timing protection.
 */

import { z } from "zod";

export const CONTACT_TOPICS = [
  { value: "general", label: "General Inquiry" },
  {
    value: "research-collaboration",
    label: "Research & Laboratory Collaboration",
  },
  { value: "consulting-advisory", label: "Technical Advisory & Consulting" },
  { value: "system-architecture", label: "System Architecture & Review" },
  { value: "security-report", label: "Security & Vulnerability Disclosure" },
] as const;

export type ContactTopic = (typeof CONTACT_TOPICS)[number]["value"];

export const contactSubmissionSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Name must be at least 2 characters")
    .max(100, "Name cannot exceed 100 characters"),
  email: z.string().trim().email("Please provide a valid email address"),
  topic: z.enum(
    [
      "general",
      "research-collaboration",
      "consulting-advisory",
      "system-architecture",
      "security-report",
    ],
    { message: "Please select a valid topic" },
  ),
  message: z
    .string()
    .trim()
    .min(10, "Message must be at least 10 characters")
    .max(2000, "Message cannot exceed 2000 characters"),
  // Anti-Spam Honeypot — must remain empty
  organization_url: z
    .string()
    .max(0, "Automated submission detected")
    .optional(),
  // Anti-Spam Form Timing
  form_timestamp: z.string().optional(),
});

export type ContactSubmissionInput = z.infer<typeof contactSubmissionSchema>;

export interface ContactActionState {
  status: "idle" | "success" | "error";
  message?: string;
  fieldErrors?: Record<string, string[]>;
  submittedValues?: {
    name: string;
    email: string;
    topic: string;
    message: string;
  };
}
