"use client";

/**
 * components/navigation/mobile-nav/index.tsx
 *
 * MobileNav — full-screen drawer navigation for mobile viewports.
 *
 * Built on Radix Dialog for:
 *   - Focus trap (Tab cycles within the menu)
 *   - Escape to close
 *   - Body scroll lock (managed by Radix)
 *   - aria-modal="true" and role="dialog"
 *
 * Layout: slides down from below the navbar (top-16 = 4rem = navbar height).
 * Renders the primary nav items as NavigationLink (mobile variant) + contact CTA.
 *
 * All colours and z-index from CSS custom properties.
 */

import * as React from "react";
import * as Dialog from "@radix-ui/react-dialog";
import Link from "next/link";
import { primaryNav, contactNav } from "@/config/navigation";
import { Container } from "@/components/core/container";
import { Button } from "@/components/core/button";
import { Divider } from "@/components/core/divider";
import { NavigationLink } from "@/components/navigation/navigation-link";
import { cn } from "@/lib/utils";

// ─── Inline SVG ───────────────────────────────────────────────────────────────

function XIcon() {
  return (
    <svg
      aria-hidden="true"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M18 6 6 18M6 6l12 12" />
    </svg>
  );
}

// ─── Types ────────────────────────────────────────────────────────────────────

export interface MobileNavProps {
  /** Whether the menu is open. */
  open: boolean;
  /** Called to close the menu. */
  onClose: () => void;
}

// ─── Component ────────────────────────────────────────────────────────────────

/**
 * Mobile navigation drawer.
 *
 * Renders below the fixed navbar (top-[var(--layout-navbar-height)]).
 * Uses Radix Dialog for accessibility and focus management.
 *
 * @param open    - Controlled open state.
 * @param onClose - Handler to close the drawer.
 */
export function MobileNav({ open, onClose }: MobileNavProps) {
  return (
    <Dialog.Root open={open} onOpenChange={(v) => !v && onClose()}>
      <Dialog.Portal>
        {/* Backdrop */}
        <Dialog.Overlay
          className={cn(
            "fixed inset-0",
            "z-[var(--z-dropdown)]",
            // Transparent — the panel itself provides the background
            "bg-transparent",
          )}
        />

        {/* Drawer panel — slides down from navbar bottom */}
        <Dialog.Content
          aria-label="Navigation menu"
          className={cn(
            "fixed inset-x-0",
            "top-[var(--layout-navbar-height)]",
            "z-[var(--z-dropdown)]",
            "bg-[var(--color-background)]",
            "border-b border-[var(--color-border)]",
            "pb-8",
            // Enter/exit animations via Tailwind data- classes
            "data-[state=open]:animate-in data-[state=closed]:animate-out",
            "data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0",
            "data-[state=closed]:slide-out-to-top-2 data-[state=open]:slide-in-from-top-2",
          )}
        >
          <Container>
            {/* Close button — visible at top right for pointer users */}
            <div className="flex justify-end pt-3">
              <Dialog.Close asChild>
                <Button
                  variant="ghost"
                  size="icon-sm"
                  aria-label="Close navigation menu"
                >
                  <XIcon />
                </Button>
              </Dialog.Close>
            </div>

            {/* Nav items */}
            <ul className="mt-1 flex flex-col gap-1" role="list">
              {primaryNav.map((item) => (
                <li key={item.href}>
                  <NavigationLink
                    href={item.href}
                    variant="mobile"
                    description={item.description}
                    onClick={onClose}
                  >
                    {item.label}
                  </NavigationLink>
                </li>
              ))}
            </ul>

            <Divider spacing="default" />

            <Button asChild className="w-full" variant="outline">
              <Link href={contactNav.href} onClick={onClose}>
                {contactNav.label}
              </Link>
            </Button>
          </Container>

          {/* Visually hidden title for screen readers */}
          <Dialog.Title className="sr-only">Navigation menu</Dialog.Title>
          <Dialog.Description className="sr-only">
            Site navigation links
          </Dialog.Description>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
