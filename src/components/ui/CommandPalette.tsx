"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Command,
  FileText,
  FolderGit2,
  Mail,
  Moon,
  Search,
  Sun,
  X,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import { useTheme } from "@/components/ThemeProvider";
import { profile } from "@/data/profile";

interface CommandItem {
  id: string;
  label: string;
  group: string;
  icon: React.ReactNode;
  action: () => void;
}

export function CommandPalette({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [query, setQuery] = useState("");
  const router = useRouter();
  const { theme, toggleTheme } = useTheme();

  const handleClose = () => {
    setQuery("");
    onClose();
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && open) {
        setQuery("");
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const navigateTo = (href: string) => {
    onClose();
    if (href.startsWith("#")) {
      const el = document.querySelector(href);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
        return;
      }
      router.push(`/${href}`);
      return;
    }
    router.push(href);
  };

  const items: CommandItem[] = [
    {
      id: "nav-work",
      label: "Go to Selected Work",
      group: "Navigation",
      icon: <ArrowRight className="h-4 w-4" />,
      action: () => navigateTo("#work"),
    },
    {
      id: "nav-experience",
      label: "Go to Engineering Experience",
      group: "Navigation",
      icon: <ArrowRight className="h-4 w-4" />,
      action: () => navigateTo("#experience"),
    },
    {
      id: "nav-about",
      label: "Go to About & Beyond the Code",
      group: "Navigation",
      icon: <ArrowRight className="h-4 w-4" />,
      action: () => navigateTo("#about"),
    },
    {
      id: "nav-contact",
      label: "Go to Contact",
      group: "Navigation",
      icon: <Mail className="h-4 w-4" />,
      action: () => navigateTo("#contact"),
    },
    {
      id: "case-calwise",
      label: "Case Study: Calwise (iOS App Store #2)",
      group: "Case Studies",
      icon: <FolderGit2 className="h-4 w-4" />,
      action: () => navigateTo("/projects/calwise"),
    },
    {
      id: "case-codesentinel",
      label: "Case Study: CodeSentinel AI (Multi-Agent)",
      group: "Case Studies",
      icon: <FolderGit2 className="h-4 w-4" />,
      action: () => navigateTo("/projects/codesentinel-ai"),
    },
    {
      id: "case-truepass",
      label: "Case Study: TruePass (Web3 Winner)",
      group: "Case Studies",
      icon: <FolderGit2 className="h-4 w-4" />,
      action: () => navigateTo("/projects/truepass"),
    },
    {
      id: "action-theme",
      label: `Switch to ${theme === "dark" ? "Light" : "Dark"} Theme`,
      group: "Actions",
      icon: theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />,
      action: () => {
        toggleTheme();
        onClose();
      },
    },
    {
      id: "link-github",
      label: "Open GitHub Profile",
      group: "External",
      icon: <GithubIcon className="h-4 w-4" />,
      action: () => {
        window.open(profile.links.github, "_blank", "noopener,noreferrer");
        onClose();
      },
    },
    {
      id: "link-linkedin",
      label: "Open LinkedIn Profile",
      group: "External",
      icon: <LinkedinIcon className="h-4 w-4" />,
      action: () => {
        window.open(profile.links.linkedin, "_blank", "noopener,noreferrer");
        onClose();
      },
    },
    {
      id: "link-resume",
      label: "Download Resume (PDF)",
      group: "External",
      icon: <FileText className="h-4 w-4" />,
      action: () => {
        window.open(profile.links.resume, "_blank", "noopener,noreferrer");
        onClose();
      },
    },
  ];

  const filtered = items.filter((item) =>
    item.label.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/60 px-4 pt-24 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Command Palette"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg overflow-hidden rounded-xl border border-[var(--border-color)] bg-[var(--bg-secondary)] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center border-b border-[var(--border-color)] px-4 py-3">
          <Search className="mr-3 h-4 w-4 text-[var(--text-secondary)]" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a command or search..."
            className="w-full bg-transparent font-mono text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close command palette"
            className="rounded p-1 text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="max-h-80 overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <p className="py-8 text-center font-mono text-xs text-[var(--text-secondary)]">
              No matching commands found.
            </p>
          ) : (
            filtered.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={item.action}
                className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-primary)]"
              >
                <span className="flex items-center gap-3">
                  <span className="text-[var(--accent-primary)]">{item.icon}</span>
                  <span>{item.label}</span>
                </span>
                <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-secondary)]">
                  {item.group}
                </span>
              </button>
            ))
          )}
        </div>
        <div className="flex items-center justify-between border-t border-[var(--border-color)] px-4 py-2 font-mono text-[11px] text-[var(--text-secondary)]">
          <span className="flex items-center gap-1">
            <Command className="h-3 w-3" /> K to toggle
          </span>
          <span>ESC to close</span>
        </div>
      </div>
    </div>
  );
}
