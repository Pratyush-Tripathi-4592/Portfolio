export interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  fork: boolean;
}

export interface GitHubUserSummary {
  login: string;
  public_repos: number;
  followers: number;
  following: number;
  html_url: string;
}

export interface GitHubDataResult {
  user: GitHubUserSummary | null;
  repos: GitHubRepo[];
  isFallback: boolean;
  error?: string;
}

const GITHUB_USERNAME = "Pratyush-Tripathi-4592";

export async function fetchGitHubActivity(): Promise<GitHubDataResult> {
  try {
    const [userRes, reposRes] = await Promise.all([
      fetch(`https://api.github.com/users/${GITHUB_USERNAME}`, {
        next: { revalidate: 3600 },
        headers: { Accept: "application/vnd.github.v3+json" },
      }),
      fetch(
        `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=12`,
        {
          next: { revalidate: 3600 },
          headers: { Accept: "application/vnd.github.v3+json" },
        }
      ),
    ]);

    if (!userRes.ok || !reposRes.ok) {
      return {
        user: null,
        repos: [],
        isFallback: true,
        error: `GitHub API returned status ${userRes.status}`,
      };
    }

    const user: GitHubUserSummary = await userRes.json();
    const allRepos: GitHubRepo[] = await reposRes.json();

    const repos = allRepos
      .filter((r) => !r.fork)
      .slice(0, 6);

    return {
      user,
      repos,
      isFallback: false,
    };
  } catch {
    return {
      user: null,
      repos: [],
      isFallback: true,
      error: "Unable to reach GitHub API right now.",
    };
  }
}
