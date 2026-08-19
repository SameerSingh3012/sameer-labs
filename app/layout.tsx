import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { AppProviders } from "@/components/providers";
import { Navbar } from "@/components/navigation/navbar";
import { Footer } from "@/components/layout/footer";
import { SkipLink } from "@/components/layout/skip-link";
import { rootMetadata } from "@/config/metadata";
import "./globals.css";

// ─── Fonts ────────────────────────────────────────────────────────────────────

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

// ─── Metadata ─────────────────────────────────────────────────────────────────
// Canonical source: config/metadata.ts
// Per-page metadata: use buildMetadata() from lib/metadata.ts

export const metadata: Metadata = rootMetadata;

// ─── Layout ───────────────────────────────────────────────────────────────────

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <body className="min-h-dvh flex flex-col antialiased">
        <AppProviders>
          {/* Accessibility: first focusable element on every page */}
          <SkipLink />

          {/* Global navigation */}
          <Navbar />

          {/* Main content — offset by navbar height */}
          <main id="main-content" className="flex-1 pt-16" tabIndex={-1}>
            {children}
          </main>

          {/* Global footer */}
          <Footer />
        </AppProviders>
      </body>
    </html>
  );
}
