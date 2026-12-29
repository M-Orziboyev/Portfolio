"use client";

import { marked } from "marked";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { FaBold, FaHeading, FaImage, FaLink, FaListUl, FaQuoteRight } from "react-icons/fa6";
import { savePost, uploadImage } from "@/app/admin/actions";
import { slugify, type PostFields, type PostKind } from "@/lib/post-file";

type Editing = { path: string; sha: string; name: string; fields: PostFields } | undefined;

const nowInTashkent = () =>
  new Intl.DateTimeFormat("sv-SE", {
    timeZone: "Asia/Tashkent",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  })
    .format(new Date())
    .replace(" ", "T");

const empty = (kind: PostKind): PostFields => ({
  kind,
  date: "",
  body: "",
  tags: [],
  lang: "uz",
  place: kind === "note" ? "Tashkent" : "",
  title: "",
  summary: "",
  cover: "",
  draft: false,
});

/** Phone photos are several MB; shrink them to 1600px WebP before upload. GIFs stay as they are. */
async function compress(file: File): Promise<File> {
  if (file.type === "image/gif") return file;
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, 1600 / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext("2d")!.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  const blob = await new Promise<Blob | null>((r) => canvas.toBlob(r, "image/webp", 0.82));
  return blob ? new File([blob], "photo.webp", { type: "image/webp" }) : file;
}

