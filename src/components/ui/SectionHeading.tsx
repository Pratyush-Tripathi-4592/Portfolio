import React from "react";

interface SectionHeadingProps {
  index: string;
  label: string;
  title: string;
  description?: string;
}

export function SectionHeading({
  index,
  label,
  title,
  description,
}: SectionHeadingProps) {
  return (
    <div className="mb-12 border-b border-[var(--border-color)] pb-6">
      <div className="mb-3 flex items-center gap-3 font-mono text-xs uppercase tracking-widest text-[var(--accent-primary)]">
        <span className="rounded border border-[var(--border-color)] bg-[var(--bg-secondary)] px-2 py-0.5 text-[var(--accent-secondary)]">
          {index}
        </span>
        <span>{label}</span>
      </div>
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <h2 className="text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
          {title}
        </h2>
        {description && (
          <p className="max-w-md text-sm leading-relaxed text-[var(--text-secondary)]">
            {description}
          </p>
        )}
      </div>
    </div>
  );
}
