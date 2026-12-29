# Blog content

Everything on `/blog` comes from the Markdown files in this folder.

The easy way: open **`/admin`** on the site (phone or computer), sign in, write, press *Chop etish*. The editor commits the file here and Vercel rebuilds the site in a minute or two. It needs `ADMIN_PASSWORD` and `BLOG_GITHUB_TOKEN` set in Vercel (see `.env.example`).

By hand: add a file as below and push.

## Articles: `content/articles/<slug>.md`

The file name is the URL: `content/articles/why-i-study-economics.md` is served at `/blog/why-i-study-economics`.

```md
---
title: Why a developer studies economics
date: 2026-12-29
summary: One or two sentences shown on the blog list and in link previews.
tags: [economics, career]
lang: en          # optional: en (default), uz or ru
cover: /images/blog/economics.webp   # optional, a file in public/
draft: true       # optional: hides the post until you remove this line
---

The article, in Markdown: ## headings, **bold**, [links](https://…), lists, > quotes, `code` and code blocks.
```

## Notes: `content/notes/<date>-<time>.md`

Short posts from the day, shown in the feed on `/blog`. Name the file by its date and time, e.g. `2026-12-29-1430.md`.

```md
---
date: 2026-12-29 14:30   # the time is optional
place: Tashkent          # optional
tags: [life]             # optional
lang: uz                 # optional
---

A few sentences. Markdown works here too.
```

Files whose name starts with `_` are ignored, so `_template.md` style files are safe to keep.
