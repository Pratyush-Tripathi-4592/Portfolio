import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowUpRight, CheckCircle2, Layers } from "lucide-react";
import { ProjectCaseStudyData } from "@/data/projects";

export function ProjectCaseStudy({ project }: { project: ProjectCaseStudyData }) {
  return (
    <article className="py-12 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Back Link */}
        <Link
          href="/#work"
          className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[var(--text-secondary)] transition-colors hover:text-[var(--accent-primary)]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to Selected Work</span>
        </Link>

        {/* Header */}
        <header className="mt-8 border-b border-[var(--border-color)] pb-10">
          <div className="mb-4 flex flex-wrap items-center gap-3 font-mono text-xs">
            <span className="rounded border border-[var(--border-color)] bg-[var(--bg-secondary)] px-2.5 py-0.5 text-[var(--accent-secondary)]">
              {project.code}
            </span>
            <span className="uppercase tracking-wider text-[var(--accent-primary)]">
              {project.category}
            </span>
            <span className="text-[var(--text-secondary)]">• {project.duration}</span>
          </div>

          <h1 className="text-4xl font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl">
            {project.title}
          </h1>
          <p className="mt-2 font-mono text-sm text-[var(--accent-primary)]">
            {project.tagline}
          </p>
          <p className="mt-5 max-w-3xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
            {project.overview}
          </p>

          {/* Metrics Grid */}
          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {project.metrics.map((m) => (
              <div
                key={m.label}
                className="rounded-lg border border-[var(--border-color)] bg-[var(--bg-secondary)] p-4"
              >
                <div className="font-heading text-2xl font-bold text-[var(--accent-secondary)] sm:text-3xl">
                  {m.value}
                </div>
                <div className="mt-1 font-mono text-[11px] text-[var(--text-secondary)]">
                  {m.label}
                </div>
              </div>
            ))}
          </div>

          {/* Stack */}
          <div className="mt-6 flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="rounded border border-[var(--border-color)] bg-[var(--bg-secondary)] px-3 py-1 font-mono text-xs text-[var(--text-primary)]"
              >
                {tech}
              </span>
            ))}
          </div>
        </header>

        {/* Calwise Real App Store Screenshots */}
        {project.screenshots && project.screenshots.length > 0 && (
          <section className="border-b border-[var(--border-color)] py-12">
            <h2 className="mb-2 font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent-primary)]">
              {"// App Store Screenshots"}
            </h2>
            <p className="mb-8 text-sm text-[var(--text-secondary)]">
              Actual production iOS application screens from Calwise.
            </p>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {project.screenshots.map((shot) => (
                <figure
                  key={shot.src}
                  className="overflow-hidden rounded-xl border border-[var(--border-color)] bg-[var(--bg-secondary)] p-3"
                >
                  <div className="relative aspect-[9/16] overflow-hidden rounded-lg border border-[var(--border-color)]">
                    <Image
                      src={shot.src}
                      alt={shot.alt}
                      fill
                      sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 300px"
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="mt-3 font-mono text-[11px] leading-relaxed text-[var(--text-secondary)]">
                    {shot.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>
        )}

        {/* Problem, Motivation, Solution */}
        <section className="grid gap-6 border-b border-[var(--border-color)] py-12 md:grid-cols-3">
          <div className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-secondary)] p-6">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent-secondary)]">
              01 // Problem Statement
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
              {project.problemStatement}
            </p>
          </div>
          <div className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-secondary)] p-6">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent-primary)]">
              02 // Motivation
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
              {project.motivation}
            </p>
          </div>
          <div className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-secondary)] p-6">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent-primary)]">
              03 // Solution
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
              {project.solution}
            </p>
          </div>
        </section>

        {/* Architecture */}
        <section className="border-b border-[var(--border-color)] py-12">
          <div className="mb-6 flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent-primary)]">
            <Layers className="h-4 w-4" aria-hidden="true" />
            <span>04 // System Architecture</span>
          </div>
          <p className="mb-6 font-mono text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
            {project.architectureSummary}
          </p>
          <div className="grid gap-4 md:grid-cols-2">
            {project.architectureLayers.map((item, idx) => (
              <div
                key={item.layer}
                className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-secondary)] p-5"
              >
                <div className="font-mono text-xs text-[var(--accent-secondary)]">
                  LAYER 0{idx + 1}
                </div>
                <h3 className="mt-1 font-bold text-[var(--text-primary)]">{item.layer}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Technology Decisions & Challenges */}
        <section className="grid gap-8 border-b border-[var(--border-color)] py-12 md:grid-cols-2">
          <div>
            <h2 className="mb-4 font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent-primary)]">
              05 // Technology Decisions
            </h2>
            <div className="space-y-4">
              {project.technologyDecisions.map((td) => (
                <div
                  key={td.decision}
                  className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-secondary)] p-5"
                >
                  <h3 className="font-semibold text-[var(--text-primary)]">{td.decision}</h3>
                  <p className="mt-1.5 text-sm text-[var(--text-secondary)]">{td.rationale}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="mb-4 font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent-secondary)]">
              06 // Engineering Challenges
            </h2>
            <ul className="space-y-3 rounded-xl border border-[var(--border-color)] bg-[var(--bg-secondary)] p-6 text-sm text-[var(--text-secondary)]">
              {project.challenges.map((c, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-secondary)]" />
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Results & Learnings */}
        <section className="grid gap-8 py-12 md:grid-cols-2">
          <div className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-secondary)] p-6">
            <h2 className="mb-4 font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent-primary)]">
              07 // Results &amp; Impact
            </h2>
            <ul className="space-y-3 text-sm text-[var(--text-primary)]">
              {project.results.map((r, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-primary)]" />
                  <span>{r}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-secondary)] p-6">
            <h2 className="mb-4 font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent-secondary)]">
              08 // Key Learnings
            </h2>
            <ul className="space-y-3 text-sm text-[var(--text-secondary)]">
              {project.learnings.map((l, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-primary)]" />
                  <span>{l}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* External Links */}
        {project.externalLinks.length > 0 && (
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[var(--border-color)] bg-[var(--bg-secondary)] p-6">
            <span className="font-mono text-xs uppercase tracking-wider text-[var(--text-secondary)]">
              Explore Further
            </span>
            <div className="flex flex-wrap gap-3">
              {project.externalLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md bg-[var(--accent-primary)] px-4 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--bg-primary)] transition-opacity hover:opacity-90"
                >
                  <span>{link.label}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </article>
  );
}
