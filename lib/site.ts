export const site = {
  name: "Muzaffar Orziboyev",
  shortName: "MO",
  role: "Full-stack developer",
  location: "Andijan, Uzbekistan",
  // NEXT_PUBLIC_SITE_URL wins; then Vercel's production domain; then the current live URL.
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "https://muzaffar-portfolio.vercel.app"),
  githubUser: "M-Orziboyev",
  /** The previous (React) version of this portfolio. */
  oldSite: "https://muzaffar-orziboyev.vercel.app",
  description:
    "Full-stack developer from Uzbekistan building production web products with Next.js, React and Node.js — learning platforms, business tools and HR software.",
  socials: [
    { label: "GitHub", href: "https://github.com/M-Orziboyev", handle: "@M-Orziboyev" },
    { label: "X / Twitter", href: "https://x.com/Muzaffar_junior", handle: "@Muzaffar_junior" },
    { label: "Instagram", href: "https://www.instagram.com/monarx.m", handle: "@monarx.m" },
  ],
} as const;

export const nav = [
  { label: "Work", href: "/#work" },
  { label: "About", href: "/#about" },
  { label: "Activity", href: "/#activity" },
  { label: "Resume", href: "/resume" },
] as const;

export const skills = {
  Frontend: ["Next.js", "React", "TypeScript", "JavaScript", "Tailwind CSS", "Redux Toolkit", "SWR"],
  Backend: ["Node.js", "Express", "REST APIs", "MongoDB", "Firebase", "PHP", "Auth / JWT"],
  Product: ["Stripe payments", "Telegram bots", "i18n", "PDF & document generation", "Dashboards & analytics"],
  Tools: ["Git & GitHub", "Vercel", "Render", "Postman", "Figma", "WebStorm", "VS Code"],
} as const;

export const timeline = [
  { period: "Now", title: "Building production products", text: "Eelem, Biznes Pro and Yulduz ATS — three live Next.js products used by real people." },
  { period: "Ongoing", title: "Najot Ta'lim & Udemy", text: "Deepening full-stack engineering: Node.js, databases, architecture." },
  { period: "2021 — 2022", title: "Mohirdev", text: "Modern JavaScript, React and front-end tooling (Webpack, Axios)." },
  { period: "2020 — 2021", title: "IT Park", text: "Programming foundations — the start of the journey." },
] as const;
