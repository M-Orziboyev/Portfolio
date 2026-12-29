import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { formatDate, getArticle, getArticles } from "@/lib/blog";
import { site } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return getArticles().map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) return {};
  return {
    title: a.title,
    description: a.summary,
    alternates: { canonical: `/blog/${a.slug}` },
    openGraph: {
      type: "article",
      title: a.title,
      description: a.summary,
      publishedTime: a.date,
      authors: [site.name],
      ...(a.cover ? { images: [a.cover] } : {}),
    },
  };
}

export default async function ArticlePage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) notFound();

  const more = getArticles()
    .filter((x) => x.slug !== a.slug)
    .slice(0, 2);

  return (
    <article lang={a.lang} className="relative isolate">
      <div aria-hidden className="bg-grid absolute inset-x-0 top-0 -z-10 h-[30rem]" />
      <header className="mx-auto max-w-3xl px-5 pt-36 sm:px-8 sm:pt-44">
        <Link href="/blog" className="font-mono text-xs text-muted hover:text-fg">
          ← Blog
        </Link>
        <div className="rise mt-8 flex flex-wrap items-center gap-3 font-mono text-xs text-muted">
          <time dateTime={a.date}>{formatDate(a.date)}</time>
          <span aria-hidden>·</span>
          <span>{a.readingMinutes} min read</span>
          {a.tags.map((t) => (
            <span key={t} className="chip">
              {t}
            </span>
          ))}
        </div>
        <h1 className="rise mt-5 font-display text-[clamp(2.4rem,7vw,4.5rem)] font-semibold leading-[0.98] tracking-[-0.04em]">
          {a.title}
        </h1>
        {a.summary && (
          <p className="rise mt-6 text-xl leading-relaxed text-muted" style={{ animationDelay: "100ms" }}>
            {a.summary}
          </p>
        )}
      </header>

      {a.cover && (
        <div className="mx-auto mt-12 max-w-4xl px-5 sm:px-8">
          <Image
            src={a.cover}
            alt=""
            width={1600}
            height={900}
            sizes="(min-width: 1024px) 896px, 92vw"
            className="h-auto w-full rounded-3xl border border-line"
            priority
          />
        </div>
      )}

      <div className="mx-auto max-w-3xl px-5 pb-24 pt-12 sm:px-8">
        <div className="prose-blog" dangerouslySetInnerHTML={{ __html: a.html }} />

        <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-8 text-sm text-muted">
          <span>
            Written by <span className="text-fg">{site.name}</span>
          </span>
          <Link href="/blog" className="btn-ghost h-9 px-4 text-[13px]">
            All posts
          </Link>
        </div>

        {more.length > 0 && (
          <div className="mt-14">
            <p className="eyebrow">Keep reading</p>
            <ul className="mt-5 grid gap-4 sm:grid-cols-2">
              {more.map((m) => (
                <li key={m.slug}>
                  <Link
                    href={`/blog/${m.slug}`}
                    className="block h-full rounded-2xl border border-line bg-panel/60 p-5 transition-colors hover:border-accent/40"
                  >
                    <p className="font-mono text-[11px] text-dim">{formatDate(m.date)}</p>
                    <p className="mt-2 font-medium leading-snug">{m.title}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </article>
  );
}
