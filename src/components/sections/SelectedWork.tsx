"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, Layers, ShieldCheck, Smartphone } from "lucide-react";
import { projects } from "@/data/projects";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function SelectedWork() {
  return (
    <section id="work" className="border-b border-[var(--border-color)] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="02"
          label="Selected Work"
          title="Shipped Products & AI Systems"
          description="Production software, multi-agent AI pipelines, and award-winning systems built from architecture to deployment."
        />

        <div className="space-y-8">
          {projects.map((project, idx) => (
            <motion.article
              key={project.slug}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className="group rounded-xl border border-[var(--border-color)] bg-[var(--bg-secondary)] p-6 transition-colors hover:border-[var(--accent-primary)] sm:p-8"
            >
              <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
                {/* Project Info */}
                <div className="lg:col-span-7">
                  <div className="mb-3 flex flex-wrap items-center gap-3 font-mono text-xs">
                    <span className="rounded border border-[var(--border-color)] bg-[var(--bg-primary)] px-2 py-0.5 text-[var(--accent-secondary)]">
                      {project.code}
                    </span>
                    <span className="uppercase tracking-wider text-[var(--accent-primary)]">
                      {project.category}
                    </span>
                  </div>

                  <h3 className="text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
                    {project.title}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-[var(--text-secondary)]">
                    {project.tagline}
                  </p>

                  <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                    {project.shortDescription}
                  </p>

                  {/* Key Achievement Banner */}
                  <div className="mt-5 rounded-md border border-[var(--border-color)] bg-[var(--bg-primary)] px-3.5 py-2.5 font-mono text-xs text-[var(--text-primary)]">
                    <span className="mr-2 text-[var(--accent-secondary)]">★</span>
                    {project.keyAchievement}
                  </div>

                  {/* Tech Stack */}
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-[var(--border-color)] bg-[var(--bg-primary)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-secondary)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="mt-6 flex flex-wrap items-center gap-4">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-2 rounded-md bg-[var(--accent-primary)] px-4 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--bg-primary)] transition-opacity hover:opacity-90"
                    >
                      <span>View Case Study</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>

                {/* Project Visual */}
                <div className="lg:col-span-5">
                  {project.slug === "calwise" && project.screenshots?.[0] ? (
                    <div className="relative overflow-hidden rounded-lg border border-[var(--border-color)] bg-[var(--bg-primary)] p-4">
                      <div className="mb-2 flex items-center justify-between font-mono text-[10px] text-[var(--text-secondary)]">
                        <span className="flex items-center gap-1.5">
                          <Smartphone className="h-3 w-3 text-[var(--accent-secondary)]" />
                          APP STORE SCREENSHOTS
                        </span>
                        <span>iOS NATIVE</span>
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div className="relative aspect-[9/16] overflow-hidden rounded-md border border-[var(--border-color)]">
                          <Image
                            src="/images/projects/calwise/calwise-home.jpg"
                            alt="Calwise Home Screen"
                            fill
                            sizes="(max-width: 768px) 45vw, 200px"
                            className="object-cover"
                          />
                        </div>
                        <div className="relative aspect-[9/16] overflow-hidden rounded-md border border-[var(--border-color)]">
                          <Image
                            src="/images/projects/calwise/calwise-camera.jpg"
                            alt="Calwise Camera Scan Screen"
                            fill
                            sizes="(max-width: 768px) 45vw, 200px"
                            className="object-cover"
                          />
                        </div>
                      </div>
                    </div>
                  ) : project.slug === "codesentinel-ai" ? (
                    <div className="rounded-lg border border-[var(--border-color)] bg-[var(--bg-primary)] p-5">
                      <div className="mb-3 flex items-center justify-between font-mono text-[10px] text-[var(--text-secondary)]">
                        <span className="flex items-center gap-1.5">
                          <Layers className="h-3 w-3 text-[var(--accent-primary)]" />
                          MULTI-AGENT PIPELINE
                        </span>
                        <span>7 AGENTS // &lt;40s</span>
                      </div>
                      <div className="space-y-2.5 font-mono text-xs">
                        <div className="rounded border border-[var(--border-color)] bg-[var(--bg-secondary)] px-3 py-2 text-[var(--text-primary)]">
                          1. GitHub PR Webhook → FastAPI
                        </div>
                        <div className="rounded border border-[var(--border-color)] bg-[var(--bg-secondary)] px-3 py-2 text-[var(--accent-primary)]">
                          2. ChromaDB RAG (2,500+ Files)
                        </div>
                        <div className="grid grid-cols-2 gap-2 text-[11px]">
                          <div className="rounded border border-[var(--border-color)] bg-[var(--bg-secondary)] px-2.5 py-1.5 text-[var(--text-secondary)]">
                            Quality &amp; Arch
                          </div>
                          <div className="rounded border border-[var(--border-color)] bg-[var(--bg-secondary)] px-2.5 py-1.5 text-[var(--text-secondary)]">
                            Security &amp; Perf
                          </div>
                        </div>
                        <div className="rounded border border-[var(--accent-secondary)]/50 bg-[var(--bg-secondary)] px-3 py-2 text-[var(--accent-secondary)]">
                          3. Automated PR Review &amp; Fixes
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="rounded-lg border border-[var(--border-color)] bg-[var(--bg-primary)] p-5">
                      <div className="mb-3 flex items-center justify-between font-mono text-[10px] text-[var(--text-secondary)]">
                        <span className="flex items-center gap-1.5">
                          <ShieldCheck className="h-3 w-3 text-[var(--accent-secondary)]" />
                          TRUSTLESS VALIDATION
                        </span>
                        <span>ETHEREUM // WEB3</span>
                      </div>
                      <div className="space-y-2.5 font-mono text-xs">
                        <div className="rounded border border-[var(--border-color)] bg-[var(--bg-secondary)] px-3 py-2 text-[var(--text-primary)]">
                          React Client + Wallet Auth
                        </div>
                        <div className="rounded border border-[var(--accent-primary)]/50 bg-[var(--bg-secondary)] px-3 py-2 text-[var(--accent-primary)]">
                          Solidity Smart Contracts (Ownership)
                        </div>
                        <div className="rounded border border-[var(--border-color)] bg-[var(--bg-secondary)] px-3 py-2 text-[var(--text-secondary)]">
                          MongoDB Event &amp; User Metadata
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
