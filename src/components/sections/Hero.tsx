"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, FileDown, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import { profile } from "@/data/profile";

export function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-[var(--border-color)] py-16 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Column: Positioning & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="lg:col-span-7"
          >
            <div className="mb-5 flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded border border-[var(--border-color)] bg-[var(--bg-secondary)] px-3 py-1 font-mono text-xs uppercase tracking-widest text-[var(--accent-primary)]">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-secondary)]" />
                {profile.role}
              </span>
              {profile.availability.show && (
                <span className="inline-flex items-center gap-1.5 rounded border border-[var(--border-color)] bg-[var(--bg-secondary)] px-2.5 py-1 font-mono text-xs text-[var(--text-secondary)]">
                  {profile.availability.label}
                </span>
              )}
            </div>

            <h1 className="text-4xl font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-6xl">
              {profile.headline}
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
              {profile.subheadline}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="#work"
                className="inline-flex items-center gap-2 rounded-md bg-[var(--accent-primary)] px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--bg-primary)] transition-opacity hover:opacity-90"
              >
                <span>Explore Projects</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <Link
                href="#contact"
                className="inline-flex items-center gap-2 rounded-md border border-[var(--border-color)] bg-[var(--bg-secondary)] px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Contact Me</span>
              </Link>

              <a
                href={profile.links.resume}
                target="_blank"
                rel="noopener noreferrer"
                download
                className="inline-flex items-center gap-2 rounded-md border border-[var(--border-color)] bg-transparent px-4 py-2.5 font-mono text-xs font-medium uppercase tracking-wider text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-secondary)] hover:text-[var(--accent-secondary)]"
              >
                <FileDown className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Resume</span>
              </a>
            </div>

            {/* Social Links */}
            <div className="mt-6 flex items-center gap-5 font-mono text-xs text-[var(--text-secondary)]">
              <a
                href={profile.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--accent-primary)]"
              >
                <GithubIcon className="h-4 w-4" />
                <span>GitHub</span>
              </a>
              <a
                href={profile.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--accent-primary)]"
              >
                <LinkedinIcon className="h-4 w-4" />
                <span>LinkedIn</span>
              </a>
            </div>
          </motion.div>

          {/* Right Column: Blueprint Schematic & Telemetry Panel */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
            className="lg:col-span-5"
          >
            <div className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-secondary)] p-5 shadow-sm">
              {/* Schematic Header */}
              <div className="mb-4 flex items-center justify-between border-b border-[var(--border-color)] pb-3 font-mono text-[11px] text-[var(--text-secondary)]">
                <span>SYS.ARCH // OVERVIEW</span>
                <span className="text-[var(--accent-primary)]">REV 2026.12</span>
              </div>

              {/* Original Blueprint SVG Diagram */}
              <div className="relative mb-5 overflow-hidden rounded-lg border border-[var(--border-color)] bg-[var(--bg-primary)] p-4">
                <svg
                  viewBox="0 0 380 210"
                  className="h-auto w-full"
                  role="img"
                  aria-label="System architecture blueprint diagram connecting AI Agents, iOS Client, and Backend APIs"
                >
                  {/* Subtle coordinate ticks */}
                  <g stroke="var(--border-color)" strokeWidth="1" opacity="0.6">
                    <line x1="20" y1="105" x2="360" y2="105" strokeDasharray="3 3" />
                    <line x1="190" y1="15" x2="190" y2="195" strokeDasharray="3 3" />
                  </g>

                  {/* Connection Lines */}
                  <g stroke="var(--accent-primary)" strokeWidth="1.5" fill="none">
                    <path d="M 95 55 L 190 105" />
                    <path d="M 285 55 L 190 105" />
                    <path d="M 190 105 L 190 165" />
                  </g>

                  {/* Animated Data Pulse */}
                  <circle r="3" fill="var(--accent-secondary)">
                    <animateMotion dur="3.5s" repeatCount="indefinite" path="M 95 55 L 190 105 L 190 165" />
                  </circle>
                  <circle r="3" fill="var(--accent-primary)">
                    <animateMotion dur="4s" repeatCount="indefinite" path="M 285 55 L 190 105 L 190 165" />
                  </circle>

                  {/* Node 1: AI / Agents */}
                  <g transform="translate(30, 25)">
                    <rect
                      width="130"
                      height="44"
                      rx="6"
                      fill="var(--bg-secondary)"
                      stroke="var(--accent-primary)"
                      strokeWidth="1.2"
                    />
                    <text
                      x="65"
                      y="20"
                      textAnchor="middle"
                      fill="var(--accent-primary)"
                      fontSize="9"
                      fontFamily="var(--font-mono)"
                    >
                      01 // AGENTIC AI
                    </text>
                    <text
                      x="65"
                      y="34"
                      textAnchor="middle"
                      fill="var(--text-primary)"
                      fontSize="10"
                      fontFamily="var(--font-sans)"
                      fontWeight="600"
                    >
                      LangGraph + RAG
                    </text>
                  </g>

                  {/* Node 2: iOS / Product */}
                  <g transform="translate(220, 25)">
                    <rect
                      width="130"
                      height="44"
                      rx="6"
                      fill="var(--bg-secondary)"
                      stroke="var(--accent-secondary)"
                      strokeWidth="1.2"
                    />
                    <text
                      x="65"
                      y="20"
                      textAnchor="middle"
                      fill="var(--accent-secondary)"
                      fontSize="9"
                      fontFamily="var(--font-mono)"
                    >
                      02 // PRODUCT
                    </text>
                    <text
                      x="65"
                      y="34"
                      textAnchor="middle"
                      fill="var(--text-primary)"
                      fontSize="10"
                      fontFamily="var(--font-sans)"
                      fontWeight="600"
                    >
                      SwiftUI + React
                    </text>
                  </g>

                  {/* Center Hub */}
                  <g transform="translate(130, 88)">
                    <rect
                      width="120"
                      height="34"
                      rx="6"
                      fill="var(--bg-secondary)"
                      stroke="var(--border-color)"
                      strokeWidth="1.5"
                    />
                    <text
                      x="60"
                      y="21"
                      textAnchor="middle"
                      fill="var(--text-primary)"
                      fontSize="10"
                      fontFamily="var(--font-mono)"
                      fontWeight="600"
                    >
                      SYSTEMS CORE
                    </text>
                  </g>

                  {/* Node 3: Backend */}
                  <g transform="translate(115, 155)">
                    <rect
                      width="150"
                      height="42"
                      rx="6"
                      fill="var(--bg-secondary)"
                      stroke="var(--border-color)"
                      strokeWidth="1.2"
                    />
                    <text
                      x="75"
                      y="18"
                      textAnchor="middle"
                      fill="var(--text-secondary)"
                      fontSize="9"
                      fontFamily="var(--font-mono)"
                    >
                      03 // INFRASTRUCTURE
                    </text>
                    <text
                      x="75"
                      y="32"
                      textAnchor="middle"
                      fill="var(--text-primary)"
                      fontSize="10"
                      fontFamily="var(--font-sans)"
                      fontWeight="600"
                    >
                      FastAPI • PostgreSQL
                    </text>
                  </g>
                </svg>
              </div>

              {/* Compact Telemetry Info Panel */}
              <dl className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {profile.telemetryPanel.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-md border border-[var(--border-color)] bg-[var(--bg-primary)] px-3 py-2"
                  >
                    <dt className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-secondary)]">
                      {item.label}
                    </dt>
                    <dd className="mt-0.5 text-xs font-medium text-[var(--text-primary)]">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
