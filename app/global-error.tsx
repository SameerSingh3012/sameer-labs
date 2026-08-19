"use client";

import * as React from "react";
import Link from "next/link";

interface GlobalErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

/**
 * Root Global Error Boundary (Client Component).
 * Catches unhandled errors that occur within the root layout itself.
 * Must define its own <html> and <body> tags.
 */
export default function GlobalError({ error, reset }: GlobalErrorProps) {
  React.useEffect(() => {
    console.error("[Global Root Error]", error);
  }, [error]);

  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          padding: 0,
          backgroundColor: "#09090b",
          color: "#fafafa",
          fontFamily:
            "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
          display: "flex",
          minHeight: "100vh",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div
          role="alert"
          style={{
            maxWidth: "480px",
            padding: "32px",
            textAlign: "center",
          }}
        >
          <p
            style={{
              fontFamily: "monospace",
              fontSize: "12px",
              textTransform: "uppercase",
              letterSpacing: "0.1em",
              color: "#ef4444",
              marginBottom: "12px",
            }}
          >
            Fatal System Error
          </p>

          <h1
            style={{
              fontSize: "24px",
              fontWeight: 600,
              margin: "0 0 12px 0",
            }}
          >
            Application Failed to Initialize
          </h1>

          <p
            style={{
              fontSize: "14px",
              color: "#a1a1aa",
              lineHeight: 1.6,
              marginBottom: "24px",
            }}
          >
            A critical error occurred in the platform root. Please reload or
            attempt recovery.
          </p>

          {error.digest && (
            <p
              style={{
                fontFamily: "monospace",
                fontSize: "11px",
                color: "#71717a",
                marginBottom: "24px",
              }}
            >
              Digest: {error.digest}
            </p>
          )}

          <div
            style={{
              display: "flex",
              gap: "12px",
              justifyContent: "center",
            }}
          >
            <button
              type="button"
              onClick={() => reset()}
              style={{
                backgroundColor: "#fafafa",
                color: "#09090b",
                border: "none",
                borderRadius: "4px",
                padding: "8px 16px",
                fontSize: "13px",
                fontWeight: 500,
                cursor: "pointer",
              }}
            >
              Retry
            </button>
            <Link
              href="/"
              style={{
                backgroundColor: "transparent",
                color: "#fafafa",
                border: "1px solid #27272a",
                borderRadius: "4px",
                padding: "8px 16px",
                fontSize: "13px",
                fontWeight: 500,
                textDecoration: "none",
                display: "inline-flex",
                alignItems: "center",
              }}
            >
              Reload Platform
            </Link>
          </div>
        </div>
      </body>
    </html>
  );
}
