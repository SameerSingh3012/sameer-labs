"use client";

/**
 * components/contact/contact-form.tsx
 *
 * Accessible contact form client component with React Server Action integration.
 *
 * Implements progressive enhancement, field-level error association,
 * anti-spam honeypot protection, and accessible feedback alerts.
 */

import * as React from "react";
import { useActionState } from "react";
import { submitContactForm } from "@/app/actions/contact";
import { CONTACT_TOPICS, type ContactActionState } from "@/lib/contact/schema";
import { Button } from "@/components/core/button";

const initialState: ContactActionState = {
  status: "idle",
};

export function ContactForm() {
  const [state, formAction, isPending] = useActionState(
    submitContactForm,
    initialState,
  );
  const [timestamp, setTimestamp] = React.useState<string>("");

  React.useEffect(() => {
    setTimestamp(String(Date.now()));
  }, []);

  return (
    <div className="rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-card)] p-6 sm:p-8 shadow-sm">
      <div className="mb-6">
        <p className="font-mono text-[10px] uppercase tracking-widest text-[var(--color-muted-foreground)]">
          Encrypted Form Gateway
        </p>
        <h2
          id="contact-form-heading"
          className="text-xl font-bold tracking-tight text-[var(--color-foreground)]"
        >
          Send a Direct Message
        </h2>
      </div>

      {/* Outcome Notification Banner */}
      {state.status === "success" && (
        <div
          role="alert"
          aria-live="polite"
          className="mb-6 rounded-[var(--radius-md)] border border-[var(--color-stage-discover)] bg-[var(--color-stage-discover)]/10 p-4 font-mono text-xs text-[var(--color-foreground)]"
        >
          <strong className="block font-bold text-[var(--color-stage-discover)] mb-1">
            ✓ Message Transmitted Successfully
          </strong>
          {state.message}
        </div>
      )}

      {state.status === "error" && state.message && (
        <div
          role="alert"
          aria-live="assertive"
          className="mb-6 rounded-[var(--radius-md)] border border-red-500/50 bg-red-500/10 p-4 font-mono text-xs text-[var(--color-foreground)]"
        >
          <strong className="block font-bold text-red-600 dark:text-red-400 mb-1">
            ✕ Transmission Notice
          </strong>
          {state.message}
        </div>
      )}

      <form
        action={formAction}
        aria-labelledby="contact-form-heading"
        className="flex flex-col gap-5"
      >
        {/* Anti-Spam Hidden Honeypot */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor="organization_url">Do not fill this field</label>
          <input
            type="text"
            id="organization_url"
            name="organization_url"
            tabIndex={-1}
            autoComplete="off"
          />
        </div>

        {/* Anti-Spam Timing */}
        <input type="hidden" name="form_timestamp" value={timestamp} />

        {/* Name Field */}
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="name"
            className="font-mono text-xs font-semibold text-[var(--color-foreground)]"
          >
            Name{" "}
            <span className="text-[var(--color-primary)]" aria-hidden="true">
              *
            </span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            defaultValue={state.submittedValues?.name ?? ""}
            aria-invalid={Boolean(state.fieldErrors?.name)}
            aria-describedby={
              state.fieldErrors?.name ? "name-error" : undefined
            }
            className="w-full rounded-[var(--radius-sm)] border border-[var(--color-border)] bg-[var(--color-background)] px-3.5 py-2.5 text-sm text-[var(--color-foreground)] placeholder-[var(--color-muted-foreground)] focus:border-[var(--color-foreground)] focus:outline-none focus-visible:ring-1 focus-visible:ring-[var(--color-foreground)]"
            placeholder="Your name"
          />
          {state.fieldErrors?.name && (
            <p
              id="name-error"
              className="font-mono text-[11px] text-red-600 dark:text-red-400"
            >
              {state.fieldErrors.name[0]}
            </p>
          )}
        </div>

        {/* Email Field */}
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="email"
            className="font-mono text-xs font-semibold text-[var(--color-foreground)]"
          >
            Email Address{" "}
            <span className="text-[var(--color-primary)]" aria-hidden="true">
              *
            </span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            defaultValue={state.submittedValues?.email ?? ""}
            aria-invalid={Boolean(state.fieldErrors?.email)}
            aria-describedby={
              state.fieldErrors?.email ? "email-error" : undefined
            }
            className="w-full rounded-[var(--radius-sm)] border border-[var(--color-border)] bg-[var(--color-background)] px-3.5 py-2.5 text-sm text-[var(--color-foreground)] placeholder-[var(--color-muted-foreground)] focus:border-[var(--color-foreground)] focus:outline-none focus-visible:ring-1 focus-visible:ring-[var(--color-foreground)]"
            placeholder="you@domain.com"
          />
          {state.fieldErrors?.email && (
            <p
              id="email-error"
              className="font-mono text-[11px] text-red-600 dark:text-red-400"
            >
              {state.fieldErrors.email[0]}
            </p>
          )}
        </div>

        {/* Topic Field */}
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="topic"
            className="font-mono text-xs font-semibold text-[var(--color-foreground)]"
          >
            Inquiry Topic{" "}
            <span className="text-[var(--color-primary)]" aria-hidden="true">
              *
            </span>
          </label>
          <select
            id="topic"
            name="topic"
            required
            defaultValue={state.submittedValues?.topic ?? "general"}
            aria-invalid={Boolean(state.fieldErrors?.topic)}
            aria-describedby={
              state.fieldErrors?.topic ? "topic-error" : undefined
            }
            className="w-full rounded-[var(--radius-sm)] border border-[var(--color-border)] bg-[var(--color-background)] px-3.5 py-2.5 text-sm text-[var(--color-foreground)] focus:border-[var(--color-foreground)] focus:outline-none focus-visible:ring-1 focus-visible:ring-[var(--color-foreground)]"
          >
            {CONTACT_TOPICS.map((topic) => (
              <option key={topic.value} value={topic.value}>
                {topic.label}
              </option>
            ))}
          </select>
          {state.fieldErrors?.topic && (
            <p
              id="topic-error"
              className="font-mono text-[11px] text-red-600 dark:text-red-400"
            >
              {state.fieldErrors.topic[0]}
            </p>
          )}
        </div>

        {/* Message Field */}
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="message"
            className="font-mono text-xs font-semibold text-[var(--color-foreground)]"
          >
            Message{" "}
            <span className="text-[var(--color-primary)]" aria-hidden="true">
              *
            </span>
          </label>
          <textarea
            id="message"
            name="message"
            rows={5}
            required
            defaultValue={state.submittedValues?.message ?? ""}
            aria-invalid={Boolean(state.fieldErrors?.message)}
            aria-describedby={
              state.fieldErrors?.message ? "message-error" : undefined
            }
            className="w-full rounded-[var(--radius-sm)] border border-[var(--color-border)] bg-[var(--color-background)] px-3.5 py-2.5 text-sm text-[var(--color-foreground)] placeholder-[var(--color-muted-foreground)] focus:border-[var(--color-foreground)] focus:outline-none focus-visible:ring-1 focus-visible:ring-[var(--color-foreground)] resize-y min-h-[120px]"
            placeholder="Detail your inquiry, system requirements, or collaboration idea..."
          />
          {state.fieldErrors?.message && (
            <p
              id="message-error"
              className="font-mono text-[11px] text-red-600 dark:text-red-400"
            >
              {state.fieldErrors.message[0]}
            </p>
          )}
        </div>

        {/* Submit Action */}
        <div className="mt-2 flex items-center justify-between">
          <span className="font-mono text-[11px] text-[var(--color-muted-foreground)]">
            Transmitted directly via Server Action
          </span>
          <Button
            type="submit"
            disabled={isPending}
            variant="default"
            size="default"
            className="font-mono text-xs"
          >
            {isPending ? "Transmitting..." : "Send Message →"}
          </Button>
        </div>
      </form>
    </div>
  );
}
