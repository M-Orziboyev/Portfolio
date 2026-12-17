import "server-only";
import { site } from "./site";

/*
 * GitHub data for the "Days I code" section.
 *
 * Without a token only PUBLIC activity is visible to anyone, so the calendar
 * and commit feed miss work done in private repositories. Set GITHUB_TOKEN
 * to a token that belongs to the profile owner and the site reads the owner's
 * own view instead: private contributions in the calendar, and private repos
 * in the commit feed (shown without their commit messages).
 */

const token = process.env.GITHUB_TOKEN;

function ghHeaders(): HeadersInit {
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
  };
  if (token) headers.Authorization = `Bearer ${token}`;
  return headers;
}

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
  includesPrivate: boolean;
};

export async function getContributions(user = site.githubUser): Promise<Contributions | null> {
  const fromToken = token ? await calendarFromGraphQL(user) : null;
  const result = fromToken ?? (await calendarFromPublicProfile(user));
  if (!result) return null;
  const today = new Date().toISOString().slice(0, 10);
  const days = result.days.filter((d) => d.date <= today);
  return { total: result.total, days, includesPrivate: !!fromToken, ...streaks(days) };
}

const LEVELS: Record<string, Day["level"]> = {
  NONE: 0,
  FIRST_QUARTILE: 1,
  SECOND_QUARTILE: 2,
  THIRD_QUARTILE: 3,
  FOURTH_QUARTILE: 4,
};

/** The owner's own calendar, private contributions included. */
async function calendarFromGraphQL(user: string) {
  try {
    const res = await fetch("https://api.github.com/graphql", {
      method: "POST",
      headers: { ...ghHeaders(), "Content-Type": "application/json" },
      body: JSON.stringify({
        query: `query($login: String!) {
          user(login: $login) {
            contributionsCollection {
              contributionCalendar {
                totalContributions
                weeks { contributionDays { date contributionCount contributionLevel } }
              }
            }
          }
        }`,
        variables: { login: user },
      }),
      next: { revalidate: 600 },
    });
    if (!res.ok) return null;
    const json = (await res.json()) as {
      data?: {
        user?: {
          contributionsCollection: {
            contributionCalendar: {
              totalContributions: number;
              weeks: { contributionDays: { date: string; contributionCount: number; contributionLevel: string }[] }[];
            };
          };
        };
      };
    };
    const cal = json.data?.user?.contributionsCollection.contributionCalendar;
    if (!cal) return null;
    const days = cal.weeks.flatMap((w) =>
      w.contributionDays.map<Day>((d) => ({
        date: d.date,
        count: d.contributionCount,
        level: LEVELS[d.contributionLevel] ?? 0,
      })),
    );
    return { total: cal.totalContributions, days };
  } catch {
    return null;
  }
}

/**
 * Public profile graph via github-contributions-api.jogruber.de (no token needed).
 * Includes private work only if "Private contributions" is enabled on the GitHub profile.
 */
async function calendarFromPublicProfile(user: string) {
  try {
    const res = await fetch(`https://github-contributions-api.jogruber.de/v4/${user}?y=last`, {
      next: { revalidate: 600 },
    });
    if (!res.ok) return null;
    const data = (await res.json()) as { total: { lastYear: number }; contributions: Day[] };
    return { total: data.total.lastYear, days: data.contributions };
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
  /** null for private repositories: their messages are never published. */
  message: string | null;
  repo: string;
  /** null for private repositories (the link would 404 for visitors). */
  url: string | null;
  date: string;
  private: boolean;
};

type Repo = { name: string; full_name: string; fork: boolean; private: boolean; pushed_at: string };

/**
 * Latest commits across the most recently pushed repositories.
 * With a token: the owner's repos including private and organisation ones.
 * Without: public repos only. ~7 requests per refresh, cached for 10 minutes.
 */
export async function getRecentCommits(user = site.githubUser, limit = 8): Promise<Commit[] | null> {
  try {
    const reposUrl = token
      ? "https://api.github.com/user/repos?sort=pushed&direction=desc&per_page=15&affiliation=owner,collaborator,organization_member"
      : `https://api.github.com/users/${user}/repos?sort=pushed&direction=desc&per_page=15&type=owner`;
    const reposRes = await fetch(reposUrl, { headers: ghHeaders(), next: { revalidate: 600 } });
    if (!reposRes.ok) return null;
    const repos = ((await reposRes.json()) as Repo[])
      .filter((r) => !r.fork)
      .sort((a, b) => b.pushed_at.localeCompare(a.pushed_at))
      .slice(0, 6);

    const lists = await Promise.all(
      repos.map(async (repo) => {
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
          message: repo.private ? null : c.commit.message.split("\n")[0],
          repo: repo.name,
          url: repo.private ? null : c.html_url,
          date: c.commit.author?.date ?? c.commit.committer?.date ?? "",
          private: repo.private,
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
