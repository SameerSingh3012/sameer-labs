/**
 * components/core/index.ts
 *
 * Barrel export for the Sameer Labs Core Component Library.
 *
 * Import individual modules for tree-shaking in most cases:
 *   import { Button } from "@/components/core/button";
 *   import { Card }   from "@/components/core/card";
 *
 * Import from this barrel when composing multiple core components:
 *   import { Button, Badge, Card } from "@/components/core";
 */

// ── Button ────────────────────────────────────────────────────────────────────
export { Button, buttonVariants } from "./button";
export type { ButtonProps } from "./button";

// ── Badge ─────────────────────────────────────────────────────────────────────
export { Badge, badgeVariants } from "./badge";
export type { BadgeProps } from "./badge";

// ── Card ──────────────────────────────────────────────────────────────────────
export {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
  cardVariants,
} from "./card";
export type {
  CardProps,
  CardHeaderProps,
  CardTitleProps,
  CardDescriptionProps,
  CardContentProps,
  CardFooterProps,
} from "./card";

// ── Container ─────────────────────────────────────────────────────────────────
export { Container, containerVariants } from "./container";
export type { ContainerProps } from "./container";

// ── Section ───────────────────────────────────────────────────────────────────
export { Section, sectionVariants } from "./section";
export type { SectionProps } from "./section";

// ── Divider ───────────────────────────────────────────────────────────────────
export { Divider, dividerVariants } from "./divider";
export type { DividerProps } from "./divider";
