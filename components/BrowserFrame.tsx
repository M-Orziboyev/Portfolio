import Image from "next/image";

/** A screenshot dressed in a minimal browser window. */
export function BrowserFrame({
  url,
  src,
  alt,
  priority = false,
  sizes = "(min-width: 1024px) 600px, 92vw",
  bare = false,
}: {
  url: string;
  src: string;
  alt: string;
  priority?: boolean;
  sizes?: string;
  bare?: boolean;
}) {
  if (bare) {
    return (
      <figure className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-line-strong shadow-[0_30px_80px_-20px_rgb(0_0_0/0.7)]">
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-cover" />
      </figure>
    );
  }
  const host = url.replace(/^https?:\/\//, "").replace(/\/$/, "");
  return (
    <figure className="overflow-hidden rounded-2xl border border-line-strong bg-panel-2 shadow-[0_30px_80px_-20px_rgb(0_0_0/0.7)]">
      <div className="flex items-center gap-3 border-b border-line px-4 py-2.5">
        <span className="flex gap-1.5" aria-hidden>
          <span className="size-2.5 rounded-full bg-white/15" />
          <span className="size-2.5 rounded-full bg-white/15" />
          <span className="size-2.5 rounded-full bg-white/15" />
        </span>
        <span className="mx-auto truncate rounded-md bg-white/[0.05] px-3 py-1 font-mono text-[11px] text-muted">
          {host}
        </span>
        <span className="w-[42px]" aria-hidden />
      </div>
      <div className="relative aspect-[16/10]">
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-cover object-top" />
      </div>
    </figure>
  );
}
