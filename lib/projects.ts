/**
 * All portfolio projects live here. To add a project, add an object to
 * `projects` (featured case studies) or `archive` (smaller, earlier work).
 * Images go in /public/images/projects/<slug>/.
 */

export type Shot = { src: string; alt: string };

export type Project = {
  slug: string;
  name: string;
  /** One-line pitch shown on the card. */
  tagline: string;
  /** Category label, e.g. "EdTech platform". */
  kind: string;
  year: string;
  status: "Live" | "Running" | "In development";
  live: string;
  /** Button text for the live link (default "Visit live site"). */
  liveLabel?: string;
  repo?: string;
  /** "browser" wraps the cover in a browser window; "bare" shows it as is. */
  frame?: "browser" | "bare";
  /** Accent colour used for this project's card and case-study page. */
  accent: string;
  cover: Shot;
  gallery: Shot[];
  summary: string;
  problem: string;
  highlights: { title: string; text: string }[];
  stack: { group: string; items: string[] }[];
  /** Short facts shown in the card's stat row. */
  facts: { value: string; label: string }[];
};

export const projects: Project[] = [
  {
    slug: "eelem",
    name: "Eelem",
    tagline: "A full-stack EdTech / LMS platform: courses, books and articles, an interface in four languages, AI-narrated video lessons, and Payme and Click integrations.",
    kind: "EdTech platform",
    year: "2026",
    status: "Live",
    live: "https://eelem-client.vercel.app",
    accent: "#f0468c",
    cover: { src: "/images/projects/eelem/cover.webp", alt: "Eelem home page with a course player preview" },
    gallery: [
      { src: "/images/projects/eelem/courses.webp", alt: "Eelem course catalogue with search, categories and filters" },
      { src: "/images/projects/eelem/catalog.webp", alt: "Featured courses carousel on Eelem" },
    ],
    summary:
      "Eelem is a production learning platform where students discover courses, enrol, and follow their progress lesson by lesson — alongside interactive books and articles. It is a real two-part system: a Next.js 16 client on Vercel talking to its own NestJS REST API with MongoDB, with roles for students, instructors and admins.",
    problem:
      "Most local course sites are a landing page with a payment link. Eelem treats learning as a product: a searchable catalogue, a real player with progress, reviews, a cart and checkout, an instructor path and an admin side — all fast, multilingual and pleasant in both light and dark mode.",
    highlights: [
      { title: "Searchable catalogue", text: "Category chips, level, rating and language filters, sorting, and grid/list views across courses, books and articles." },
      { title: "Payment integrations", text: "Free courses enrol in one click; paid ones go through a cart and checkout. I built integrations for Payme and Click — the payment apps people in Uzbekistan actually use — and for Stripe, with order prices always taken from the database." },
      { title: "AI-narrated video lessons", text: "A Remotion pipeline turns a lesson script into a 1080p video with an AI voice in Uzbek, then publishes it to the course." },
      { title: "Learning experience", text: "Lesson player with progress tracking, “My courses”, course reviews and ratings, video lessons hosted on Cloudflare R2, and an interface in English, Uzbek, Russian and Turkish." },
      { title: "Accounts & roles", text: "OAuth sign-in with NextAuth and JWT, a “Become instructor” flow, and an admin area for courses, books, users and payments." },
      { title: "Separated backend", text: "A NestJS REST API (auth, courses, books, payments, admin) deployed on Render, with rate limiting, ownership checks and end-to-end tests for security and billing." },
    ],
    stack: [
      { group: "Frontend", items: ["Next.js 16", "React", "Chakra UI", "Redux Toolkit", "i18next"] },
      { group: "Backend", items: ["NestJS 11", "MongoDB (Mongoose)", "REST API", "JWT"] },
      { group: "Auth & payments", items: ["NextAuth (OAuth)", "Payme", "Click", "Stripe"] },
      { group: "Video", items: ["Cloudflare R2", "Remotion", "AI voice (edge-tts)"] },
      { group: "Hosting", items: ["Vercel", "Render"] },
    ],
    facts: [
      { value: "4", label: "interface languages" },
      { value: "3", label: "user roles" },
      { value: "Payme · Click", label: "integrations built" },
    ],
  },
  {
    slug: "biznes-pro",
    name: "Biznes Pro",
    tagline: "Turns a business idea into a financial model, tax plan, market analysis and ready legal documents — in about two minutes.",
    kind: "Business consulting & analysis SaaS",
    year: "2026",
    status: "Live",
    live: "https://business-pro-nu.vercel.app",
    accent: "#d4f53c",
    cover: { src: "/images/projects/business-pro/cover.webp", alt: "Biznes Pro landing page with a project dashboard preview" },
    gallery: [
      { src: "/images/projects/business-pro/simulator.webp", alt: "Financial simulator, tax regime comparison, market analysis and launch roadmap" },
      { src: "/images/projects/business-pro/documents.webp", alt: "Document generator producing an LLC registration guide" },
    ],
    summary:
      "Biznes Pro is a strategic business-consulting platform built for the Uzbek market — sole proprietors (YaTT) and LLCs (MChJ). You enter four fields — the idea, industry, city and starting capital — and get a complete plan: profit, break-even point, a 12-month cash-flow forecast, the cheaper tax regime, a demand score with SWOT, a four-stage launch roadmap and generated documents.",
    problem:
      "Opening a business in Uzbekistan usually means paying a consultant for a spreadsheet and a lawyer for templates. Biznes Pro gives founders the same answers instantly, and keeps the numbers honest: Claude (Anthropic API) only proposes the first assumptions, while every profit, tax and break-even figure comes from exact formulas the founder can tweak.",
    highlights: [
      { title: "Live financial simulator", text: "Move monthly sales or average check and profit, break-even and cash flow recalculate instantly." },
      { title: "Tax regime advisor", text: "Compares turnover tax against VAT + profit tax for the specific business and recommends the cheaper one, checking the turnover limit in so'm." },
      { title: "Market analysis", text: "A demand score out of 100, competitors and a SWOT breakdown by city and industry." },
      { title: "Launch roadmap", text: "Four stages from idea to first ten customers, each with concrete tasks you can tick off." },
      { title: "Document generator", text: "LLC/sole-proprietor registration guide, employment contract, commercial offer and investor business plan — written from the project's own numbers, editable and printable to PDF." },
      { title: "Uzbek-first product", text: "Written in Uzbek for Uzbek founders, with validated forms and a personal cabinet that keeps every project in Neon PostgreSQL, with Upstash for fast caching." },
    ],
    stack: [
      { group: "Frontend", items: ["Next.js 16", "React", "TypeScript", "Tailwind CSS", "Radix UI"] },
      { group: "AI & logic", items: ["Anthropic API (Claude)", "Financial formulas engine", "Zod validation"] },
      { group: "Data", items: ["Neon PostgreSQL", "Upstash Redis"] },
      { group: "Platform", items: ["JWT auth", "Print-to-PDF documents", "Vercel"] },
    ],
    facts: [
      { value: "1–2 min", label: "to a full plan" },
      { value: "4", label: "document types" },
      { value: "2", label: "tax regimes compared" },
    ],
  },
  {
    slug: "yulduz-ats",
    name: "Yulduz ATS",
    tagline: "An HR & recruiting CRM where candidates apply through a Telegram bot and teams hire from one kanban pipeline.",
    kind: "HR / Recruiting CRM",
    year: "2026",
    status: "Live",
    live: "https://crm-hr-five.vercel.app",
    accent: "#7b6dff",
    cover: { src: "/images/projects/yulduz-ats/cover.webp", alt: "Yulduz ATS landing page with a kanban pipeline and Telegram bot chat" },
    gallery: [
      { src: "/images/projects/yulduz-ats/dashboard.webp", alt: "Recruiter dashboard with interviews, overdue tasks and hiring analytics" },
      { src: "/images/projects/yulduz-ats/features.webp", alt: "Yulduz ATS feature overview" },
    ],
    summary:
      "Yulduz ATS is an applicant-tracking system for companies that hire through Telegram. A vacancy link is shared in a channel; candidates talk to the @crm_hr_uz_bot bot, send their name, phone, salary expectations and CV, and land straight in the right pipeline. Recruiters, hiring managers and HR directors take it from there — with a demo workspace anyone can try without signing up.",
    problem:
      "In Uzbekistan, most recruiting lives in Telegram chats and Excel files: CVs get lost, nobody knows which spreadsheet is current, and interviews are forgotten. Yulduz ATS replaces that chaos with one system — from the first message to the job offer.",
    highlights: [
      { title: "Telegram bot intake", text: "A conversational bot collects every application and CV and drops it into the vacancy's pipeline in real time." },
      { title: "Kanban pipeline", text: "Each vacancy has its own stages; drag candidates between them, record rejection reasons, and stalled candidates are highlighted." },
      { title: "PDF CV viewer & scorecards", text: "Read the CV next to the profile and score it in place. Colleagues' scores stay hidden until you submit yours — for unbiased hiring." },
      { title: "Interview reminders", text: "Schedule in one click; participants get a Telegram reminder an hour before and the system warns about time clashes." },
      { title: "Role-based access", text: "HR Director, Recruiter and Hiring Manager each see only what they need; department heads score only their own candidates." },
      { title: "Live analytics", text: "Funnel conversion, time-to-hire, source performance and rejection reasons on one dashboard, with Excel export." },
    ],
    stack: [
      { group: "Frontend", items: ["Next.js 16", "React", "TypeScript", "Tailwind CSS", "Base UI", "Sonner"] },
      { group: "Integrations", items: ["Telegram Bot API", "PDF viewer", "Excel export"] },
      { group: "Platform", items: ["Role-based access control", "Multi-tenant workspaces", "Vercel"] },
    ],
    facts: [
      { value: "3", label: "hiring roles" },
      { value: "1 h", label: "reminder before interviews" },
      { value: "0", label: "sign-ups needed for demo" },
    ],
  },
  {
    slug: "linkedin-agent",
    name: "LinkedIn AI Agent",
    tagline: "An autonomous AI agent that researches the news, writes a post, designs an animated visual and publishes it to my LinkedIn — three times a week, with no human in the loop.",
    kind: "Autonomous AI agent",
    year: "2026",
    status: "Running",
    live: "https://www.linkedin.com/in/muzaffar-orziboyev-700b76202",
    liveLabel: "See its posts on LinkedIn",
    frame: "bare",
    accent: "#22d3ee",
    cover: { src: "/images/projects/linkedin-agent/cover.webp", alt: "Animated LinkedIn post cards generated by the agent: a stat card, a tips card and a full-stack roadmap cheat-sheet" },
    gallery: [
      { src: "/images/projects/linkedin-agent/templates.webp", alt: "Two more of the agent's templates: a code card and a side-by-side comparison card" },
      { src: "/images/projects/linkedin-agent/cheatsheet.webp", alt: "A 9-card cheat-sheet infographic rendered by the agent" },
    ],
    summary:
      "As a 30-day experiment, I handed my LinkedIn page to an AI agent I built to post about software engineering and economics. On a schedule, it searches the web for a fresh story about a major brand, AI or fintech, explains why it matters through economics and technology, writes the post in Uzbek with Claude, renders a branded animated card for it and publishes it through the LinkedIn API — then records what it posted so it never repeats itself.",
    problem:
      "Posting consistently is the hardest part of building an audience: finding a topic, writing something worth reading and designing a visual takes hours every time. This agent does the whole pipeline end to end for about $0.10–0.30 a post, while staying honest — it uses only real facts about me, is told never to invent statistics, and every post says openly that an AI agent prepared it.",
    highlights: [
      { title: "Researches the news itself", text: "Claude uses web search to find one notable story from the last 7 days in the next topic pillar (AI & big tech, brands & business, fintech & markets), checking publication dates before choosing it." },
      { title: "Writes like a person, not a press release", text: "A two-step prompt turns the research brief into a post with a strong hook, short paragraphs, the economics or tech behind the news, and a question that invites comments — returned as validated structured JSON." },
      { title: "Designs animated visuals", text: "Pillow renders a 1080×1350 portrait card — LinkedIn's largest format — as an animated GIF: stat, tips, code, compare and 9-card cheat-sheet templates with custom fonts and my branding." },
      { title: "Publishes through the LinkedIn API", text: "Uploads the image and publishes the post with OAuth 2.0; it can also add a first comment ~90 seconds later to start the discussion." },
      { title: "Runs on its own", text: "GitHub Actions fires it Tuesday, Thursday and Saturday at 09:17 Tashkent time, with backup runs and a once-per-day guard, and commits its post history back to the repo." },
      { title: "Safe by design", text: "Dry-run mode produces the image and text as build artifacts without posting, topics are never repeated, and every post carries an AI-disclosure line." },
    ],
    stack: [
      { group: "AI", items: ["Claude API", "Web search tool", "Structured outputs", "Pydantic"] },
      { group: "Engine", items: ["Python", "Pillow (animated GIF)", "Requests"] },
      { group: "Automation", items: ["GitHub Actions (cron)", "LinkedIn Posts API", "OAuth 2.0"] },
    ],
    facts: [
      { value: "3×", label: "posts a week, fully automatic" },
      { value: "$0.10–0.30", label: "cost per post" },
      { value: "5", label: "animated card templates" },
    ],
  },
];

export type ArchiveItem = {
  name: string;
  text: string;
  image: string;
  stack: string[];
  live?: string;
};

export const archive: ArchiveItem[] = [
  {
    name: "GitHub User Search",
    text: "Search any GitHub profile and see followers, repos, location and links.",
    image: "/images/archive/github-search.webp",
    stack: ["JavaScript", "GitHub API"],
    live: "https://m-orziboyev.github.io/Search-github-users/",
  },
  {
    name: "Wikipedia Search",
    text: "Live search over Wikipedia's public API with article snippets and links.",
    image: "/images/archive/wikipedia-api.webp",
    stack: ["JavaScript", "Wikipedia API"],
    live: "https://m-orziboyev.github.io/wikipedia-api/",
  },
  {
    name: "La Caravana",
    text: "Restaurant landing page built with React.",
    image: "/images/archive/la-caravana.webp",
    stack: ["React", "CSS"],
  },
  {
    name: "Analog Clock",
    text: "A real-time analog clock drawn with CSS transforms.",
    image: "/images/archive/analog-clock.webp",
    stack: ["JavaScript", "CSS"],
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
