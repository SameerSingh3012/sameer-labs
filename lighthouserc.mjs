/**
 * lighthouserc.mjs
 *
 * Lighthouse CI configuration for Sameer Labs / Atlas (SL-039).
 *
 * Audits core routes in production mode using a 3-run median evaluation.
 * Assertions use 'warn' level initially to measure and establish real-world baselines.
 */

const lhciConfig = {
  ci: {
    collect: {
      startServerCommand: "npm run start",
      startServerReadyPattern: "ready on|started server on",
      url: [
        "http://localhost:3000/",
        "http://localhost:3000/projects",
        "http://localhost:3000/research",
      ],
      numberOfRuns: 3,
      settings: {
        preset: "desktop",
      },
    },
    assert: {
      assertions: {
        "categories:performance": ["warn", { minScore: 0.8 }],
        "categories:accessibility": ["warn", { minScore: 0.95 }],
        "categories:best-practices": ["warn", { minScore: 0.9 }],
        "categories:seo": ["warn", { minScore: 0.9 }],
      },
    },
    upload: {
      target: "temporary-public-storage",
    },
  },
};

export default lhciConfig;
