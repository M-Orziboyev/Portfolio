import matter from "gray-matter";

/** Turns editor fields into the Markdown files that lib/blog.ts reads, and back. */

export type PostKind = "note" | "article";

export type PostFields = {
  kind: PostKind;
  /** "YYYY-MM-DDTHH:mm", wall-clock time in Tashkent */
  date: string;
  body: string;
  tags: string[];
  lang: string;
  place?: string;
  title?: string;
  summary?: string;
  cover?: string;
  draft?: boolean;
};

export const PATH_RE = /^content\/(articles|notes)\/([a-z0-9][a-z0-9-]{0,80})\.md$/;
export const DATE_RE = /^(\d{4})-(\d{2})-(\d{2})[T ](\d{2}):(\d{2})$/;

const q = (s: string) => JSON.stringify(s); // a JSON string is a valid YAML double-quoted string

export function toMarkdown(f: PostFields) {
  const lines = ["---"];
  if (f.kind === "article") lines.push(`title: ${q(f.title ?? "")}`);
  lines.push(`date: ${f.date.replace("T", " ")}`);
  if (f.kind === "article" && f.summary) lines.push(`summary: ${q(f.summary)}`);
  if (f.place) lines.push(`place: ${q(f.place)}`);
  if (f.tags.length) lines.push(`tags: [${f.tags.map(q).join(", ")}]`);
  if (f.lang) lines.push(`lang: ${f.lang}`);
  if (f.cover) lines.push(`cover: ${q(f.cover)}`);
  if (f.draft) lines.push("draft: true");
  lines.push("---", "", f.body.trim(), "");
  return lines.join("\n");
}

function pad(n: number) {
  return String(n).padStart(2, "0");
}

export function fromMarkdown(kind: PostKind, text: string): PostFields {
  const { data, content } = matter(text);
  let date = "";
  if (data.date instanceof Date) {
    const d = data.date;
    date = `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())}T${pad(d.getUTCHours())}:${pad(d.getUTCMinutes())}`;
  } else if (data.date) {
    const s = String(data.date).trim();
    date = /^\d{4}-\d{2}-\d{2}$/.test(s) ? `${s}T00:00` : s.replace(" ", "T").slice(0, 16);
  }
  const tags = Array.isArray(data.tags) ? data.tags.map(String) : data.tags ? [String(data.tags)] : [];
  return {
    kind,
    date,
    body: content.trim(),
    tags,
    lang: data.lang ? String(data.lang) : "",
    place: data.place ? String(data.place) : "",
    title: data.title ? String(data.title) : "",
    summary: data.summary ? String(data.summary) : "",
    cover: data.cover ? String(data.cover) : "",
    draft: Boolean(data.draft),
  };
}

const UZ: Record<string, string> = { "o'": "o", "g'": "g", "oʻ": "o", "gʻ": "g" };

export function slugify(title: string) {
  let s = title.toLowerCase();
  for (const [k, v] of Object.entries(UZ)) s = s.split(k).join(v);
  return s
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/['’ʻʼ`]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 70)
    .replace(/-+$/g, "");
}

export function cleanTags(raw: string | string[]) {
  const list = Array.isArray(raw) ? raw : raw.split(",");
  return [
    ...new Set(
      list
        .map((t) => t.trim().replace(/^#/, "").toLowerCase().replace(/\s+/g, "-"))
        .filter((t) => t && t.length <= 30),
    ),
  ].slice(0, 8);
}
