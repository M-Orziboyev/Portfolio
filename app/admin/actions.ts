"use server";

import { randomBytes } from "node:crypto";
import { redirect } from "next/navigation";
import {
  checkPassword,
  deleteFile,
  endSession,
  exists,
  readFile,
  requireAdmin,
  startSession,
  writeFile,
} from "@/lib/admin";
import { cleanTags, DATE_RE, PATH_RE, slugify, toMarkdown, type PostFields } from "@/lib/post-file";

export type LoginState = { error?: string };

export async function login(_: LoginState, form: FormData): Promise<LoginState> {
  const pw = String(form.get("password") ?? "");
  if (!checkPassword(pw)) {
    await new Promise((r) => setTimeout(r, 1200)); // slows down password guessing
    return { error: "Parol noto'g'ri." };
  }
  await startSession();
  redirect("/admin");
}

export async function logout() {
  await endSession();
  redirect("/admin");
}

export type SaveInput = PostFields & { slug?: string; path?: string; sha?: string };
export type SaveResult = { ok: true; path: string; url: string } | { ok: false; error: string };

const LANGS = new Set(["uz", "en", "ru"]);

export async function savePost(input: SaveInput): Promise<SaveResult> {
  try {
    await requireAdmin();
    const kind = input.kind === "article" ? "article" : "note";
    const body = String(input.body ?? "").trim();
    const date = String(input.date ?? "");
    if (!DATE_RE.test(date)) return { ok: false, error: "Sana noto'g'ri." };
    if (!body) return { ok: false, error: "Matn bo'sh." };
    if (body.length > (kind === "note" ? 5000 : 100_000)) return { ok: false, error: "Matn juda uzun." };

    const fields: PostFields = {
      kind,
      date,
      body,
      tags: cleanTags(input.tags ?? []),
      lang: LANGS.has(input.lang) ? input.lang : "uz",
      place: String(input.place ?? "").trim().slice(0, 60) || undefined,
    };

    if (kind === "article") {
      const title = String(input.title ?? "").trim();
      if (!title) return { ok: false, error: "Maqola sarlavhasi kerak." };
      if (title.length > 200) return { ok: false, error: "Sarlavha juda uzun." };
      fields.title = title;
      fields.summary = String(input.summary ?? "").trim().slice(0, 400) || undefined;
      const cover = String(input.cover ?? "").trim();
      if (cover && !/^\/images\/blog\/[a-z0-9-]+\.(webp|jpg|jpeg|png|gif)$/.test(cover))
        return { ok: false, error: "Muqova rasmi manzili noto'g'ri." };
      fields.cover = cover || undefined;
      fields.draft = Boolean(input.draft);
    }

    const text = toMarkdown(fields);

    // Editing an existing file
    if (input.path) {
      const m = input.path.match(PATH_RE);
      if (!m || (m[1] === "notes") !== (kind === "note")) return { ok: false, error: "Fayl manzili noto'g'ri." };
      await writeFile(input.path, text, `Blog: update ${kind} ${m[2]}`, input.sha);
      return { ok: true, path: input.path, url: urlFor(kind, m[2]) };
    }

    // A new file
    let name: string;
    if (kind === "note") {
      const base = date.replace("T", "-").replace(":", "");
      name = base;
      for (let i = 2; await exists(`content/notes/${name}.md`); i++) {
        if (i > 9) return { ok: false, error: "Shu daqiqada juda ko'p xabar bor." };
        name = `${base}-${i}`;
      }
    } else {
      name = slugify(input.slug || fields.title || "") || `post-${date.slice(0, 10)}`;
      if (!/^[a-z0-9][a-z0-9-]{0,80}$/.test(name)) return { ok: false, error: "Havola (slug) noto'g'ri." };
      if (await exists(`content/articles/${name}.md`))
        return { ok: false, error: `"${name}" nomli maqola allaqachon bor. Havolani o'zgartiring.` };
    }
    const path = `content/${kind === "note" ? "notes" : "articles"}/${name}.md`;
    await writeFile(path, text, `Blog: new ${kind} ${name}`);
    return { ok: true, path, url: urlFor(kind, name) };
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : "Saqlab bo'lmadi." };
  }
}

const urlFor = (kind: string, name: string) => (kind === "note" ? `/blog#note-${name}` : `/blog/${name}`);

export async function deletePost(path: string): Promise<{ ok: boolean; error?: string }> {
  try {
    await requireAdmin();
    const m = path.match(PATH_RE);
    if (!m) return { ok: false, error: "Fayl manzili noto'g'ri." };
    const file = await readFile(path);
    if (!file) return { ok: true };
    await deleteFile(path, file.sha, `Blog: delete ${m[1] === "notes" ? "note" : "article"} ${m[2]}`);
    return { ok: true };
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : "O'chirib bo'lmadi." };
  }
}

const IMAGE_TYPES: Record<string, string> = {
  "image/webp": "webp",
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/gif": "gif",
};

export async function uploadImage(form: FormData): Promise<{ ok: true; src: string } | { ok: false; error: string }> {
  try {
    await requireAdmin();
    const file = form.get("file");
    if (!(file instanceof File)) return { ok: false, error: "Rasm tanlanmadi." };
    const ext = IMAGE_TYPES[file.type];
    if (!ext) return { ok: false, error: "Faqat JPG, PNG, WebP yoki GIF." };
    if (file.size > 3.5 * 1024 * 1024) return { ok: false, error: "Rasm 3.5 MB dan katta." };
    const day = new Date().toISOString().slice(0, 10);
    const name = `${day}-${randomBytes(4).toString("hex")}.${ext}`;
    await writeFile(`public/images/blog/${name}`, Buffer.from(await file.arrayBuffer()), `Blog: add image ${name}`);
    return { ok: true, src: `/images/blog/${name}` };
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : "Rasmni yuklab bo'lmadi." };
  }
}
