const items = [
  "Next.js",
  "React",
  "TypeScript",
  "Node.js",
  "NestJS",
  "Express",
  "Tailwind CSS",
  "Redux Toolkit",
  "LangChain",
  "LangGraph",
  "MCP",
  "RAG",
  "Python",
  "Payme & Click",
  "Telegram Bot API",
  "MongoDB",
  "Firebase",
  "Vercel",
];

export function StackMarquee() {
  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center">
      {items.map((t) => (
        <li key={t} className="flex items-center whitespace-nowrap px-6 font-display text-xl text-muted sm:text-2xl">
          {t}
          <span aria-hidden className="ml-12 text-accent">
            ✦
          </span>
        </li>
      ))}
    </ul>
  );

  return (
    <div
      className="marquee-wrap mt-24 overflow-hidden border-y border-line py-6 [mask-image:linear-gradient(to_right,transparent,#000_10%,#000_90%,transparent)] sm:mt-32"
      aria-label="Technologies I work with"
    >
      <div className="marquee flex w-max">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
