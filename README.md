# Muzaffar Orziboyev — Portfolio

Personal portfolio built with **Next.js 16 (App Router)**, **React 19**, **TypeScript** and **Tailwind CSS 4**.

## Features

- Featured work: **Eelem**, **Biznes Pro** and **Yulduz ATS**, each with its own case-study page (`/work/[slug]`)
- Live GitHub section: contribution calendar, streaks and latest public commits, regenerated every 10 minutes (ISR)
- Resume page with inline PDF and download
- SEO: metadata, Open Graph image, `sitemap.xml`, `robots.txt`
- Accessible and responsive (375px → desktop), honours `prefers-reduced-motion`

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Editing content

| What | Where |
| --- | --- |
| Projects & case studies | `lib/projects.ts` (images in `public/images/projects/<slug>/`) |
| Name, socials, skills, timeline | `lib/site.ts` |
| Blog articles & notes | Markdown files in `content/articles/` and `content/notes/` — see `content/README.md` |
| Resume | `resume/resume.html` → `npm run resume` regenerates `public/resume.pdf` (needs Playwright + Chromium) |

## Environment variables (optional)

| Name | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical URL used in metadata and the sitemap |
| `GITHUB_TOKEN` | Your own GitHub token (classic: `repo` + `read:user`). Adds private contributions to the calendar and private repos to the commit feed, without their messages |
| `ADMIN_PASSWORD` | Password for the blog editor at `/admin` |
| `BLOG_GITHUB_TOKEN` | Fine-grained token with *Contents: Read and write* on this repo only. `/admin` commits each post with it; Vercel rebuilds on the commit |

Deploy on [Vercel](https://vercel.com): import the repo, no extra configuration needed.
