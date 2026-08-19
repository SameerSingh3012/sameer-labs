/**
 * content/research/config/research-programs.ts
 *
 * Research program definitions for Sameer Labs.
 *
 * A program is a named domain that groups related research threads.
 * Programs are long-lived; individual research entries reference a program
 * by its `id` in their frontmatter `program` field.
 *
 * This file lives inside content/ so it is co-located with the research
 * MDX files that reference it. It exports typed data consumed by
 * lib/research/repository.ts and components/research/*.
 */

import type { ResearchProgram } from "@/types";

/**
 * All research programs, ordered by strategic priority.
 * Add new programs here — no other files need updating.
 */
export const researchPrograms: readonly ResearchProgram[] = [
  {
    id: "ai-systems",
    name: "AI Systems Engineering",
    description:
      "Building reliable, observable, and trustworthy AI-powered systems at production scale.",
    active: true,
  },
  {
    id: "content-infrastructure",
    name: "Content Infrastructure",
    description:
      "Type-safe, scalable architectures for structured content and knowledge management.",
    active: true,
  },
  {
    id: "developer-tooling",
    name: "Developer Tooling",
    description:
      "Reducing friction in engineering workflows through principled tool design.",
    active: true,
  },
] as const;

/**
 * Returns a program by its id, or undefined if not found.
 *
 * @param id - The program identifier to look up.
 */
export function getProgramById(id: string): ResearchProgram | undefined {
  return researchPrograms.find((p) => p.id === id);
}
