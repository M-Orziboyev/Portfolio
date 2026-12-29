"use client";

import Link from "next/link";
import { useState } from "react";

export type FeedItem =
  | {
      kind: "article";
      key: string;
      href: string;
      date: string;
      title: string;
      summary: string;
      tags: string[];
      lang: string;
      readingMinutes: number;
    }
  | {
      kind: "note";
      key: string;
      id: string;
      date: string;
      time: string;
      place?: string;
      tags: string[];
      lang: string;
      html: string;
    };

const filters = [
  { id: "all", label: "All" },
  { id: "article", label: "Articles" },
  { id: "note", label: "Notes" },
] as const;

type Filter = (typeof filters)[number]["id"];

export function Feed({ items }: { items: FeedItem[] }) {
  const [filter, setFilter] = useState<Filter>("all");
  const shown = filter === "all" ? items : items.filter((i) => i.kind === filter);
  const count = (f: Filter) => (f === "all" ? items.length : items.filter((i) => i.kind === f).length);

  return (
    <div>
      <div role="tablist" aria-label="Filter posts" className="flex flex-wrap gap-2">
        {filters.map((f) => (
          <button
            key={f.id}
            type="button"
            role="tab"
            aria-selected={filter === f.id}
            onClick={() => setFilter(f.id)}
            className={`btn h-9 border px-4 text-[13px] ${
              filter === f.id
                ? "border-fg bg-fg text-ink"
                : "border-line-strong text-muted hover:border-fg/40 hover:text-fg"
            }`}
          >
            {f.label}
            <span className={`font-mono text-[11px] ${filter === f.id ? "text-ink/60" : "text-dim"}`}>{count(f.id)}</span>
          </button>
        ))}
      </div>

      {shown.length === 0 ? (
        <div className="mt-10 rounded-3xl border border-dashed border-line-strong p-10 text-center">
          <p className="font-display text-xl font-semibold">
            {filter === "article" ? "The first article is on its way." : "No notes yet."}
          </p>
          <p className="mt-2 text-sm text-muted">
            {filter === "article" ? "Meanwhile, the notes feed has a few things from my days." : "Check back soon."}
          </p>
          {filter === "article" && count("note") > 0 && (
            <button type="button" onClick={() => setFilter("note")} className="btn-ghost mt-6 h-9 px-4 text-[13px]">
              Read the notes
            </button>
          )}
        </div>
      ) : (
        <ol className="relative mt-10">
          <span aria-hidden className="absolute bottom-2 left-[5px] top-2 w-px bg-line sm:left-[calc(9rem+5px)]" />
          {shown.map((item) => (
            <li key={item.key} className="relative grid gap-3 pb-12 pl-8 last:pb-0 sm:grid-cols-[9rem_1fr] sm:gap-0 sm:pl-0">
              <div className="font-mono text-xs leading-6 text-dim sm:pr-8 sm:text-right">
                <time dateTime={item.date}>{formatDay(item.date)}</time>
                {item.kind === "note" && item.time && <span className="block text-dim/80">{item.time}</span>}
              </div>
              <span
                aria-hidden
                className={`absolute left-0 top-[7px] size-[11px] rounded-full border-2 border-ink sm:left-[9rem] ${
                  item.kind === "article" ? "bg-accent" : "bg-line-strong"
                }`}
              />
              <div className="min-w-0 sm:pl-10">{item.kind === "article" ? <ArticleCard a={item} /> : <NoteCard n={item} />}</div>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}

function ArticleCard({ a }: { a: Extract<FeedItem, { kind: "article" }> }) {
  return (
    <Link
      href={a.href}
      lang={a.lang}
      className="group block rounded-3xl border border-line bg-panel/60 p-6 transition-colors hover:border-accent/40 hover:bg-panel sm:p-8"
    >
      <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
        Article · {a.readingMinutes} min read
      </p>
      <h2 className="mt-3 font-display text-2xl font-semibold leading-tight tracking-[-0.03em] sm:text-3xl">{a.title}</h2>
      {a.summary && <p className="mt-3 leading-relaxed text-muted">{a.summary}</p>}
      <div className="mt-5 flex flex-wrap items-center gap-2">
        {a.tags.map((t) => (
          <span key={t} className="chip">
            {t}
          </span>
        ))}
        <span className="ml-auto text-sm text-fg">
          Read <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
        </span>
      </div>
    </Link>
  );
}

function NoteCard({ n }: { n: Extract<FeedItem, { kind: "note" }> }) {
  return (
    <article id={`note-${n.id}`} lang={n.lang} className="scroll-mt-28">
      <div className="prose-blog prose-note" dangerouslySetInnerHTML={{ __html: n.html }} />
      <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-[11px] text-dim">
        <span>Note</span>
        {n.place && (
          <>
            <span aria-hidden>·</span>
            <span>{n.place}</span>
          </>
        )}
        {n.tags.map((t) => (
          <span key={t}>#{t}</span>
        ))}
        <a href={`#note-${n.id}`} className="hover:text-fg" aria-label="Link to this note">
          ¶
        </a>
      </div>
    </article>
  );
}

function formatDay(iso: string) {
  return new Intl.DateTimeFormat("en-GB", { timeZone: "UTC", day: "numeric", month: "short", year: "numeric" }).format(
    new Date(iso),
  );
}
