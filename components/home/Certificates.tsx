import Image from "next/image";
import { certificates, itParkCertificates, professionalCert as pro } from "@/lib/certificates";

export function Certificates() {
  return (
    <section id="certificates" className="border-t border-line">
      <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-32">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow">Certificates · AI engineering</p>
            <h2 className="mt-4 font-display text-[clamp(2.4rem,6vw,4.5rem)] font-semibold leading-[0.95] tracking-[-0.04em]">
              Certified in <span className="font-serif font-normal italic text-accent">agentic AI</span>
            </h2>
          </div>
          <p className="max-w-sm text-muted">
            Every AI certificate links to Coursera&apos;s own verification page, so you can check it in one click. Below them are my IT Park certificates, where it all started.
          </p>
        </div>

        {/* Professional certificate */}
        <article className="reveal relative isolate mt-14 overflow-hidden rounded-[28px] border border-line bg-panel">
          <div aria-hidden className="absolute -right-24 -top-24 -z-10 size-[26rem] rounded-full bg-accent/25 blur-[110px]" />
          <div className="grid gap-10 p-6 sm:p-10 lg:grid-cols-[1.05fr_1fr] lg:gap-12">
            <a
              href={pro.verify}
              target="_blank"
              rel="noopener noreferrer"
              className="group block self-start overflow-hidden rounded-2xl border border-line-strong bg-white shadow-[0_30px_80px_-20px_rgb(0_0_0/0.7)]"
            >
              <Image
                src={pro.image}
                alt={`${pro.title} professional certificate from IBM, issued through Coursera`}
                width={779}
                height={601}
                sizes="(min-width: 1024px) 540px, 92vw"
                className="h-auto w-full transition-transform duration-700 ease-out-expo group-hover:scale-[1.02]"
              />
            </a>

            <div className="flex flex-col">
              <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-muted">
                <span>{pro.kind}</span>
                <span aria-hidden>·</span>
                <span>{pro.date}</span>
              </div>
              <h3 className="mt-4 font-display text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">{pro.title}</h3>
              <p className="mt-1 text-muted">{pro.issuer}</p>
              <p className="mt-5 leading-relaxed text-muted">{pro.summary}</p>

              <ol className="mt-6 grid gap-x-6 gap-y-2 text-sm sm:grid-cols-2">
                {pro.courses.map((c, i) => (
                  <li key={c} className="flex gap-2.5">
                    <span className="w-5 shrink-0 font-mono text-xs leading-5 text-accent">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="leading-5">{c}</span>
                  </li>
                ))}
              </ol>

              <div className="mt-auto pt-8">
                <a href={pro.verify} target="_blank" rel="noopener noreferrer" className="btn-primary">
                  Verify on Coursera <span aria-hidden>↗</span>
                </a>
              </div>
            </div>
          </div>
        </article>

        {/* Course certificates */}
        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {certificates.map((c) => (
            <li key={c.verify} className="reveal flex flex-col rounded-3xl border border-line bg-panel/60 p-4">
              <a
                href={c.pdf ?? c.verify}
                target="_blank"
                rel="noopener noreferrer"
                tabIndex={-1}
                aria-hidden
                className="group block overflow-hidden rounded-2xl border border-line bg-white"
              >
                <Image
                  src={c.image}
                  alt=""
                  width={1100}
                  height={850}
                  sizes="(min-width: 1024px) 340px, (min-width: 640px) 45vw, 90vw"
                  className="h-auto w-full transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </a>
              <div className="flex flex-1 flex-col px-2 pb-2 pt-5">
                <p className="font-mono text-[11px] text-dim">
                  {c.issuer} · {c.date}
                </p>
                <h3 className="mt-2 font-medium leading-snug">{c.title}</h3>
                <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Topics">
                  {c.topics.map((t) => (
                    <li key={t} className="chip">
                      {t}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto flex gap-4 pt-5 text-sm">
                  <a
                    href={c.verify}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-fg underline decoration-line-strong underline-offset-4 hover:decoration-accent"
                  >
                    Verify ↗<span className="sr-only"> {c.title} on Coursera</span>
                  </a>
                  {c.pdf && (
                    <a
                      href={c.pdf}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted underline decoration-line underline-offset-4 hover:text-fg"
                    >
                      PDF<span className="sr-only"> of {c.title}</span>
                    </a>
                  )}
                </div>
              </div>
            </li>
          ))}
        </ul>

        {/* IT Park */}
        <div className="mt-20 flex flex-wrap items-end justify-between gap-4 border-b border-line pb-5">
          <h3 className="font-display text-2xl font-semibold tracking-[-0.03em] sm:text-3xl">IT Park · Full-stack foundations</h3>
          <p className="font-mono text-xs text-dim">2022 · Tashkent</p>
        </div>
        <ul className="mt-8 grid gap-5 sm:grid-cols-2">
          {itParkCertificates.map((c) => (
            <li key={c.credentialId} className="reveal flex flex-col rounded-3xl border border-line bg-panel/60 p-4">
              <a
                href={c.pdf}
                target="_blank"
                rel="noopener noreferrer"
                tabIndex={-1}
                aria-hidden
                className="group block overflow-hidden rounded-2xl border border-line bg-white"
              >
                <Image
                  src={c.image}
                  alt=""
                  width={c.width}
                  height={c.height}
                  sizes="(min-width: 1024px) 520px, (min-width: 640px) 45vw, 90vw"
                  className="aspect-[3/2] h-auto w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </a>
              <div className="flex flex-1 flex-col px-2 pb-2 pt-5">
                <p className="font-mono text-[11px] text-dim">
                  {c.issuer} · {c.date} · ID {c.credentialId}
                </p>
                <h4 className="mt-2 font-medium leading-snug">{c.title}</h4>
                <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Topics">
                  {c.topics.map((t) => (
                    <li key={t} className="chip">
                      {t}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto pt-5 text-sm">
                  <a
                    href={c.pdf}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-fg underline decoration-line-strong underline-offset-4 hover:decoration-accent"
                  >
                    View certificate ↗<span className="sr-only"> {c.title} from IT Park</span>
                  </a>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
