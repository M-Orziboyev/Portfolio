import "server-only";
import { site } from "./site";

/* ------------------------------------------------------------------ */
/* Contribution calendar                                               */
/* ------------------------------------------------------------------ */

export type Day = { date: string; count: number; level: 0 | 1 | 2 | 3 | 4 };

export type Contributions = {
  total: number;
  days: Day[];
  currentStreak: number;
  longestStreak: number;
  bestDay: Day | null;
  activeDays: number;
};

/**
 * GitHub has no public API for the contribution graph, so we read it from
 * github-contributions-api.jogruber.de, which mirrors the profile's graph.
 * (The old site used react-github-calendar v3, whose backend was shut down —
 * that is why the calendar was blank.) Cached for an hour.
 */
export async function getContributions(user = site.githubUser): Promise<Contributions | null> {
  try {
    const res = await fetch(`https://github-contributions-api.jogruber.de/v4/${user}?y=last`, {
      next: { revalidate: 3600 },
    });
    if (!res.ok) return null;
    const data = (await res.json()) as { total: { lastYear: number }; contributions: Day[] };
    const today = new Date().toISOString().slice(0, 10);
    const days = data.contributions.filter((d) => d.date <= today);
    return { total: data.total.lastYear, days, ...streaks(days) };
  } catch {
    return null;
  }
}

function streaks(days: Day[]) {
  let longest = 0;
  let run = 0;
  let best: Day | null = null;
  let active = 0;
  for (const d of days) {
    if (d.count > 0) {
      run += 1;
      active += 1;
      longest = Math.max(longest, run);
      if (!best || d.count > best.count) best = d;
    } else {
      run = 0;
    }
  }
  // Current streak: count back from today; an empty "today" doesn't break it yet.
  let current = 0;
  for (let i = days.length - 1; i >= 0; i--) {
    if (days[i].count > 0) current += 1;
    else if (i === days.length - 1) continue;
    else break;
  }
  return { currentStreak: current, longestStreak: longest, bestDay: best, activeDays: active };
}

/* ------------------------------------------------------------------ */
/* Recent commits                                                      */
/* ------------------------------------------------------------------ */

export type Commit = {
  sha: string;
  message: string;
  repo: string;
  url: string;
  date: string;
};

function ghHeaders(): HeadersInit {
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
  };
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  return headers;
}

/**
 * Latest public commits across the most recently pushed repositories.
 * The Events API no longer includes commit lists in push events, so we read
 * commits per repository instead. Cached for 10 minutes; ~5 requests per refresh.
 */
export async function getRecentCommits(user = site.githubUser, limit = 8): Promise<Commit[] | null> {
  try {
    const reposRes = await fetch(
      `https://api.github.com/users/${user}/repos?sort=pushed&direction=desc&per_page=10&type=owner`,
      { headers: ghHeaders(), next: { revalidate: 600 } },
    );
    if (!reposRes.ok) return null;
    const repos = (await reposRes.json()) as { name: string; fork: boolean; full_name: string }[];

    const lists = await Promise.all(
      repos
        .filter((r) => !r.fork)
        .slice(0, 4)
        .map(async (repo) => {
          const res = await fetch(
            `https://api.github.com/repos/${repo.full_name}/commits?author=${user}&per_page=5`,
            { headers: ghHeaders(), next: { revalidate: 600 } },
          );
          if (!res.ok) return [];
          const commits = (await res.json()) as {
            sha: string;
            html_url: string;
            commit: { message: string; author: { date: string } | null; committer: { date: string } | null };
          }[];
          return commits.map<Commit>((c) => ({
            sha: c.sha.slice(0, 7),
            message: c.commit.message.split("\n")[0],
            repo: repo.name,
            url: c.html_url,
            date: c.commit.author?.date ?? c.commit.committer?.date ?? "",
          }));
        }),
    );

    return lists
      .flat()
      .sort((a, b) => b.date.localeCompare(a.date))
      .slice(0, limit);
  } catch {
    return null;
  }
}
