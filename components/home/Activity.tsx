import { getContributions, getRecentCommits, type Commit, type Day } from "@/lib/github";
import { site } from "@/lib/site";
import { ScrollToEnd } from "@/components/ScrollToEnd";

const LEVEL_BG = [
  "rgb(255 255 255 / 0.05)",
  "rgb(182 156 255 / 0.28)",
  "rgb(182 156 255 / 0.5)",
  "rgb(182 156 255 / 0.75)",
  "rgb(182 156 255 / 1)",
];

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export async function Activity() {
  const [contrib, commits] = await Promise.all([getContributions(), getRecentCommits()]);
  const profile = `https://github.com/${site.githubUser}`;

  return (
    <section id="activity" className="border-t border-line">
      <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-32">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow flex items-center gap-2">
              <span className="relative flex size-1.5">
                <span className="ping absolute inline-flex size-full rounded-full bg-live" />
                <span className="relative inline-flex size-1.5 rounded-full bg-live" />
              </span>
              Live from GitHub
            </p>
            <h2 className="mt-4 font-display text-[clamp(2.4rem,6vw,4.5rem)] font-semibold leading-[0.95] tracking-[-0.04em]">
              Days I <span className="font-serif font-normal italic text-accent">code</span>
            </h2>
          </div>
          <a href={profile} target="_blank" rel="noopener noreferrer" className="btn-ghost">
            @{site.githubUser} <span aria-hidden>↗</span>
          </a>
        </div>

        {contrib ? (
          <>
            <dl className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-line bg-line lg:grid-cols-4">
              <Stat
                label={contrib.includesPrivate ? "Contributions in the last year, private included" : "Contributions in the last year"}
                value={contrib.total.toLocaleString("en-US")} />
              {contrib.currentStreak > 1 ? (
                <Stat label="Current streak" value={`${contrib.currentStreak} days`} />
              ) : (
                <Stat label="Days with commits" value={contrib.activeDays.toLocaleString("en-US")} />
              )}
              <Stat label="Longest streak" value={`${contrib.longestStreak} ${plural(contrib.longestStreak, "day")}`} />
              <Stat
                label={contrib.bestDay ? `Best day · ${formatDay(contrib.bestDay.date)}` : "Best day"}
                value={contrib.bestDay ? `${contrib.bestDay.count} commits` : "—"}
              />
            </dl>
            <Calendar days={contrib.days} />
          </>
        ) : (
          <Fallback href={profile} what="contribution calendar" />
        )}

        <div className="mt-14">
          <div className="flex items-baseline justify-between gap-4 border-b border-line pb-4">
            <h3 className="font-display text-2xl font-semibold tracking-tight">Latest commits</h3>
            <p className="font-mono text-xs text-dim">Refreshed every 10 min</p>
          </div>
          {commits && commits.length > 0 ? (
            <CommitList commits={commits} />
          ) : (
            <p className="mt-6 text-muted">
              Most of my current work lives in private repositories.{" "}
              <a href={profile} className="text-fg underline decoration-line-strong underline-offset-4 hover:decoration-accent">
                See my public profile on GitHub
              </a>
              .
            </p>
          )}
        </div>
      </div>
    </section>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col bg-ink p-5 sm:p-7">
      <dt className="order-2 mt-2 text-sm text-muted">{label}</dt>
      <dd className="order-1 font-display text-3xl font-semibold tracking-tight sm:text-4xl">{value}</dd>
    </div>
  );
}

