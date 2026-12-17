import Image from "next/image";
import Link from "next/link";
import { archive, projects, type Project } from "@/lib/projects";
import { BrowserFrame } from "@/components/BrowserFrame";

export function Work() {
  return (
    <section id="work" className="mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-32">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="eyebrow">Selected work · 2026</p>
          <h2 className="mt-4 font-display text-[clamp(2.4rem,6vw,4.5rem)] font-semibold leading-[0.95] tracking-[-0.04em]">
            Products in <span className="font-serif font-normal italic text-accent">production</span>
          </h2>
        </div>
        <p className="max-w-sm text-muted">
          Products and AI agents I&apos;m building right now — each live, each solving a real problem for people
          in Uzbekistan and beyond.
        </p>
      </div>

      <div className="mt-16 flex flex-col gap-8 sm:gap-10">
        {projects.map((p, i) => (
          <FeaturedCard key={p.slug} project={p} index={i} />
        ))}
      </div>

      <div className="mt-28">
        <div className="flex items-baseline justify-between gap-4 border-b border-line pb-4">
          <h3 className="font-display text-2xl font-semibold tracking-tight">Earlier experiments</h3>
          <p className="font-mono text-xs text-dim">Where it started</p>
        </div>
        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {archive.map((a) => {
            const body = (
              <>
                <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-line">
                  <Image
                    src={a.image}
                    alt={`${a.name} screenshot`}
                    fill
                    sizes="(min-width: 1024px) 270px, (min-width: 640px) 45vw, 90vw"
                    className="object-cover object-top grayscale transition-[filter,transform] duration-500 group-hover:scale-[1.03] group-hover:grayscale-0"
                  />
                </div>
                <div className="mt-4 flex items-center justify-between gap-2">
                  <h4 className="font-medium">{a.name}</h4>
                  {a.live && (
                    <span aria-hidden className="text-dim transition-colors group-hover:text-fg">
                      ↗
                    </span>
                  )}
                </div>
                <p className="mt-1 text-sm text-muted">{a.text}</p>
                <p className="mt-3 font-mono text-[11px] text-dim">{a.stack.join(" · ")}</p>
              </>
            );
            return (
              <li key={a.name}>
                {a.live ? (
                  <a href={a.live} target="_blank" rel="noopener noreferrer" className="group block">
                    {body}
                  </a>
                ) : (
                  <div className="group">{body}</div>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

function FeaturedCard({ project: p, index }: { project: Project; index: number }) {
  const flip = index % 2 === 1;
  return (
    <article
      className="reveal group relative isolate overflow-hidden rounded-[28px] border border-line bg-panel"
      style={{ "--accent": p.accent } as React.CSSProperties}
    >
      {/* Project-coloured glow */}
      <div
        aria-hidden
        className="absolute -z-10 size-[28rem] rounded-full opacity-25 blur-[110px] transition-opacity duration-700 group-hover:opacity-40"
        style={{ background: p.accent, [flip ? "left" : "right"]: "-6rem", top: "-6rem" }}
      />

      <div className={`grid gap-8 p-6 sm:p-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12 ${flip ? "lg:[&>*:first-child]:order-2" : ""}`}>
        <div className="flex flex-col">
          <div className="flex items-center gap-3 font-mono text-xs text-muted">
            <span className="text-fg">{String(index + 1).padStart(2, "0")}</span>
            <span className="h-px w-8 bg-line-strong" />
            <span>{p.kind}</span>
            <span className="ml-auto inline-flex items-center gap-1.5 rounded-full border border-live/30 bg-live/10 px-2.5 py-1 text-[10px] uppercase tracking-wider text-live">
              <span className="size-1.5 rounded-full bg-live" /> {p.status}
            </span>
          </div>

          <h3 className="mt-6 font-display text-4xl font-semibold tracking-[-0.03em] sm:text-5xl">{p.name}</h3>
          <p className="mt-4 text-lg leading-relaxed text-muted">{p.tagline}</p>

          <dl className="mt-8 grid grid-cols-3 gap-3">
            {p.facts.map((f) => (
              <div key={f.label} className="rounded-2xl border border-line bg-white/[0.02] p-3 sm:p-4">
                <dt className="sr-only">{f.label}</dt>
                <dd>
                  <span className="block font-display text-xl font-semibold sm:text-2xl" style={{ color: p.accent }}>
                    {f.value}
                  </span>
                  <span className="mt-1 block text-xs leading-snug text-muted">{f.label}</span>
                </dd>
              </div>
            ))}
          </dl>

          <ul className="mt-6 flex flex-wrap gap-2" aria-label="Tech stack">
            {p.stack
              .flatMap((s) => s.items)
              .slice(0, 7)
              .map((t) => (
                <li key={t} className="chip">
                  {t}
                </li>
              ))}
          </ul>

          <div className="mt-auto flex flex-wrap gap-3 pt-8">
            <Link href={`/work/${p.slug}`} className="btn-primary">
              Read the case study <span aria-hidden>→</span>
            </Link>
            <a href={p.live} target="_blank" rel="noopener noreferrer" className="btn-ghost">
              {p.liveLabel ?? "Visit live site"} <span aria-hidden>↗</span>
            </a>
          </div>
        </div>

        <Link
          href={`/work/${p.slug}`}
          tabIndex={-1}
          aria-hidden
          className="block self-center transition-transform duration-700 ease-out-expo group-hover:-translate-y-1.5 group-hover:rotate-[-0.6deg]"
        >
          <BrowserFrame bare={p.frame === "bare"} url={p.live} src={p.cover.src} alt={p.cover.alt} priority={index === 0} />
        </Link>
      </div>
    </article>
  );
}
