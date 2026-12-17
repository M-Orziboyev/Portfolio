import Link from "next/link";
import { RoleCycler } from "@/components/RoleCycler";
import { Spotlight } from "@/components/Spotlight";
import { projects } from "@/lib/projects";
import { site } from "@/lib/site";

const roles = ["learning platforms", "business tools", "HR software", "AI agents", "Telegram bots", "real products"] as const;

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden pt-36 sm:pt-44">
      <div aria-hidden className="bg-grid absolute inset-0 -z-10" />
      <div
        aria-hidden
        className="absolute left-1/2 top-0 -z-10 h-[32rem] w-[56rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/25 blur-[140px]"
      />
      <Spotlight />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <p className="rise flex items-center gap-2.5 font-mono text-xs text-muted">
          <span className="relative flex size-2">
            <span className="ping absolute inline-flex size-full rounded-full bg-live" />
            <span className="relative inline-flex size-2 rounded-full bg-live" />
          </span>
          {site.location} · {projects.length} projects live in production
        </p>

        <h1
          className="rise mt-8 font-display text-[clamp(2.9rem,9.5vw,8.2rem)] font-semibold leading-[0.9] tracking-[-0.045em]"
          style={{ animationDelay: "80ms" }}
        >
          I build
          <br />
          <span className="font-serif font-normal italic tracking-[-0.02em] text-accent">
            <RoleCycler words={roles} />
          </span>
          <br />
          for the web.
        </h1>

        <div
          className="rise mt-10 grid gap-10 md:grid-cols-[1.2fr_1fr] md:items-end"
          style={{ animationDelay: "160ms" }}
        >
          <div>
            <p className="max-w-xl text-lg leading-relaxed text-muted sm:text-xl">
              Hi, I&apos;m <span className="text-fg">{site.name}</span> — a full-stack developer turning ideas into
              fast, polished products with <span className="text-fg">Next.js, React and Node.js</span>. From
              payments to Telegram bots to financial models, I ship the whole thing.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="#work" className="btn-primary">
                See selected work <span aria-hidden>↓</span>
              </Link>
              <Link href="/resume" className="btn-ghost">
                Resume
              </Link>
            </div>
          </div>

          {/* "Now shipping" card — every live product at a glance */}
          <div className="rounded-3xl border border-line bg-panel/70 p-2 backdrop-blur">
            <p className="flex items-center justify-between px-4 pb-2 pt-3 font-mono text-[11px] uppercase tracking-[0.18em] text-dim">
              Now shipping <span>{projects.length} live</span>
            </p>
            <ul>
              {projects.map((p) => (
                <li key={p.slug}>
                  <Link
                    href={`/work/${p.slug}`}
                    className="group flex items-center gap-4 rounded-2xl px-4 py-3 transition-colors hover:bg-white/[0.04]"
                  >
                    <span
                      aria-hidden
                      className="size-2.5 shrink-0 rounded-full"
                      style={{ background: p.accent, boxShadow: `0 0 14px ${p.accent}` }}
                    />
                    <span className="min-w-0 flex-1">
                      <span className="block font-medium">{p.name}</span>
                      <span className="block truncate text-sm text-muted">{p.kind}</span>
                    </span>
                    <span
                      aria-hidden
                      className="text-dim transition-transform duration-300 group-hover:translate-x-1 group-hover:text-fg"
                    >
                      →
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
