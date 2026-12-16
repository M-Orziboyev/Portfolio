import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Resume",
  description: "Resume of Muzaffar Orziboyev, full-stack developer.",
};

export default function ResumePage() {
  return (
    <section className="mx-auto max-w-5xl px-5 pb-24 pt-36 sm:px-8 sm:pt-44">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="eyebrow">Resume</p>
          <h1 className="mt-4 font-display text-[clamp(2.6rem,7vw,5rem)] font-semibold leading-[0.95] tracking-[-0.04em]">
            The <span className="font-serif font-normal italic text-accent">one-pager</span>
          </h1>
        </div>
        <div className="flex gap-3">
          <a href="/resume.pdf" download="Muzaffar-Orziboyev-Resume.pdf" className="btn-primary">
            Download PDF <span aria-hidden>↓</span>
          </a>
          <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="btn-ghost">
            Open <span aria-hidden>↗</span>
          </a>
        </div>
      </div>

      {/* The old page pointed react-pdf at an empty URL, so the resume never rendered.
          The browser's own PDF viewer is lighter and more reliable. */}
      <div className="mt-12 overflow-hidden rounded-3xl border border-line-strong bg-panel">
        <object data="/resume.pdf#view=FitH" type="application/pdf" className="block h-[80dvh] min-h-[560px] w-full">
          <div className="grid h-full place-items-center p-10 text-center text-muted">
            <p>
              Your browser can&apos;t show PDFs inline.{" "}
              <a href="/resume.pdf" className="text-fg underline underline-offset-4">
                Download the resume
              </a>{" "}
              instead.
            </p>
          </div>
        </object>
      </div>
    </section>
  );
}
