"use client";

import React, { useState } from "react";
import { CheckCircle2, FileDown, Mail, Send } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import { profile } from "@/data/profile";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    setFeedback("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });

      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setFeedback(data.error || "Something went wrong. Please try again.");
        return;
      }

      setStatus("success");
      setFeedback(data.message || "Message sent successfully!");
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      setStatus("error");
      setFeedback("Network error. Please email me directly.");
    }
  };

  return (
    <section id="contact" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="07"
          label="Contact"
          title="Let's Build Something Meaningful"
          description="Open to discussing software engineering roles, AI systems architecture, and product collaborations."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Direct Channels */}
          <div className="space-y-4 lg:col-span-5">
            <div className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-secondary)] p-6">
              <h3 className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent-primary)]">
                {"// Direct Channels"}
              </h3>

              <div className="mt-5 space-y-4">
                <a
                  href={`mailto:${profile.email}`}
                  className="flex items-center gap-3 rounded-lg border border-[var(--border-color)] bg-[var(--bg-primary)] p-3.5 text-sm text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)]"
                >
                  <Mail className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
                  <span className="truncate font-mono text-xs">{profile.email}</span>
                </a>

                <a
                  href={profile.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-lg border border-[var(--border-color)] bg-[var(--bg-primary)] p-3.5 text-sm text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)]"
                >
                  <LinkedinIcon className="h-4 w-4 text-[var(--accent-primary)]" />
                  <span className="font-mono text-xs">linkedin.com/in/tripathipratyush</span>
                </a>

                <a
                  href={profile.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-lg border border-[var(--border-color)] bg-[var(--bg-primary)] p-3.5 text-sm text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)]"
                >
                  <GithubIcon className="h-4 w-4 text-[var(--accent-primary)]" />
                  <span className="font-mono text-xs">github.com/{profile.githubUsername}</span>
                </a>

                <a
                  href={profile.links.resume}
                  target="_blank"
                  rel="noopener noreferrer"
                  download
                  className="flex items-center justify-center gap-2 rounded-lg bg-[var(--accent-primary)] px-4 py-3 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--bg-primary)] transition-opacity hover:opacity-90"
                >
                  <FileDown className="h-4 w-4" aria-hidden="true" />
                  <span>Download Resume (PDF)</span>
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-secondary)] p-6 sm:p-8"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block font-mono text-xs uppercase tracking-wider text-[var(--text-secondary)]"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    minLength={2}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full rounded-md border border-[var(--border-color)] bg-[var(--bg-primary)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/60 focus:border-[var(--accent-primary)] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block font-mono text-xs uppercase tracking-wider text-[var(--text-secondary)]"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="w-full rounded-md border border-[var(--border-color)] bg-[var(--bg-primary)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/60 focus:border-[var(--accent-primary)] focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="mb-2 block font-mono text-xs uppercase tracking-wider text-[var(--text-secondary)]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  required
                  minLength={10}
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about the role, project, or idea..."
                  className="w-full rounded-md border border-[var(--border-color)] bg-[var(--bg-primary)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/60 focus:border-[var(--accent-primary)] focus:outline-none"
                />
              </div>

              {feedback && (
                <div
                  role="status"
                  className={`mt-4 flex items-center gap-2 rounded-md border px-3.5 py-2.5 font-mono text-xs ${
                    status === "success"
                      ? "border-[var(--accent-primary)] bg-[var(--bg-primary)] text-[var(--accent-primary)]"
                      : "border-[var(--accent-secondary)] bg-[var(--bg-primary)] text-[var(--accent-secondary)]"
                  }`}
                >
                  {status === "success" && <CheckCircle2 className="h-4 w-4 shrink-0" />}
                  <span>{feedback}</span>
                </div>
              )}

              <div className="mt-6 flex justify-end">
                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="inline-flex items-center gap-2 rounded-md bg-[var(--accent-primary)] px-6 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--bg-primary)] transition-opacity hover:opacity-90 disabled:opacity-50"
                >
                  <Send className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{status === "submitting" ? "Sending..." : "Send Message"}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