export function Editor({ kind, editing }: { kind: PostKind; editing: Editing }) {
  const router = useRouter();
  const draftKey = editing ? `blog-edit:${editing.path}` : `blog-new:${kind}`;
  const [f, setF] = useState<PostFields>(() => editing?.fields ?? empty(kind));
  const [tagText, setTagText] = useState(() => (editing?.fields.tags ?? []).join(", "));
  const [slug, setSlug] = useState("");
  const [slugTouched, setSlugTouched] = useState(false);
  const [tab, setTab] = useState<"write" | "preview">("write");
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const [restored, setRestored] = useState(false);
  const [previews, setPreviews] = useState<Record<string, string>>({});
  const body = useRef<HTMLTextAreaElement>(null);
  const photo = useRef<HTMLInputElement>(null);
  const coverInput = useRef<HTMLInputElement>(null);
  const isArticle = kind === "article";

  // Restore an unsent draft from this device, and set the time for new posts.
  useEffect(() => {
    const saved = localStorage.getItem(draftKey);
    if (saved) {
      try {
        const d = JSON.parse(saved) as { f: PostFields; tagText: string; slug: string };
        setF(d.f);
        setTagText(d.tagText);
        if (d.slug) {
          setSlug(d.slug);
          setSlugTouched(true);
        }
        setRestored(true);
        return;
      } catch {}
    }
    if (!editing) setF((x) => ({ ...x, date: nowInTashkent() }));
  }, [draftKey, editing]);

  // Keep the draft on this device while typing.
  useEffect(() => {
    const changed = editing
      ? JSON.stringify(f) !== JSON.stringify(editing.fields) || tagText !== editing.fields.tags.join(", ")
      : f.body.trim() || f.title?.trim();
    if (!changed) return;
    const t = setTimeout(() => localStorage.setItem(draftKey, JSON.stringify({ f, tagText, slug })), 400);
    return () => clearTimeout(t);
  }, [f, tagText, slug, draftKey, editing]);

  const autoSlug = slugify(f.title ?? "");
  const finalSlug = slugTouched ? slugify(slug) : autoSlug;

  const html = useMemo(() => {
    let out = marked.parse(f.body || "", { gfm: true, breaks: true, async: false }) as string;
    for (const [src, local] of Object.entries(previews)) out = out.split(`src="${src}"`).join(`src="${local}"`);
    return out;
  }, [f.body, previews]);

  const set = <K extends keyof PostFields>(k: K, v: PostFields[K]) => setF((x) => ({ ...x, [k]: v }));

  function wrap(before: string, after = "", placeholder = "") {
    const el = body.current;
    if (!el) return;
    const { selectionStart: s, selectionEnd: e, value } = el;
    const picked = value.slice(s, e) || placeholder;
    const next = value.slice(0, s) + before + picked + after + value.slice(e);
    set("body", next);
    requestAnimationFrame(() => {
      el.focus();
      el.setSelectionRange(s + before.length, s + before.length + picked.length);
    });
  }

  function linePrefix(prefix: string) {
    const el = body.current;
    if (!el) return;
    const { selectionStart: s, value } = el;
    const start = value.lastIndexOf("\n", s - 1) + 1;
    set("body", value.slice(0, start) + prefix + value.slice(start));
    requestAnimationFrame(() => {
      el.focus();
      el.setSelectionRange(s + prefix.length, s + prefix.length);
    });
  }

  async function upload(file: File, as: "body" | "cover") {
    setUploading(true);
    setError("");
    try {
      const small = await compress(file);
      const data = new FormData();
      data.append("file", small);
      const res = await uploadImage(data);
      if (!res.ok) {
        setError(res.error);
        return;
      }
      setPreviews((p) => ({ ...p, [res.src]: URL.createObjectURL(small) }));
      if (as === "cover") set("cover", res.src);
      else {
        const el = body.current;
        const at = el?.selectionStart ?? f.body.length;
        const md = `${at > 0 && f.body[at - 1] !== "\n" ? "\n\n" : ""}![](${res.src})\n`;
        set("body", f.body.slice(0, at) + md + f.body.slice(at));
      }
    } catch {
      setError("Rasmni tayyorlab bo'lmadi. Boshqa rasm tanlang.");
    } finally {
      setUploading(false);
    }
  }

  async function submit(e?: React.FormEvent) {
    e?.preventDefault();
    if (saving) return;
    setSaving(true);
    setError("");
    const res = await savePost({
      ...f,
      tags: tagText.split(","),
      slug: isArticle && !editing ? finalSlug : undefined,
      path: editing?.path,
      sha: editing?.sha,
    });
    setSaving(false);
    if (!res.ok) {
      setError(res.error);
      return;
    }
    localStorage.removeItem(draftKey);
    router.push(`/admin?saved=${encodeURIComponent(res.url)}`);
    router.refresh();
  }

  function discardDraft() {
    localStorage.removeItem(draftKey);
    setF(editing?.fields ?? { ...empty(kind), date: nowInTashkent() });
    setTagText((editing?.fields.tags ?? []).join(", "));
    setSlug("");
    setSlugTouched(false);
    setRestored(false);
  }

  const tool = "inline-flex size-9 items-center justify-center rounded-lg text-muted hover:bg-white/[0.06] hover:text-fg";

  return (
    <form
      onSubmit={submit}
      onKeyDown={(e) => {
        if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) submit();
      }}
      className="space-y-6"
    >
      {restored && (
        <p className="flex flex-wrap items-center gap-3 rounded-2xl border border-accent/30 bg-accent-soft px-4 py-3 text-sm">
          Bu qurilmada saqlangan qoralama tiklandi.
          <button type="button" onClick={discardDraft} className="underline underline-offset-4">
            Bekor qilish
          </button>
        </p>
      )}

      {isArticle && (
        <>
          <div>
            <label htmlFor="title" className="block text-sm font-medium">
              Sarlavha
            </label>
            <input
              id="title"
              value={f.title}
              onChange={(e) => set("title", e.target.value)}
              required
              maxLength={200}
              className="field mt-2 font-display text-xl font-semibold"
            />
          </div>
          {!editing && (
            <div>
              <label htmlFor="slug" className="block text-sm font-medium">
                Havola
              </label>
              <div className="mt-2 flex items-center rounded-xl border border-line-strong bg-panel focus-within:border-accent">
                <span className="pl-4 font-mono text-sm text-dim">/blog/</span>
                <input
                  id="slug"
                  value={slugTouched ? slug : autoSlug}
                  onChange={(e) => {
                    setSlug(e.target.value);
                    setSlugTouched(true);
                  }}
                  className="w-full bg-transparent px-1 py-3 font-mono text-base outline-none"
                />
              </div>
            </div>
          )}
          <div>
            <label htmlFor="summary" className="block text-sm font-medium">
              Qisqa tavsif
            </label>
            <textarea
              id="summary"
              value={f.summary}
              onChange={(e) => set("summary", e.target.value)}
              rows={2}
              maxLength={400}
              className="field mt-2 resize-y"
            />
            <p className="mt-1.5 text-xs text-dim">Blog ro&apos;yxatida va havola ulashilganda ko&apos;rinadi.</p>
          </div>
        </>
      )}

      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <label htmlFor="body" className="text-sm font-medium">
            {isArticle ? "Maqola matni" : "Xabar"}
          </label>
          <div role="tablist" aria-label="Ko'rinish" className="flex rounded-full border border-line p-0.5 text-[13px]">
            {(["write", "preview"] as const).map((t) => (
              <button
                key={t}
                type="button"
                role="tab"
                aria-selected={tab === t}
                onClick={() => setTab(t)}
                className={`rounded-full px-3 py-1 ${tab === t ? "bg-white/[0.1] text-fg" : "text-muted"}`}
              >
                {t === "write" ? "Yozish" : "Ko'rish"}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-2 overflow-hidden rounded-xl border border-line-strong bg-panel focus-within:border-accent">
          {tab === "write" ? (
            <>
              <div className="flex flex-wrap items-center gap-0.5 border-b border-line px-1.5 py-1">
                <button type="button" className={tool} onClick={() => wrap("**", "**", "qalin")} aria-label="Qalin" title="Qalin">
                  <FaBold />
                </button>
                {isArticle && (
                  <button type="button" className={tool} onClick={() => linePrefix("## ")} aria-label="Sarlavha" title="Sarlavha">
                    <FaHeading />
                  </button>
                )}
                <button type="button" className={tool} onClick={() => linePrefix("- ")} aria-label="Ro'yxat" title="Ro'yxat">
                  <FaListUl />
                </button>
                <button type="button" className={tool} onClick={() => linePrefix("> ")} aria-label="Iqtibos" title="Iqtibos">
                  <FaQuoteRight />
                </button>
                <button
                  type="button"
                  className={tool}
                  onClick={() => wrap("[", "](https://)", "matn")}
                  aria-label="Havola"
                  title="Havola"
                >
                  <FaLink />
                </button>
                <button
                  type="button"
                  className={tool}
                  onClick={() => photo.current?.click()}
                  disabled={uploading}
                  aria-label="Rasm qo'shish"
                  title="Rasm qo'shish"
                >
                  <FaImage />
                </button>
                {uploading && <span className="px-2 text-xs text-muted">Rasm yuklanmoqda…</span>}
              </div>
              <textarea
                id="body"
                ref={body}
                value={f.body}
                onChange={(e) => set("body", e.target.value)}
                rows={isArticle ? 18 : 6}
                placeholder={isArticle ? "Markdown: ## sarlavha, **qalin**, - ro'yxat, > iqtibos" : "Bugun nima bo'ldi?"}
                className="block w-full resize-y bg-transparent px-4 py-3 text-base leading-relaxed outline-none placeholder:text-dim"
              />
            </>
          ) : (
            <div className="min-h-40 px-4 py-4">
              {f.body.trim() ? (
                <div className={isArticle ? "prose-blog" : "prose-blog prose-note"} dangerouslySetInnerHTML={{ __html: html }} />
              ) : (
                <p className="text-sm text-dim">Hali matn yo&apos;q.</p>
              )}
            </div>
          )}
        </div>
        <input
          ref={photo}
          type="file"
          accept="image/*"
          hidden
          onChange={(e) => {
            const file = e.target.files?.[0];
            e.target.value = "";
            if (file) upload(file, "body");
          }}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="date" className="block text-sm font-medium">
            Sana va vaqt
          </label>
          <input
            id="date"
            type="datetime-local"
            value={f.date}
            onChange={(e) => set("date", e.target.value)}
            required
            className="field mt-2"
          />
        </div>
        <div>
          <label htmlFor="place" className="block text-sm font-medium">
            Joy <span className="font-normal text-dim">(ixtiyoriy)</span>
          </label>
          <input
            id="place"
            value={f.place}
            onChange={(e) => set("place", e.target.value)}
            maxLength={60}
            className="field mt-2"
          />
        </div>
        <div>
          <label htmlFor="tags" className="block text-sm font-medium">
            Teglar <span className="font-normal text-dim">(vergul bilan)</span>
          </label>
          <input
            id="tags"
            value={tagText}
            onChange={(e) => setTagText(e.target.value)}
            placeholder="life, study"
            className="field mt-2"
          />
        </div>
        <div>
          <label htmlFor="lang" className="block text-sm font-medium">
            Til
          </label>
          <select id="lang" value={f.lang} onChange={(e) => set("lang", e.target.value)} className="field mt-2">
            <option value="uz">O&apos;zbekcha</option>
            <option value="en">English</option>
            <option value="ru">Русский</option>
          </select>
        </div>
      </div>

      {isArticle && (
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <p className="text-sm font-medium">Muqova rasmi</p>
            <div className="mt-2 flex items-center gap-3">
              {f.cover ? (
                <>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={previews[f.cover] ?? f.cover} alt="" className="h-14 w-24 rounded-lg border border-line object-cover" />
                  <button type="button" onClick={() => set("cover", "")} className="text-sm text-muted underline underline-offset-4">
                    Olib tashlash
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  onClick={() => coverInput.current?.click()}
                  disabled={uploading}
                  className="btn-ghost h-10 px-4 text-[13px]"
                >
                  Rasm tanlash
                </button>
              )}
            </div>
            <input
              ref={coverInput}
              type="file"
              accept="image/*"
              hidden
              onChange={(e) => {
                const file = e.target.files?.[0];
                e.target.value = "";
                if (file) upload(file, "cover");
              }}
            />
          </div>
          <label className="flex items-center gap-3 self-end pb-2 text-sm">
            <input
              type="checkbox"
              checked={Boolean(f.draft)}
              onChange={(e) => set("draft", e.target.checked)}
              className="size-4 accent-[var(--color-accent)]"
            />
            Qoralama (saytda ko&apos;rinmaydi)
          </label>
        </div>
      )}

      {error && (
        <p role="alert" className="rounded-2xl border border-red-400/30 bg-red-400/10 px-5 py-4 text-sm">
          {error}
        </p>
      )}

      <div className="flex flex-wrap items-center gap-4 border-t border-line pt-6">
        <button type="submit" disabled={saving || uploading} className="btn-primary disabled:opacity-60">
          {saving ? "Saqlanmoqda…" : editing ? "Saqlash" : isArticle && f.draft ? "Qoralamani saqlash" : "Chop etish"}
        </button>
        <span className="text-xs text-dim">Ctrl/⌘ + Enter</span>
      </div>
    </form>
  );
}
