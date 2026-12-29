import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Editor } from "@/components/admin/Editor";
import { isSignedIn, readFile, setupProblems } from "@/lib/admin";
import { fromMarkdown, PATH_RE, type PostKind } from "@/lib/post-file";

export const dynamic = "force-dynamic";

export const metadata: Metadata = { title: "Yozish", robots: { index: false, follow: false } };

export default async function WritePage({ searchParams }: PageProps<"/admin/write">) {
  if (setupProblems().length || !(await isSignedIn())) redirect("/admin");
  const { type, path } = await searchParams;

  let editing: Parameters<typeof Editor>[0]["editing"];
  let kind: PostKind = type === "article" ? "article" : "note";

  if (typeof path === "string") {
    const m = path.match(PATH_RE);
    if (!m) redirect("/admin");
    const file = await readFile(path);
    if (!file) redirect("/admin");
    kind = m[1] === "notes" ? "note" : "article";
    editing = { path, sha: file.sha, name: m[2], fields: fromMarkdown(kind, file.text) };
  }

  return (
    <section className="mx-auto max-w-3xl px-5 pb-24 pt-32 sm:px-8 sm:pt-40">
      <Link href="/admin" className="font-mono text-xs text-muted hover:text-fg">
        ← Postlar
      </Link>
      <h1 className="mt-6 font-display text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">
        {editing ? "Tahrirlash" : kind === "note" ? "Yangi xabar" : "Yangi maqola"}
      </h1>
      <div className="mt-10">
        <Editor kind={kind} editing={editing} />
      </div>
    </section>
  );
}
