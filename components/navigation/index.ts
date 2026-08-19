/**
 * components/navigation/index.ts
 *
 * Barrel export for the Sameer Labs Navigation System (Sprint 2.1).
 *
 * Import individual modules for tree-shaking:
 *   import { Navbar }          from "@/components/navigation/navbar";
 *   import { Breadcrumb }      from "@/components/navigation/breadcrumb";
 *   import { CommandPalette }  from "@/components/navigation/command-palette";
 *
 * Import from this barrel when composing multiple navigation components:
 *   import { Navbar, Breadcrumb, ThemeToggle } from "@/components/navigation";
 */

export { Navbar } from "./navbar";
export { MobileNav } from "./mobile-nav";
export type { MobileNavProps } from "./mobile-nav";
export { NavigationLink } from "./navigation-link";
export type { NavigationLinkProps } from "./navigation-link";
export { ThemeToggle } from "./theme-toggle";
export type { ThemeToggleProps } from "./theme-toggle";
export { SearchTrigger } from "./search-trigger";
export type { SearchTriggerProps } from "./search-trigger";
export { Breadcrumb } from "./breadcrumb";
export type { BreadcrumbProps, BreadcrumbItem } from "./breadcrumb";
export { CommandPalette } from "./command-palette";
export type { CommandPaletteProps } from "./command-palette";
