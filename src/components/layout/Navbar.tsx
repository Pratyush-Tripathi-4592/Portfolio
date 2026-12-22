"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Command, FileDown, Menu, X } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";
import { CommandPalette } from "@/components/ui/CommandPalette";
import { profile } from "@/data/profile";

const navLinks = [
  { label: "Home", href: "/#home" },
  { label: "Work", href: "/#work" },
  { label: "Experience", href: "/#experience" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[var(--border-color)] bg-[var(--bg-primary)]/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link
            href="/#home"
            className="flex items-center gap-2.5 font-mono text-sm font-semibold tracking-tight text-[var(--text-primary)]"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded border border-[var(--accent-primary)] bg-[var(--bg-secondary)] text-xs text-[var(--accent-primary)]">
              PT
            </span>
            <span className="hidden sm:inline">PRATYUSH.TRIPATHI</span>
            <span className="hidden text-xs font-normal text-[var(--text-secondary)] md:inline">
              {"// v2.6"}
            </span>
          </Link>

          <nav aria-label="Primary Navigation" className="hidden items-center gap-6 md:flex">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="font-mono text-xs uppercase tracking-wider text-[var(--text-secondary)] transition-colors hover:text-[var(--accent-primary)]"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              aria-label="Open command palette"
              className="hidden h-9 items-center gap-1.5 rounded-md border border-[var(--border-color)] bg-[var(--bg-secondary)] px-2.5 font-mono text-xs text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--text-primary)] sm:inline-flex"
            >
              <Command className="h-3.5 w-3.5" aria-hidden="true" />
              <span>K</span>
            </button>

            <ThemeToggle />

            <a
              href={profile.links.resume}
              target="_blank"
              rel="noopener noreferrer"
              download
              className="hidden h-9 items-center gap-1.5 rounded-md bg-[var(--accent-primary)] px-3.5 font-mono text-xs font-medium text-[var(--bg-primary)] transition-opacity hover:opacity-90 sm:inline-flex"
            >
              <FileDown className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Resume</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[var(--border-color)] bg-[var(--bg-secondary)] text-[var(--text-primary)] md:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="border-t border-[var(--border-color)] bg-[var(--bg-secondary)] px-4 py-4 md:hidden">
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-md px-2 py-1.5 font-mono text-sm text-[var(--text-primary)] hover:bg-[var(--bg-primary)]"
                >
                  {link.label}
                </Link>
              ))}
              <a
                href={profile.links.resume}
                target="_blank"
                rel="noopener noreferrer"
                download
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-md bg-[var(--accent-primary)] px-4 py-2 font-mono text-xs font-medium text-[var(--bg-primary)]"
              >
                <FileDown className="h-4 w-4" aria-hidden="true" />
                <span>Download Resume</span>
              </a>
            </nav>
          </div>
        )}
      </header>

      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />
    </>
  );
}
