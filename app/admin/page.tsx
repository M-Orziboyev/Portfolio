import type { Metadata } from "next";
import Link from "next/link";
import { LoginForm } from "@/components/admin/LoginForm";
import { PostList, type AdminPost } from "@/components/admin/PostList";
import { isSignedIn, listDir, repo, setupProblems } from "@/lib/admin";
import { getAdminIndex } from "@/lib/blog";
import { logout } from "./actions";

export const dynamic = "force-dynamic";

export const metadata: Metadata = { title: "Admin", robots: { index: false, follow: false } };

export default async function AdminPage({ searchParams }: PageProps<"/admin">) {
  const missing = setupProblems();
  if (missing.length) return <Setup missing={missing} />;
  if (!(await isSignedIn())) {
    return (
      <Shell title="Kirish" lead="Blogga yozish uchun parolni kiriting.">
        <LoginForm />
      </Shell>
    );
  }

  const { saved } = await searchParams;
  let posts: AdminPost[] = [];
  let error = "";
  try {
    const [notes, articles] = await Promise.all([listDir("content/notes"), listDir("content/articles")]);
    const index = getAdminIndex();
    posts = [
      ...articles.map((f): AdminPost => {
        const slug = f.name.replace(/\.md$/, "");
        const live = index.articles[slug];
        return {
          path: f.path,
          kind: "article",
          name: slug,
          text: live?.title ?? slug,
          status: !live ? "pending" : live.draft ? "draft" : "live",
        };
      }),
      ...notes.map((f): AdminPost => {
        const id = f.name.replace(/\.md$/, "");
        return { path: f.path, kind: "note", name: id, text: index.notes[id] ?? "", status: id in index.notes ? "live" : "pending" };
      }),
    ].sort((a, b) => sortKey(b).localeCompare(sortKey(a)));
  } catch (e) {
    error = e instanceof Error ? e.message : "GitHub bilan bog'lanib bo'lmadi.";
  }

  return (
    <Shell title="Blog" lead="Yangi post yozing yoki eskisini tahrirlang.">
      <div className="flex flex-wrap gap-3">
        <Link href="/admin/write?type=note" className="btn-primary">
          + Yangi xabar
        </Link>
        <Link href="/admin/write?type=article" className="btn-ghost">
          + Yangi maqola
        </Link>
        <form action={logout} className="ml-auto">
          <button type="submit" className="btn h-11 px-4 text-sm text-muted hover:text-fg">
            Chiqish
          </button>
        </form>
      </div>

      {typeof saved === "string" && (
        <p role="status" className="mt-8 rounded-2xl border border-live/30 bg-live/10 px-5 py-4 text-sm text-fg">
          Saqlandi. Sayt qayta qurilmoqda, post 1–2 daqiqada{" "}
          <a href={saved} className="underline underline-offset-4">
            saytda chiqadi
          </a>
          .
        </p>
      )}

      {error ? (
        <p role="alert" className="mt-8 rounded-2xl border border-red-400/30 bg-red-400/10 px-5 py-4 text-sm">
          {error}
        </p>
      ) : (
        <PostList posts={posts} />
      )}

      <p className="mt-12 font-mono text-[11px] text-dim">Postlar {repo} repo&apos;siga commit qilinadi.</p>
    </Shell>
  );
}

/** Notes are named by date; articles have no date in the name, so they sort by name after notes of the same day. */
const sortKey = (p: AdminPost) => (p.kind === "note" ? p.name : `0000-${p.name}`);

function Shell({ title, lead, children }: { title: string; lead: string; children: React.ReactNode }) {
  return (
    <section className="mx-auto max-w-3xl px-5 pb-24 pt-32 sm:px-8 sm:pt-40">
      <p className="eyebrow">Admin</p>
      <h1 className="mt-4 font-display text-[clamp(2.4rem,7vw,4rem)] font-semibold leading-[0.95] tracking-[-0.04em]">{title}</h1>
      <p className="mt-4 text-muted">{lead}</p>
      <div className="mt-10">{children}</div>
    </section>
  );
}

function Setup({ missing }: { missing: string[] }) {
  return (
    <Shell title="Sozlash kerak" lead="Admin panel ishlashi uchun Vercel'da quyidagi o'zgaruvchilar bo'lishi kerak.">
      <ul className="space-y-3">
        {missing.map((m) => (
          <li key={m} className="rounded-2xl border border-line bg-panel/60 px-5 py-4">
            <code className="font-mono text-sm text-accent">{m}</code>
            <p className="mt-1 text-sm text-muted">
              {m === "ADMIN_PASSWORD"
                ? "Kirish paroli, kamida 8 belgi (uzunroq bo'lgani yaxshi)."
                : "GitHub fine-grained token: faqat shu repo, Contents: Read and write."}
            </p>
          </li>
        ))}
      </ul>
      <p className="mt-6 text-sm text-muted">Qo&apos;shgandan keyin Vercel&apos;da Redeploy qiling.</p>
    </Shell>
  );
}
