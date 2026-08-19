/**
 * components/project/lessons-section.tsx
 *
 * Renders the "Lessons Learned" section for a project case study.
 *
 * Sourced from `ProjectFrontmatter.lessonsLearned[]`.
 * Each lesson has a short title and a plain-text explanation body.
 * Renders nothing when the array is absent or empty.
 *
 * Server Component — no client JS required.
 */

import type { LessonLearned } from "@/types";
import { cn } from "@/lib/utils";

// ─── Types ────────────────────────────────────────────────────────────────────

interface LessonsSectionProps {
  lessons: LessonLearned[];
  className?: string;
}

// ─── Component ────────────────────────────────────────────────────────────────

/**
 * Renders a list of lessons learned from the project.
 *
 * Each entry is rendered as a card with a bold title and paragraph body.
 * The visual treatment uses a left-border accent to match the `Callout`
 * blockquote style — both communicate "reflection" content.
 *
 * @param props.lessons   - Lesson entries from `ProjectFrontmatter.lessonsLearned`.
 * @param props.className - Optional additional class names.
 */
export function LessonsSection({ lessons, className }: LessonsSectionProps) {
  if (lessons.length === 0) return null;

  return (
    <section
      aria-labelledby="lessons-heading"
      className={cn("mt-12", className)}
    >
      <h2
        id="lessons-heading"
        className="mb-6 text-xs font-mono font-medium uppercase tracking-widest text-[var(--color-muted-foreground)]"
      >
        Lessons Learned
      </h2>

      <ol className="flex flex-col gap-4" aria-label="Lessons list">
        {lessons.map((lesson) => (
          <li
            key={lesson.title}
            className={cn(
              "border-l-4 border-[var(--color-primary)]",
              "bg-[var(--color-muted)]",
              "rounded-r-[var(--radius)]",
              "px-5 py-4",
            )}
          >
            <p className="mb-1.5 text-sm font-semibold text-[var(--color-foreground)]">
              {lesson.title}
            </p>
            <p className="text-sm leading-relaxed text-[var(--color-muted-foreground)]">
              {lesson.body}
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}
