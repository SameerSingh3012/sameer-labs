import { defineConfig } from "vitest/config";
import path from "path";
import { fileURLToPath } from "url";

/**
 * vitest.config.mjs
 *
 * Test runner configuration for Sameer Labs (SL-038).
 *
 * Using .mjs extension to force ESM loading — required because this project
 * does not declare "type": "module" in package.json (Next.js CJS interop).
 *
 * Key decisions:
 *   - environment: "node"  — Phase 1 tests are server-only pure functions.
 *   - resolve.alias @/    — mirrors tsconfig.json path alias.
 *   - coverage provider   — v8 (built into Node 18+, zero extra dependencies).
 */

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  test: {
    environment: "node",

    // Discover test files in co-located __tests__/ directories
    include: ["**/__tests__/**/*.test.ts", "**/__tests__/**/*.test.tsx"],

    // Exclude build artifacts and non-test directories
    exclude: ["node_modules", ".next", "coverage"],

    coverage: {
      provider: "v8",
      reporter: ["text", "json", "html"],
      reportsDirectory: "./coverage",
      exclude: [
        "node_modules/**",
        ".next/**",
        "coverage/**",
        "**/__tests__/**",
        "*.config.*",
        "**/next-env.d.ts",
      ],
    },
  },

  resolve: {
    alias: {
      // Map @/ to the atlas root — mirrors tsconfig.json paths
      "@": path.resolve(__dirname, "."),
    },
  },
});
