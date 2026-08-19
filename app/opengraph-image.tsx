import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

export const runtime = "edge";
export const alt = `${siteConfig.name} — ${siteConfig.tagline}`;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

/**
 * Root OpenGraph Image generator.
 * Automatically generates a 1200x630 social preview card matching Sameer Labs branding.
 */
export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        background: "#09090b",
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        justifyContent: "space-between",
        padding: "60px 80px",
        fontFamily: "system-ui, sans-serif",
        border: "1px solid rgba(255, 255, 255, 0.1)",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
        <div
          style={{
            width: "12px",
            height: "12px",
            borderRadius: "50%",
            background: "#3b82f6",
          }}
        />
        <span
          style={{
            color: "#a1a1aa",
            fontSize: 20,
            fontFamily: "monospace",
            textTransform: "uppercase",
            letterSpacing: "0.1em",
          }}
        >
          Research Laboratory
        </span>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
        <h1
          style={{
            fontSize: 54,
            fontWeight: 700,
            color: "#fafafa",
            lineHeight: 1.1,
            letterSpacing: "-0.02em",
            margin: 0,
          }}
        >
          {siteConfig.name}
        </h1>
        <p
          style={{
            fontSize: 26,
            color: "#a1a1aa",
            lineHeight: 1.4,
            margin: 0,
            maxWidth: "900px",
          }}
        >
          {siteConfig.tagline} — {siteConfig.description}
        </p>
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          width: "100%",
          borderTop: "1px solid rgba(255, 255, 255, 0.1)",
          paddingTop: "24px",
        }}
      >
        <span
          style={{ color: "#71717a", fontSize: 18, fontFamily: "monospace" }}
        >
          sameerlabs.dev
        </span>
        <span
          style={{ color: "#71717a", fontSize: 18, fontFamily: "monospace" }}
        >
          Systems · Research · Lab · Observatory
        </span>
      </div>
    </div>,
    {
      ...size,
    },
  );
}
