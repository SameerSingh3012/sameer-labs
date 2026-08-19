import type { NavItem } from "@/types";

/**
 * Primary navigation items.
 * Rendered in the Navbar (desktop + mobile) and Footer.
 * Add, remove, or reorder items here — no component edits required.
 */
export const primaryNav: NavItem[] = [
  {
    label: "Projects",
    href: "/projects",
    description: "Production engineering case studies",
  },
  {
    label: "Blog",
    href: "/blog",
    description: "Technical writing and engineering insights",
  },
  {
    label: "Research",
    href: "/research",
    description: "Laboratory inquiries, discoveries, and evolution",
  },
  {
    label: "Observatory",
    href: "/observatory",
    description: "Interactive visual knowledge map",
  },
  {
    label: "Lab",
    href: "/lab",
    description: "Experiments and proof-of-concept work",
  },
  {
    label: "About",
    href: "/about",
    description: "Engineering background and philosophy",
  },
];

/** Shown in the navigation and footer as a primary call to action. */
export const contactNav: NavItem = {
  label: "Contact",
  href: "/contact",
  description: "Start a conversation",
};
