"use client";

import React from "react";
import { motion } from "framer-motion";
import { Award, Film, GraduationCap, Music, PenTool } from "lucide-react";
import { profile } from "@/data/profile";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function About() {
  return (
    <section id="about" className="border-b border-[var(--border-color)] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="05"
          label="About Me"
          title="Engineer, Builder & Storyteller"
          description="Moving technology beyond experimentation into real-world products."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Narrative + Education */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="space-y-6 lg:col-span-7"
          >
            <div className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-secondary)] p-6 sm:p-8">
              <div className="space-y-4 text-base leading-relaxed text-[var(--text-secondary)]">
                {profile.about.narrative.map((para, idx) => (
                  <p key={idx} className={idx === 0 ? "text-lg font-medium text-[var(--text-primary)]" : ""}>
                    {para}
                  </p>
                ))}
              </div>

              {/* Education Card */}
              <div className="mt-8 rounded-lg border border-[var(--border-color)] bg-[var(--bg-primary)] p-5">
                <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[var(--accent-primary)]">
                  <GraduationCap className="h-4 w-4" aria-hidden="true" />
                  <span>Education</span>
                </div>
                <div className="mt-2 flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                  <div>
                    <h3 className="font-bold text-[var(--text-primary)]">
                      {profile.education.institution}
                    </h3>
                    <p className="text-sm text-[var(--text-secondary)]">
                      {profile.education.degree}
                    </p>
                  </div>
                  <div className="text-left font-mono text-xs sm:text-right">
                    <div className="font-semibold text-[var(--accent-secondary)]">
                      CGPA: {profile.education.cgpa}
                    </div>
                    <div className="text-[var(--text-secondary)]">
                      {profile.education.duration}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Beyond the Code */}
            <div className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-secondary)] p-6 sm:p-8">
              <div className="mb-3 flex items-center justify-between">
                <h3 className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent-secondary)]">
                  {`// ${profile.about.beyondTheCode.title}`}
                </h3>
                <div className="flex items-center gap-3 text-[var(--text-secondary)]">
                  <Film className="h-4 w-4" aria-hidden="true" />
                  <PenTool className="h-4 w-4" aria-hidden="true" />
                  <Music className="h-4 w-4" aria-hidden="true" />
                </div>
              </div>
              <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                {profile.about.beyondTheCode.description}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {profile.about.beyondTheCode.interests.map((interest) => (
                  <span
                    key={interest}
                    className="rounded border border-[var(--border-color)] bg-[var(--bg-primary)] px-3 py-1 font-mono text-xs text-[var(--text-primary)]"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Key Achievements */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.08 }}
            className="lg:col-span-5"
          >
            <div className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-secondary)] p-6 sm:p-8">
              <div className="mb-5 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[var(--accent-primary)]">
                <Award className="h-4 w-4" aria-hidden="true" />
                <span>Verified Milestones</span>
              </div>

              <div className="space-y-4">
                {profile.achievements.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-lg border border-[var(--border-color)] bg-[var(--bg-primary)] p-4"
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="font-heading text-2xl font-bold text-[var(--accent-secondary)]">
                        {item.metric}
                      </span>
                      <span className="font-mono text-xs font-medium text-[var(--text-primary)]">
                        {item.label}
                      </span>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
