"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Menu, X } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import { TerminalModal } from "@/components/ui/terminal-modal";
import { Button } from "@/components/ui/button";

const navItems = [
  { href: "/#top", label: "Home" },
  { href: "/#about", label: "About Me" },
  { href: "/#toolbox", label: "Toolbox" },
  { href: "/#projects", label: "Projects" },
  { href: "/#contact", label: "Contact" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-0 w-full z-40 bg-background/75 backdrop-blur-xl border-b border-border/60">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Monogram Logo */}
        <Link
          href="/"
          className="flex items-center gap-2.5 group"
          aria-label="Mahmoud Ahmed Home"
        >
          <span className="inline-flex items-center justify-center w-8 h-8 rounded-md border border-border bg-card group-hover:border-accent transition-colors">
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              className="text-foreground group-hover:text-accent transition-colors"
            >
              <path
                d="M4 19V5L12 13L20 5V19"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="square"
                strokeLinejoin="miter"
              />
            </svg>
          </span>
          <span className="font-sans font-bold text-sm tracking-tight hidden sm:inline">
            Mahmoud<span className="text-accent">.</span>
          </span>
        </Link>

        {/* Center Nav */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-1 px-2 py-1 rounded-full border border-border/70 bg-card/60"
        >
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="px-3.5 py-1.5 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors rounded-full hover:bg-muted/60"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2">
          <TerminalModal />
          <ThemeToggle />
          <Button
            asChild
            size="sm"
            className="hidden sm:inline-flex rounded-full h-9 px-4 bg-accent text-accent-foreground hover:bg-accent/90 text-xs font-semibold shadow-lg shadow-accent/20"
          >
            <Link href="/#contact">
              Let&apos;s Talk
              <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
            </Link>
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden h-9 w-9"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </Button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-border bg-card px-6 py-4 space-y-2">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="block px-3 py-2 rounded-lg text-sm font-medium text-foreground hover:bg-muted"
            >
              {item.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
