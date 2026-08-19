"use client";

/**
 * components/navigation/navbar/index.tsx
 *
 * Navbar — primary site navigation bar.
 *
 * Composes:
 *   NavigationLink  — active-state links with connected-node indicator
 *   ThemeToggle     — light/dark toggle wired to the Theme Engine
 *   SearchTrigger   — opens the CommandPalette
 *   CommandPalette  — ⌘K search overlay (Radix Dialog)
 *   MobileNav       — mobile drawer (Radix Dialog)
 *
 * Behaviours:
 *   - Fixed to top; `z-[var(--z-navbar)]` (50)
 *   - Scroll-aware: border + backdrop-blur appear after 10px
 *   - ⌘K / Ctrl+K opens command palette
 *   - Hamburger opens mobile nav (Radix Dialog handles focus trap + Escape)
 *   - All values from CSS custom properties
 */

import * as React from "react";
import Link from "next/link";
import { primaryNav, contactNav } from "@/config/navigation";
import { cn } from "@/lib/utils";
import { Container } from "@/components/core/container";
import { Button } from "@/components/core/button";
import { NavigationLink } from "@/components/navigation/navigation-link";
import { ThemeToggle } from "@/components/navigation/theme-toggle";
import { SearchTrigger } from "@/components/navigation/search-trigger";
import { CommandPalette } from "@/components/navigation/command-palette";
import { MobileNav } from "@/components/navigation/mobile-nav";
import { SameerLabsWordmark } from "@/components/brand/sameer-labs-wordmark";

// ─── Inline SVGs ──────────────────────────────────────────────────────────────

function MenuIcon() {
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
      <line x1="4" y1="6" x2="20" y2="6" />
      <line x1="4" y1="12" x2="20" y2="12" />
      <line x1="4" y1="18" x2="20" y2="18" />
    </svg>
  );
}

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

// ─── Component ────────────────────────────────────────────────────────────────

/**
 * Site navbar.
 *
 * Renders the full navigation bar including desktop links, search trigger,
 * theme toggle, mobile hamburger, mobile nav drawer, and command palette.
 */
export function Navbar() {
  const [scrolled, setScrolled] = React.useState(false);
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [paletteOpen, setPaletteOpen] = React.useState(false);

  // Scroll-aware border
  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Global ⌘K / Ctrl+K shortcut
  React.useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0",
          "z-[var(--z-navbar)]",
          "bg-[var(--color-background)]/90 backdrop-blur-md",
          "transition-colors duration-[var(--transition-slow)]",
          scrolled && "border-b border-[var(--color-border)]",
        )}
      >
        <Container>
          <nav
            className="flex h-[var(--layout-navbar-height)] items-center justify-between"
            aria-label="Primary navigation"
          >
            {/* ── Wordmark ───────────────────────────────────────────────── */}
            <SameerLabsWordmark />

            {/* ── Desktop links ──────────────────────────────────────────── */}
            <ul
              className="hidden items-end gap-1 md:flex"
              role="list"
              aria-label="Site pages"
            >
              {primaryNav.map((item) => (
                <li key={item.href}>
                  <NavigationLink
                    href={item.href}
                    variant="desktop"
                    indicatorId="navbar-node"
                  >
                    {item.label}
                  </NavigationLink>
                </li>
              ))}
            </ul>

            {/* ── Desktop actions ────────────────────────────────────────── */}
            <div className="hidden items-center gap-2 md:flex">
              <SearchTrigger onOpen={() => setPaletteOpen(true)} />
              <ThemeToggle />
              <Button asChild size="sm" variant="outline">
                <Link href={contactNav.href}>{contactNav.label}</Link>
              </Button>
            </div>

            {/* ── Mobile actions ─────────────────────────────────────────── */}
            <div className="flex items-center gap-1 md:hidden">
              <ThemeToggle />
              <Button
                variant="ghost"
                size="icon-sm"
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-expanded={mobileOpen}
                aria-label={
                  mobileOpen ? "Close navigation menu" : "Open navigation menu"
                }
              >
                {mobileOpen ? <XIcon /> : <MenuIcon />}
              </Button>
            </div>
          </nav>
        </Container>
      </header>

      {/* Mobile nav drawer */}
      <MobileNav open={mobileOpen} onClose={() => setMobileOpen(false)} />

      {/* Command palette */}
      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
      />
    </>
  );
}
