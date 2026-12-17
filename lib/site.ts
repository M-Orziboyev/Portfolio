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
  Backend: ["Node.js", "Express", "REST APIs", "MongoDB", "Firebase", "PHP", "Auth / JWT"],
  "AI engineering": ["RAG & vector databases", "LangChain & LangGraph", "CrewAI · AutoGen · BeeAI", "AI agents & MCP", "Multimodal generative AI"],
  Product: ["Stripe payments", "Telegram bots", "i18n", "PDF & document generation", "Dashboards & analytics"],
  Tools: ["Git & GitHub", "Vercel", "Render", "Postman", "Figma", "WebStorm", "VS Code"],
} as const;

export const timeline = [
  { period: "Now", title: "Building production products", text: "Eelem, Biznes Pro, Yulduz ATS and an autonomous LinkedIn AI agent — all live, all used every day." },
  { period: "2026", title: "IBM RAG and Agentic AI", text: "Professional Certificate (10 courses): RAG, vector databases, LangChain, LangGraph, multi-agent systems and MCP." },
  { period: "MERN stack", title: "Sammi Academy", text: "MongoDB, Express, React and Node.js with Samar Badriddinov.", links: [{ label: "mern.sammi.academy", href: "https://mern.sammi.academy" }, { label: "sammi.academy", href: "https://sammi.academy" }] },
  { period: "2021 — 2023", title: "IT Park", text: "Frontend and backend development." },
] as const;
