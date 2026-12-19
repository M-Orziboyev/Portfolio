export const site = {
  name: "Muzaffar Orziboyev",
  shortName: "MO",
  role: "Full-stack developer",
  location: "Tashkent, Uzbekistan",
  hometown: "Andijan",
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
    "Full-stack developer from Uzbekistan building production web products with Next.js, React and Node.js — learning platforms, business tools and HR software — and AI agents with RAG, LangGraph and MCP.",
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/muzaffar-orziboyev-700b76202", handle: "Muzaffar Orziboyev" },
    { label: "GitHub", href: "https://github.com/M-Orziboyev", handle: "@M-Orziboyev" },
    { label: "X / Twitter", href: "https://x.com/Muzaffar_junior", handle: "@Muzaffar_junior" },
    { label: "Instagram", href: "https://www.instagram.com/monarx.m", handle: "@monarx.m" },
  ],
} as const;

export const nav = [
  { label: "Work", href: "/#work" },
  { label: "About", href: "/#about" },
  { label: "Certificates", href: "/#certificates" },
  { label: "Activity", href: "/#activity" },
  { label: "Resume", href: "/resume" },
] as const;

export const skills = {
  Frontend: ["Next.js", "React", "TypeScript", "JavaScript", "Tailwind CSS", "Redux Toolkit", "SWR"],
  Backend: ["Node.js", "Express", "REST APIs", "PostgreSQL (Neon)", "MongoDB", "Redis (Upstash)", "OAuth / JWT"],
  "AI engineering": ["RAG & vector databases", "LangChain & LangGraph", "CrewAI · AutoGen · BeeAI", "AI agents & MCP", "Anthropic API"],
  "Data & economics": ["Python", "SQL", "Stata", "Econometrics", "Financial analysis"],
  Product: ["Payme & Click payments", "Telegram bots", "i18n", "PDF & document generation", "Dashboards & analytics"],
  Tools: ["Git & GitHub", "GitHub Actions", "Vercel", "Cloudflare R2", "Postman", "Figma"],
} as const;

export const timeline = [
  { period: "Now", title: "Building production products", text: "Eelem, Biznes Pro, Yulduz ATS and an autonomous LinkedIn AI agent — all live." },
  { period: "2025 — now", title: "Tashkent State University of Economics", text: "World Economy and International Economic Relations, 2nd year (TSUE / TDIU)." },
  { period: "2026", title: "IBM RAG and Agentic AI", text: "Professional Certificate (10 courses): RAG, vector databases, LangChain, LangGraph, multi-agent systems and MCP." },
  { period: "MERN stack", title: "Sammi Academy", text: "MongoDB, Express, React and Node.js with Samar Badriddinov.", links: [{ label: "mern.sammi.academy", href: "https://mern.sammi.academy" }, { label: "sammi.academy", href: "https://sammi.academy" }] },
  { period: "2021 — 2023", title: "IT Park", text: "Graduate of the two-year program in frontend and backend development." },
  { period: "Before TSUE", title: "Economics lyceum", text: "Where economics and maths first came together for me." },
] as const;

/** Small fact cards under the About text. */
export const aboutCards = [
  {
    title: "Right now",
    items: [
      "Grinding Python Core and LeetCode — aiming for an AI agent developer role by late spring / summer 2027",
      "Researching the Copernicus Berlin IES exchange in Germany for 2027/28",
      "Preparing for end-of-semester exams in Macroeconomics and Financial Accounting",
    ],
  },
  {
    title: "Languages",
    items: ["Uzbek — native, CEFR certificate (56)", "English — IELTS 5.5", "Russian — learning", "German — studied before"],
  },
  {
    title: "Community",
    items: ["Founder and lead of the IT club at TSUE", "Free coding classes every weekend"],
  },
  {
    title: "Outside of code",
    items: [
      "Reading economics, history and classic literature",
      "MCU and Harry Potter fan",
      "In the gym — strength and muscle-building routine",
    ],
  },
] as const;
