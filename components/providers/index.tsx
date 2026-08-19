"use client";

import * as React from "react";
import { ThemeProvider } from "@/providers/theme-provider";

/**
 * Root application providers.
 * Composes all context providers in the correct nesting order.
 * Rendered once in the root layout as a Client Component boundary.
 */
function AppProviders({ children }: { children: React.ReactNode }) {
  return <ThemeProvider>{children}</ThemeProvider>;
}

export { AppProviders };
