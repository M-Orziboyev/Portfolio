import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BrowserFrame } from "@/components/BrowserFrame";
import { getProject, projects } from "@/lib/projects";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  return {
    title: `${p.name} — ${p.kind}`,
    description: p.tagline,
    openGraph: { title: `${p.name} — ${p.kind}`, description: p.tagline, images: [p.cover.src] },
  };
}

export default async function CaseStudy({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();

  const i = projects.indexOf(p);
  const next = projects[(i + 1) % projects.length];

  return (
    <article style={{ "--accent": p.accent } as React.CSSProperties}>
      <header className="relative isolate overflow-hidden pt-36 sm:pt-44">
        <div aria-hidden className="bg-grid absolute inset-0 -z-10" />
        <div
          aria-hidden
          className="absolute left-1/2 top-0 -z-10 h-[30rem] w-[50rem] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-30 blur-[140px]"
          style={{ background: p.accent }}
        />
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Link href="/#work" className="font-mono text-xs text-muted hover:text-fg">
            ← All work
          </Link>
          <div className="rise mt-8 flex flex-wrap items-center gap-3 font-mono text-xs text-muted">
            <span>{p.kind}</span>
            <span aria-hidden>·</span>
            <span>{p.year}</span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-live/30 bg-live/10 px-2.5 py-1 text-[10px] uppercase tracking-wider text-live">
              <span className="size-1.5 rounded-full bg-live" /> {p.status}
            </span>
          </div>
          <h1 className="rise mt-5 font-display text-[clamp(3.2rem,11vw,9rem)] font-semibold leading-[0.88] tracking-[-0.05em]">
            {p.name}
            <span style={{ color: p.accent }}>.</span>
          </h1>
          <p className="rise mt-6 max-w-3xl text-xl leading-relaxed text-muted sm:text-2xl" style={{ animationDelay: "100ms" }}>
            {p.tagline}
          </p>
          <div className="rise mt-8 flex flex-wrap gap-3" style={{ animationDelay: "160ms" }}>
            <a href={p.live} target="_blank" rel="noopener noreferrer" className="btn-primary">
              {p.liveLabel ?? "Visit live site"} <span aria-hidden>↗</span>
            </a>
            {p.repo && (
              <a href={p.repo} target="_blank" rel="noopener noreferrer" className="btn-ghost">
                Source code
              </a>
            )}
          </div>

          <div className="rise mt-16" style={{ animationDelay: "220ms" }}>
            <BrowserFrame bare={p.frame === "bare"} url={p.live} src={p.cover.src} alt={p.cover.alt} priority sizes="(min-width: 1152px) 1088px, 94vw" />
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-32">
        {/* Overview */}
        <section className="grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-16">
          <h2 className="eyebrow pt-2">Overview</h2>
          <div className="space-y-6">
            <p className="font-display text-2xl leading-snug tracking-tight sm:text-3xl">{p.summary}</p>
            <p className="text-lg leading-relaxed text-muted">{p.problem}</p>
          </div>
        </section>

        {/* Facts */}
        <dl className="mt-20 grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-3">
          {p.facts.map((f) => (
            <div key={f.label} className="flex flex-col bg-ink p-7">
              <dt className="order-2 mt-2 text-sm text-muted">{f.label}</dt>
              <dd className="order-1 font-display text-4xl font-semibold tracking-tight" style={{ color: p.accent }}>
                {f.value}
              </dd>
            </div>
          ))}
        </dl>

        {/* Highlights */}
        <section className="mt-28">
          <h2 className="eyebrow">What makes it good</h2>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {p.highlights.map((h, n) => (
              <li key={h.title} className="reveal rounded-3xl border border-line bg-panel/60 p-7">
                <span className="font-mono text-xs" style={{ color: p.accent }}>
                  {String(n + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-4 text-lg font-semibold">{h.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{h.text}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* Gallery */}
        <section className="mt-28 space-y-6">
          <h2 className="eyebrow">Inside the product</h2>
          <div className="grid gap-6 lg:grid-cols-2">
            {p.gallery.map((g) => (
              <figure key={g.src} className="reveal">
                <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-line-strong">
                  <Image src={g.src} alt={g.alt} fill sizes="(min-width: 1024px) 540px, 94vw" className="object-cover object-top" />
                </div>
                <figcaption className="mt-3 text-sm text-muted">{g.alt}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        {/* Stack */}
        <section className="mt-28 grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-16">
          <h2 className="eyebrow pt-2">Tech stack</h2>
          <dl className="divide-y divide-line border-y border-line">
            {p.stack.map((s) => (
              <div key={s.group} className="grid gap-3 py-5 sm:grid-cols-[10rem_1fr]">
                <dt className="text-muted">{s.group}</dt>
                <dd className="flex flex-wrap gap-2">
                  {s.items.map((t) => (
                    <span key={t} className="chip text-fg">
                      {t}
                    </span>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        {/* Next project */}
        <Link
          href={`/work/${next.slug}`}
          className="group mt-32 block rounded-[28px] border border-line bg-panel p-8 transition-colors hover:border-line-strong sm:p-12"
        >
          <p className="eyebrow">Next project</p>
          <p className="mt-4 flex items-center justify-between gap-6 font-display text-[clamp(2.4rem,7vw,5rem)] font-semibold leading-none tracking-[-0.04em]">
            {next.name}
            <span
              aria-hidden
              className="text-dim transition-transform duration-500 ease-out-expo group-hover:translate-x-2 group-hover:text-fg"
            >
              →
            </span>
          </p>
          <p className="mt-3 text-muted">{next.kind}</p>
        </Link>
      </div>
    </article>
  );
}
