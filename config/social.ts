/**
 * External social and profile links.
 * Used in the Footer and About page.
 * All values open in a new tab with rel="noopener noreferrer".
 */
export const socialLinks = {
  github: {
    label: "GitHub",
    href: "https://github.com/sameer-singh",
    handle: "sameer-singh",
  },
  linkedin: {
    label: "LinkedIn",
    href: "https://linkedin.com/in/sameer-singh",
    handle: "sameer-singh",
  },
} as const;

export type SocialKey = keyof typeof socialLinks;
