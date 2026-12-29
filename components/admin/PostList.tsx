"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { deletePost } from "@/app/admin/actions";

export type AdminPost = {
  path: string;
  kind: "note" | "article";
  name: string;
  text: string;
  status: "live" | "pending" | "draft";
};

const statusLabel = { live: "Saytda", pending: "Saytga chiqmoqda", draft: "Qoralama" } as const;

export function PostList({ posts }: { posts: AdminPost[] }) {
  const router = useRouter();
  const [busy, setBusy] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [, startTransition] = useTransition();

  if (posts.length === 0) {
    return <p className="mt-10 text-muted">Hali post yo&apos;q. Birinchi xabaringizni yozing.</p>;
  }

  async function remove(p: AdminPost) {
    const label = p.kind === "note" ? `xabar (${p.name})` : `maqola "${p.text}"`;
    if (!window.confirm(`O'chirilsinmi: ${label}?\nBu saytdan ham olib tashlanadi.`)) return;
    setBusy(p.path);
    setError("");
    const res = await deletePost(p.path);
    setBusy(null);
    if (!res.ok) setError(res.error ?? "O'chirib bo'lmadi.");
    else startTransition(() => router.refresh());
  }

  return (
    <>
      {error && (
        <p role="alert" className="mt-8 rounded-2xl border border-red-400/30 bg-red-400/10 px-5 py-4 text-sm">
          {error}
        </p>
      )}
      <ul className="mt-10 divide-y divide-line border-y border-line">
        {posts.map((p) => (
          <li key={p.path} className="flex items-start gap-4 py-4">
            <div className="min-w-0 flex-1">
              <p className="font-mono text-[11px] text-dim">
                {p.kind === "note" ? "Xabar" : "Maqola"} · {p.name} ·{" "}
                <span className={p.status === "live" ? "text-live" : "text-accent"}>{statusLabel[p.status]}</span>
              </p>
              <p className="mt-1 line-clamp-2 text-sm">{p.text || <span className="text-muted">(yangi)</span>}</p>
            </div>
            <div className="flex shrink-0 gap-1">
              <Link
                href={`/admin/write?path=${encodeURIComponent(p.path)}`}
                className="btn h-9 px-3 text-[13px] text-muted hover:bg-white/[0.05] hover:text-fg"
              >
                Tahrirlash
              </Link>
              <button
                type="button"
                onClick={() => remove(p)}
                disabled={busy === p.path}
                className="btn h-9 px-3 text-[13px] text-muted hover:bg-red-400/10 hover:text-red-300 disabled:opacity-50"
              >
                {busy === p.path ? "…" : "O'chirish"}
              </button>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
