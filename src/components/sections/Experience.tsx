"use client";

import React from "react";
import { motion } from "framer-motion";
import { Briefcase, MapPin } from "lucide-react";
import { experiences } from "@/data/experience";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Experience() {
  return (
    <section id="experience" className="border-b border-[var(--border-color)] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="04"
          label="Professional Experience"
          title="Engineering Timeline"
          description="Production iOS, cross-platform mobile, and enterprise backend engineering across Agile teams."
        />

        <div className="relative space-y-8 pl-6 before:absolute before:top-2 before:bottom-2 before:left-[11px] before:w-px before:bg-[var(--border-color)] sm:pl-10 sm:before:left-[15px]">
          {experiences.map((exp, idx) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="relative"
            >
              {/* Timeline Node */}
              <span
                aria-hidden="true"
                className="absolute -left-6 top-6 flex h-5 w-5 items-center justify-center rounded-full border-2 border-[var(--accent-primary)] bg-[var(--bg-primary)] sm:-left-10 sm:h-7 sm:w-7"
              >
                <span className="h-2 w-2 rounded-full bg-[var(--accent-secondary)]" />
              </span>

              <div className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-secondary)] p-6 sm:p-8">
                <div className="flex flex-col justify-between gap-3 border-b border-[var(--border-color)] pb-4 sm:flex-row sm:items-center">
                  <div>
                    <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[var(--accent-primary)]">
                      <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{exp.type}</span>
                    </div>
                    <h3 className="mt-1 text-xl font-bold text-[var(--text-primary)] sm:text-2xl">
                      {exp.organization}
                    </h3>
                    <p className="text-sm font-medium text-[var(--accent-secondary)]">
                      {exp.position}
                    </p>
                  </div>

                  <div className="flex flex-col items-start gap-1 font-mono text-xs text-[var(--text-secondary)] sm:items-end">
                    <span className="rounded border border-[var(--border-color)] bg-[var(--bg-primary)] px-2.5 py-1 text-[var(--text-primary)]">
                      {exp.duration}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3 w-3" aria-hidden="true" />
                      {exp.location}
                    </span>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[var(--text-primary)] sm:text-base">
                  {exp.summary}
                </p>

                <ul className="mt-4 space-y-2 text-sm text-[var(--text-secondary)]">
                  {exp.contributions.map((item, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-primary)]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-2">
                  {exp.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-[var(--border-color)] bg-[var(--bg-primary)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-secondary)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
