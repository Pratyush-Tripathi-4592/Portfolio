"use client";

import React from "react";
import { motion } from "framer-motion";
import { Cpu, Database, Layers, Terminal } from "lucide-react";
import { languagesList, skillGroups } from "@/data/skills";
import { SectionHeading } from "@/components/ui/SectionHeading";

const iconMap: Record<string, React.ReactNode> = {
  "ai-systems": <Cpu className="h-4 w-4 text-[var(--accent-primary)]" />,
  "product-engineering": <Layers className="h-4 w-4 text-[var(--accent-secondary)]" />,
  "backend-engineering": <Database className="h-4 w-4 text-[var(--accent-primary)]" />,
  "foundations-devops": <Terminal className="h-4 w-4 text-[var(--accent-secondary)]" />,
};

export function Capabilities() {
  return (
    <section id="capabilities" className="border-b border-[var(--border-color)] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="03"
          label="Engineering Capabilities"
          title="Technical Architecture & Stack"
          description="Organized by engineering discipline—from multi-agent AI orchestration to native iOS and scalable backend systems."
        />

        {/* Core Languages Bar */}
        <div className="mb-8 flex flex-wrap items-center gap-3 rounded-xl border border-[var(--border-color)] bg-[var(--bg-secondary)] px-5 py-4">
          <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
            Languages //
          </span>
          <div className="flex flex-wrap gap-2">
            {languagesList.map((lang) => (
              <span
                key={lang}
                className="rounded border border-[var(--border-color)] bg-[var(--bg-primary)] px-3 py-1 font-mono text-xs font-medium text-[var(--text-primary)]"
              >
                {lang}
              </span>
            ))}
          </div>
        </div>

        {/* 4 Discipline Panels */}
        <div className="grid gap-6 md:grid-cols-2">
          {skillGroups.map((group, idx) => (
            <motion.div
              key={group.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
              className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-secondary)] p-6"
            >
              <div className="mb-4 flex items-center justify-between border-b border-[var(--border-color)] pb-3">
                <div className="flex items-center gap-2.5">
                  {iconMap[group.id]}
                  <h3 className="text-lg font-bold text-[var(--text-primary)]">
                    {group.title}
                  </h3>
                </div>
                <span className="font-mono text-[11px] text-[var(--text-secondary)]">
                  {group.code}
                </span>
              </div>

              <p className="mb-4 text-sm text-[var(--text-secondary)]">
                {group.subtitle}
              </p>

              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded border border-[var(--border-color)] bg-[var(--bg-primary)] px-2.5 py-1 font-mono text-xs text-[var(--text-primary)]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
