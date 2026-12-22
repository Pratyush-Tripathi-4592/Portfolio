import React from "react";
import Link from "next/link";
import { Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import { profile } from "@/data/profile";

export function Footer() {
  return (
    <footer className="border-t border-[var(--border-color)] bg-[var(--bg-secondary)]">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 py-10 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-primary)]">
            Pratyush Tripathi
          </p>
          <p className="mt-1 font-mono text-xs text-[var(--text-secondary)]">
            THE DEVELOPER&apos;S BLUEPRINT — Built with Next.js, TypeScript &amp; Tailwind CSS
          </p>
        </div>

        <div className="flex items-center gap-4">
          <Link
            href={profile.links.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="text-[var(--text-secondary)] transition-colors hover:text-[var(--accent-primary)]"
          >
            <GithubIcon className="h-4 w-4" />
          </Link>
          <Link
            href={profile.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="text-[var(--text-secondary)] transition-colors hover:text-[var(--accent-primary)]"
          >
            <LinkedinIcon className="h-4 w-4" />
          </Link>
          <a
            href={`mailto:${profile.email}`}
            aria-label="Email"
            className="text-[var(--text-secondary)] transition-colors hover:text-[var(--accent-primary)]"
          >
            <Mail className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