function Calendar({ days }: { days: Day[] }) {
  // Pad the start so the first column begins on Sunday, like GitHub.
  const first = new Date(days[0].date + "T00:00:00Z");
  const pad = first.getUTCDay();
  const cells: (Day | null)[] = [...Array(pad).fill(null), ...days];
  const weeks: (Day | null)[][] = [];
  for (let i = 0; i < cells.length; i += 7) weeks.push(cells.slice(i, i + 7));

  // Month label above the first week that starts in a new month.
  const labels = weeks.map((w, i) => {
    const d = w.find(Boolean);
    if (!d) return "";
    const m = new Date(d.date + "T00:00:00Z").getUTCMonth();
    const prev = weeks[i - 1]?.find(Boolean);
    const pm = prev ? new Date(prev.date + "T00:00:00Z").getUTCMonth() : -1;
    return m !== pm && i < weeks.length - 1 ? MONTHS[m] : "";
  });

  return (
    <figure className="mt-6 rounded-3xl border border-line bg-panel/60 p-5 sm:p-7">
      <ScrollToEnd className="overflow-x-auto pb-2 [scrollbar-width:thin]">
        <div
          className="grid min-w-[680px] gap-[3px]"
          style={{ gridTemplateColumns: `repeat(${weeks.length}, minmax(0, 1fr))` }}
        >
          {labels.map((l, i) => (
            <span key={`m-${i}`} aria-hidden className="overflow-visible whitespace-nowrap pb-1 font-mono text-[10px] text-dim">
              {l}
            </span>
          ))}
        </div>
        <div
          className="grid min-w-[680px] grid-flow-col grid-rows-7 gap-[3px]"
          style={{ gridTemplateColumns: `repeat(${weeks.length}, minmax(0, 1fr))` }}
          role="img"
          aria-label={`GitHub contribution calendar: ${days.reduce((s, d) => s + d.count, 0)} contributions in the last year`}
        >
          {cells.map((d, j) =>
            d ? (
              <span
                key={d.date}
                title={`${d.count === 0 ? "No" : d.count} ${plural(d.count, "contribution")} on ${formatDay(d.date)}`}
                className="aspect-square rounded-[3px] transition-transform hover:scale-125"
                style={{ background: LEVEL_BG[d.level] }}
              />
            ) : (
              <span key={`pad-${j}`} />
            ),
          )}
        </div>
      </ScrollToEnd>
      <figcaption className="mt-4 flex items-center justify-end gap-1.5 font-mono text-[10px] text-dim">
        Less
        {LEVEL_BG.map((bg) => (
          <span key={bg} className="size-[11px] rounded-[3px]" style={{ background: bg }} />
        ))}
        More
      </figcaption>
    </figure>
  );
}

function CommitList({ commits }: { commits: Commit[] }) {
  return (
    <ol className="mt-2 divide-y divide-line">
      {commits.map((c) => {
        const body = (
          <>
            <span className="font-mono text-xs text-accent">{c.sha}</span>
            <span className="min-w-0">
              <span className={`block truncate ${c.message ? "group-hover:text-fg" : "text-muted"}`}>
                {c.message ?? "Commit to a private repository"}
              </span>
              <span className="flex items-center gap-2 font-mono text-xs text-dim">
                {c.repo}
                {c.private && (
                  <span className="rounded-full border border-line px-1.5 py-px text-[10px] uppercase tracking-wider">
                    private
                  </span>
                )}
              </span>
            </span>
            <time dateTime={c.date} className="whitespace-nowrap font-mono text-xs text-dim">
              {timeAgo(c.date)}
            </time>
          </>
        );
        const cls = "group grid grid-cols-[auto_1fr_auto] items-center gap-4 py-4";
        return (
          <li key={`${c.repo}-${c.sha}`}>
            {c.url ? (
              <a href={c.url} target="_blank" rel="noopener noreferrer" className={cls}>
                {body}
              </a>
            ) : (
              <div className={cls}>{body}</div>
            )}
          </li>
        );
      })}
    </ol>
  );
}

function Fallback({ href, what }: { href: string; what: string }) {
  return (
    <div className="mt-12 rounded-3xl border border-dashed border-line-strong p-8 text-center text-muted">
      GitHub didn&apos;t answer just now, so the {what} couldn&apos;t load.{" "}
      <a href={href} className="text-fg underline underline-offset-4">
        View it on GitHub
      </a>
      .
    </div>
  );
}

function plural(n: number, word: string) {
  return n === 1 ? word : `${word}s`;
}

function formatDay(date: string) {
  return new Date(date + "T00:00:00Z").toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "UTC" });
}

function timeAgo(iso: string) {
  const s = Math.max(0, (Date.now() - new Date(iso).getTime()) / 1000);
  const units: [number, string][] = [
    [31536000, "y"],
    [2592000, "mo"],
    [86400, "d"],
    [3600, "h"],
    [60, "m"],
  ];
  for (const [secs, u] of units) if (s >= secs) return `${Math.floor(s / secs)}${u} ago`;
  return "just now";
}
