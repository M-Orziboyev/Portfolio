import "server-only";
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { Marked } from "marked";

/**
 * Blog content lives in Markdown files:
 *   content/articles/<slug>.md   long posts, each with its own page at /blog/<slug>
 *   content/notes/<id>.md        short notes from the day, shown in the /blog feed
 * See content/README.md for the frontmatter fields.
 */

const ROOT = path.join(process.cwd(), "content");

export type Article = {
  kind: "article";
  slug: string;
  title: string;
  summary: string;
  date: string; // ISO, wall-clock time as written in the file
  tags: string[];
  lang: string;
  cover?: string;
  html: string;
  readingMinutes: number;
};

export type Note = {
  kind: "note";
  id: string;
  date: string;
  tags: string[];
  lang: string;
  place?: string;
  html: string;
};

export type Entry = Article | Note;

const md = new Marked({ gfm: true, breaks: true });
md.use({
  renderer: {
    link({ href, title, tokens }) {
      const text = this.parser.parseInline(tokens);
      const external = /^https?:\/\//.test(href);
      const t = title ? ` title="${title}"` : "";
      return external
        ? `<a href="${href}"${t} target="_blank" rel="noopener noreferrer">${text}</a>`
        : `<a href="${href}"${t}>${text}</a>`;
    },
  },
});

function read(dir: string) {
  const full = path.join(ROOT, dir);
  if (!fs.existsSync(full)) return [];
  return fs
    .readdirSync(full)
    .filter((f) => f.endsWith(".md") && !f.startsWith("_"))
    .map((f) => ({ id: f.replace(/\.md$/, ""), ...matter(fs.readFileSync(path.join(full, f), "utf8")) }));
}

/** YAML turns `2026-12-29 14:30` into a UTC Date; we keep it as the time that was written. */
function toISO(value: unknown, file: string): string {
  const d = value instanceof Date ? value : new Date(String(value));
  if (Number.isNaN(d.getTime())) throw new Error(`content/${file}: "date" is missing or invalid`);
  return d.toISOString();
}

const list = (v: unknown) => (Array.isArray(v) ? v.map(String) : v ? [String(v)] : []);

function loadArticles(): Article[] {
  return read("articles")
    .filter((f) => !f.data.draft)
    .map(({ id, data, content }) => {
      if (!data.title) throw new Error(`content/articles/${id}.md: "title" is required`);
      const words = content.trim().split(/\s+/).length;
      return {
        kind: "article" as const,
        slug: id,
        title: String(data.title),
        summary: String(data.summary ?? ""),
        date: toISO(data.date, `articles/${id}.md`),
        tags: list(data.tags),
        lang: String(data.lang ?? "en"),
        cover: data.cover ? String(data.cover) : undefined,
        html: md.parse(content) as string,
        readingMinutes: Math.max(1, Math.round(words / 220)),
      };
    });
}

function loadNotes(): Note[] {
  return read("notes")
    .filter((f) => !f.data.draft)
    .map(({ id, data, content }) => ({
      kind: "note" as const,
      id,
      date: toISO(data.date, `notes/${id}.md`),
      tags: list(data.tags),
      lang: String(data.lang ?? "en"),
      place: data.place ? String(data.place) : undefined,
      html: md.parse(content) as string,
    }));
}

const byDate = (a: { date: string }, b: { date: string }) => b.date.localeCompare(a.date);

export const getArticles = () => loadArticles().sort(byDate);
export const getNotes = () => loadNotes().sort(byDate);
export const getEntries = (): Entry[] => [...loadArticles(), ...loadNotes()].sort(byDate);
export const getArticle = (slug: string) => loadArticles().find((a) => a.slug === slug);

const fmt = (iso: string, opts: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat("en-GB", { timeZone: "UTC", ...opts }).format(new Date(iso));

export const formatDate = (iso: string) => fmt(iso, { day: "numeric", month: "short", year: "numeric" });

/** Notes written with a time show it; notes with only a date don't. */
export const formatNoteTime = (iso: string) =>
  iso.slice(11, 16) === "00:00" ? "" : fmt(iso, { hour: "2-digit", minute: "2-digit", hour12: false });

export const stripHtml = (html: string) => html.replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
