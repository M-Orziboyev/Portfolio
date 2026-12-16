import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto grid min-h-[80dvh] max-w-3xl place-items-center px-5 pt-28 text-center">
      <div>
        <p className="font-mono text-sm text-accent">404</p>
        <h1 className="mt-4 font-display text-5xl font-semibold tracking-[-0.04em] sm:text-7xl">
          This page <span className="font-serif font-normal italic text-accent">wandered off.</span>
        </h1>
        <p className="mt-5 text-muted">The link may be old, or the page has moved.</p>
        <Link href="/" className="btn-primary mt-8">
          Back home
        </Link>
      </div>
    </section>
  );
}
