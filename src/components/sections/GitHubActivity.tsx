import React from "react";
import { ArrowUpRight, GitFork, Star } from "lucide-react";
import { GithubIcon } from "@/components/ui/BrandIcons";
import { fetchGitHubActivity } from "@/lib/github";
import { profile } from "@/data/profile";
import { SectionHeading } from "@/components/ui/SectionHeading";

export async function GitHubActivity() {
  const { user, repos, isFallback } = await fetchGitHubActivity();

  return (
    <section id="github" className="border-b border-[var(--border-color)] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="06"
          label="Open Source & Code"
          title="GitHub Activity"
          description={`Live public repositories and engineering activity from @${profile.githubUsername}.`}
        />

        {isFallback || repos.length === 0 ? (
          <div className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-secondary)] p-8 text-center">
            <GithubIcon className="mx-auto h-8 w-8 text-[var(--accent-primary)]" />
            <h3 className="mt-4 text-lg font-bold text-[var(--text-primary)]">
              Explore Repositories on GitHub
            </h3>
            <p className="mx-auto mt-2 max-w-md text-sm text-[var(--text-secondary)]">
              Live GitHub API data is temporarily unavailable or rate-limited. Visit my GitHub profile directly to inspect repositories and commit history.
            </p>
            <a
              href={profile.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-md bg-[var(--accent-primary)] px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--bg-primary)] transition-opacity hover:opacity-90"
            >
              <span>github.com/{profile.githubUsername}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        ) : (
          <>
            {user && (
              <div className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[var(--border-color)] bg-[var(--bg-secondary)] px-5 py-4 font-mono text-xs">
                <div className="flex items-center gap-3">
                  <GithubIcon className="h-4 w-4 text-[var(--accent-primary)]" />
                  <span className="font-semibold text-[var(--text-primary)]">
                    @{user.login}
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-6 text-[var(--text-secondary)]">
                  <span>
                    <strong className="text-[var(--text-primary)]">{user.public_repos}</strong>{" "}
                    Public Repos
                  </span>
                  <span>
                    <strong className="text-[var(--text-primary)]">{user.followers}</strong>{" "}
                    Followers
                  </span>
                  <a
                    href={user.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[var(--accent-primary)] hover:underline"
                  >
                    <span>View Profile</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            )}

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {repos.map((repo) => (
                <a
                  key={repo.id}
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col justify-between rounded-xl border border-[var(--border-color)] bg-[var(--bg-secondary)] p-5 transition-colors hover:border-[var(--accent-primary)]"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-mono text-sm font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent-primary)]">
                        {repo.name}
                      </h3>
                      <ArrowUpRight
                        className="h-4 w-4 shrink-0 text-[var(--text-secondary)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent-primary)]"
                        aria-hidden="true"
                      />
                    </div>
                    <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                      {repo.description || "Engineering repository."}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-[var(--border-color)] pt-3 font-mono text-[11px] text-[var(--text-secondary)]">
                    <span>{repo.language || "Code"}</span>
                    <div className="flex items-center gap-3">
                      <span className="inline-flex items-center gap-1">
                        <Star className="h-3 w-3" aria-hidden="true" />
                        {repo.stargazers_count}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <GitFork className="h-3 w-3" aria-hidden="true" />
                        {repo.forks_count}
                      </span>
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
