import type { Metadata } from "next";
import { Feed, type FeedItem } from "@/components/blog/Feed";
import { formatNoteTime, getEntries } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog",
  description: "Articles on software engineering, AI agents and economics, plus short notes from my days.",
  alternates: { canonical: "/blog", types: { "application/rss+xml": "/blog/rss.xml" } },
};

export default function BlogPage() {
  const items: FeedItem[] = getEntries().map((e) =>
    e.kind === "article"
      ? {
          kind: "article",
          key: `a-${e.slug}`,
          href: `/blog/${e.slug}`,
          date: e.date,
          title: e.title,
          summary: e.summary,
          tags: e.tags,
          lang: e.lang,
          readingMinutes: e.readingMinutes,
        }
      : {
          kind: "note",
          key: `n-${e.id}`,
          id: e.id,
          date: e.date,
          time: formatNoteTime(e.date),
          place: e.place,
          tags: e.tags,
          lang: e.lang,
          html: e.html,
        },
  );

  return (
    <section className="relative isolate">
      <div aria-hidden className="bg-grid absolute inset-x-0 top-0 -z-10 h-[34rem]" />
      <div className="mx-auto max-w-4xl px-5 pb-28 pt-36 sm:px-8 sm:pt-44">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow">Blog</p>
            <h1 className="mt-4 font-display text-[clamp(2.8rem,8vw,5.5rem)] font-semibold leading-[0.92] tracking-[-0.045em]">
              Notes &amp; <span className="font-serif font-normal italic text-accent">essays</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
              Longer articles on software engineering, AI agents and economics, and short notes from my days in between.
            </p>
          </div>
          <a href="/blog/rss.xml" className="btn-ghost h-9 px-4 text-[13px]">
            RSS <span aria-hidden>↗</span>
          </a>
        </div>

        <div className="mt-14">
          <Feed items={items} />
        </div>
      </div>
    </section>
  );
}
