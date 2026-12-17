import { FaGithub, FaInstagram, FaLinkedinIn, FaXTwitter } from "react-icons/fa6";
import { site } from "@/lib/site";

const icons = {
  LinkedIn: FaLinkedinIn,
  GitHub: FaGithub,
  "X / Twitter": FaXTwitter,
  Instagram: FaInstagram,
} as const;

export function Footer() {
  return (
    <footer id="contact" className="relative overflow-hidden border-t border-line">
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-40 left-1/2 h-80 w-[60rem] -translate-x-1/2 rounded-full bg-accent/20 blur-[120px]"
      />
      <div className="relative mx-auto max-w-6xl px-5 pb-10 pt-24 sm:px-8 sm:pt-32">
        <p className="eyebrow">Contact</p>
        <h2 className="mt-5 max-w-4xl font-display text-[clamp(2.6rem,8vw,6.5rem)] font-semibold leading-[0.92] tracking-[-0.04em]">
          Have an idea?{" "}
          <span className="font-serif font-normal italic tracking-[-0.02em] text-accent">Let&apos;s build it.</span>
        </h2>
        <p className="mt-6 max-w-xl text-lg text-muted">
          Open to freelance projects, product collaborations and full-time roles. The fastest way to reach me is a
          message on any of these:
        </p>

        <ul className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {site.socials.map((s) => {
            const Icon = icons[s.label];
            return (
              <li key={s.href}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 rounded-2xl border border-line bg-panel/60 p-5 transition-colors hover:border-line-strong hover:bg-panel"
                >
                  <span className="grid size-11 place-items-center rounded-xl bg-white/[0.05] text-xl text-fg transition-colors group-hover:bg-accent group-hover:text-ink">
                    <Icon aria-hidden />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm text-muted">{s.label}</span>
                    <span className="block truncate font-medium">{s.handle}</span>
                  </span>
                  <span
                    aria-hidden
                    className="ml-auto text-dim transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-fg"
                  >
                    ↗
                  </span>
                </a>
              </li>
            );
          })}
        </ul>

        <div className="mt-24 flex flex-col gap-3 border-t border-line pt-6 text-sm text-dim sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name}. Designed &amp; built by me.
          </p>
          <p className="font-mono text-xs">Next.js · Tailwind CSS · Vercel</p>
        </div>
      </div>
    </footer>
  );
}
