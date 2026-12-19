import Image from "next/image";
import { aboutCards, site, skills, timeline } from "@/lib/site";

export function About() {
  return (
    <section id="about" className="border-t border-line">
      <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-32">
        <div className="grid gap-14 lg:grid-cols-[1fr_1.25fr] lg:gap-20">
          <div>
            <p className="eyebrow">About</p>
            <h2 className="mt-4 font-display text-[clamp(2.4rem,6vw,4.5rem)] font-semibold leading-[0.95] tracking-[-0.04em]">
              Economist&apos;s mind,
              <br />
              <span className="font-serif font-normal italic text-accent">builder&apos;s hands.</span>
            </h2>

            <div className="relative mt-10 w-fit">
              <div aria-hidden className="absolute inset-4 -z-10 rounded-full bg-accent/30 blur-3xl" />
              <Image
                src="/images/avatar.svg"
                alt={`Illustrated avatar of ${site.name}`}
                width={220}
                height={220}
                className="rounded-[2rem] border border-line bg-panel p-4"
              />
            </div>
          </div>

          <div className="space-y-6 text-lg leading-relaxed text-muted">
            <p>
              I&apos;m <span className="text-fg">{site.name}</span>, a 19-year-old full-stack developer from{" "}
              {site.hometown}, now living in <span className="text-fg">Tashkent</span>. I&apos;m a second-year{" "}
              <span className="text-fg">World Economy and International Economic Relations</span> student at Tashkent
              State University of Economics (TSUE) — and the rest of the time, I build products.
            </p>
            <p>
              I graduated from IT Park&apos;s two-year program and I&apos;m{" "}
              <span className="text-fg">IBM-certified in RAG and Agentic AI</span>. I work across JavaScript and
              TypeScript, React, Next.js and Node.js — plus Python, SQL and Stata for data. So I can ship the
              interface, the API, the payments and the AI agent, and still read the economics behind them.
            </p>
            <p>
              I also founded and lead the <span className="text-fg">IT club at TSUE</span>, where I teach free coding
              classes every weekend.
            </p>
            <blockquote className="border-l-2 border-accent pl-5 font-serif text-2xl italic text-fg">
              “Strive to build things that make a difference.”
            </blockquote>
          </div>
        </div>

        {/* Facts */}
        <div className="mt-20 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {aboutCards.map((c) => (
            <div key={c.title} className="reveal rounded-3xl border border-line bg-panel/60 p-6">
              <h3 className="eyebrow text-fg">{c.title}</h3>
              <ul className="mt-4 space-y-3 text-[15px] leading-snug text-muted">
                {c.items.map((it) => (
                  <li key={it} className="flex gap-2.5">
                    <span aria-hidden className="mt-[0.45em] size-1 shrink-0 rounded-full bg-accent" />
                    <span>{it}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Skills */}
        <div className="mt-24 grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {Object.entries(skills).map(([group, list]) => (
            <div key={group} className="bg-ink p-6 sm:p-7">
              <h3 className="eyebrow text-fg">{group}</h3>
              <ul className="mt-5 space-y-2.5">
                {list.map((s) => (
                  <li key={s} className="flex items-center gap-2.5 text-[15px]">
                    <span aria-hidden className="size-1 rounded-full bg-accent" />
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Journey */}
        <ol className="mt-16 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {timeline.map((t) => (
            <li key={t.title} className="relative border-t border-line-strong pt-5">
              <span aria-hidden className="absolute -top-[5px] left-0 size-2.5 rounded-full bg-accent" />
              <p className="font-mono text-xs text-accent">{t.period}</p>
              <h3 className="mt-2 font-medium">{t.title}</h3>
              <p className="mt-1.5 text-sm text-muted">{t.text}</p>
              {"links" in t && (
                <p className="mt-2 flex flex-wrap gap-x-3 gap-y-1 font-mono text-xs">
                  {t.links.map((l) => (
                    <a
                      key={l.href}
                      href={l.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-fg underline decoration-line-strong underline-offset-4 hover:decoration-accent"
                    >
                      {l.label} ↗
                    </a>
                  ))}
                </p>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
