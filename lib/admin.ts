import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

/**
 * The blog editor at /admin.
 *
 * Signing in: ADMIN_PASSWORD (set in Vercel). The session is a signed cookie; changing the
 * password signs every device out.
 *
 * Publishing: each save is a commit to the repo through the GitHub Contents API, using
 * BLOG_GITHUB_TOKEN (a fine-grained token with Contents: read & write on this repo only).
 * Vercel rebuilds the site on the commit, so a post goes live in a minute or two.
 */

const COOKIE = "mo_admin";
const MAX_AGE = 60 * 60 * 24 * 30; // 30 days

const password = () => process.env.ADMIN_PASSWORD ?? "";
export const repo = process.env.BLOG_REPO ?? "M-Orziboyev/Portfolio";
export const branch = process.env.BLOG_BRANCH ?? "main";

export function setupProblems() {
  const missing: string[] = [];
  if (password().length < 8) missing.push("ADMIN_PASSWORD");
  if (!process.env.BLOG_GITHUB_TOKEN) missing.push("BLOG_GITHUB_TOKEN");
  return missing;
}

const sign = (value: string) => createHmac("sha256", `blog-admin:${password()}`).update(value).digest("base64url");

function safeEqual(a: string, b: string) {
  const x = Buffer.from(a);
  const y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
}

export function checkPassword(input: string) {
  return password().length >= 8 && safeEqual(sign(input), sign(password()));
}

export async function startSession() {
  const exp = String(Math.floor(Date.now() / 1000) + MAX_AGE);
  (await cookies()).set(COOKIE, `${exp}.${sign(exp)}`, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge: MAX_AGE,
  });
}

export async function endSession() {
  (await cookies()).delete(COOKIE);
}

export async function isSignedIn() {
  if (password().length < 8) return false;
  const raw = (await cookies()).get(COOKIE)?.value ?? "";
  const [exp, sig] = raw.split(".");
  if (!exp || !sig || !safeEqual(sig, sign(exp))) return false;
  return Number(exp) > Date.now() / 1000;
}

export async function requireAdmin() {
  if (!(await isSignedIn())) throw new Error("Signed out. Sign in again.");
}

/* ---------- GitHub ---------- */

type GhFile = { name: string; path: string; sha: string; type: string };

async function gh(path: string, init: RequestInit = {}) {
  const token = process.env.BLOG_GITHUB_TOKEN;
  if (!token) throw new Error("BLOG_GITHUB_TOKEN is not set in Vercel.");
  const api = process.env.BLOG_GITHUB_API ?? "https://api.github.com";
  return fetch(`${api}/repos/${repo}/contents/${path}`, {
    ...init,
    cache: "no-store",
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: "application/vnd.github+json",
      "X-GitHub-Api-Version": "2022-11-28",
      ...(init.body ? { "Content-Type": "application/json" } : {}),
      ...init.headers,
    },
  });
}

async function ghError(res: Response, what: string) {
  const body = await res.json().catch(() => ({}));
  const msg = (body as { message?: string }).message ?? res.statusText;
  if (res.status === 401) return new Error(`GitHub rejected the token (${what}). Check BLOG_GITHUB_TOKEN.`);
  if (res.status === 403 || res.status === 404)
    return new Error(`GitHub: no write access to ${repo} (${what}). The token needs Contents: read & write. ${msg}`);
  if (res.status === 409 || res.status === 422) return new Error(`GitHub: the file changed meanwhile (${what}). Reload and try again.`);
  return new Error(`GitHub error ${res.status} (${what}): ${msg}`);
}

export async function listDir(dir: string): Promise<GhFile[]> {
  const res = await gh(`${dir}?ref=${branch}`);
  if (res.status === 404) return [];
  if (!res.ok) throw await ghError(res, `list ${dir}`);
  return ((await res.json()) as GhFile[]).filter((f) => f.type === "file" && f.name.endsWith(".md") && !f.name.startsWith("_"));
}

export async function readFile(path: string): Promise<{ text: string; sha: string } | null> {
  const res = await gh(`${path}?ref=${branch}`);
  if (res.status === 404) return null;
  if (!res.ok) throw await ghError(res, `read ${path}`);
  const body = (await res.json()) as { content: string; sha: string };
  return { text: Buffer.from(body.content, "base64").toString("utf8"), sha: body.sha };
}

export async function exists(path: string) {
  const res = await gh(`${path}?ref=${branch}`, { method: "GET" });
  if (res.status === 404) return false;
  if (!res.ok) throw await ghError(res, `check ${path}`);
  return true;
}

export async function writeFile(path: string, content: Buffer | string, message: string, sha?: string) {
  const res = await gh(path, {
    method: "PUT",
    body: JSON.stringify({
      message,
      branch,
      content: (typeof content === "string" ? Buffer.from(content, "utf8") : content).toString("base64"),
      ...(sha ? { sha } : {}),
    }),
  });
  if (!res.ok) throw await ghError(res, `save ${path}`);
}

export async function deleteFile(path: string, sha: string, message: string) {
  const res = await gh(path, { method: "DELETE", body: JSON.stringify({ message, branch, sha }) });
  if (!res.ok) throw await ghError(res, `delete ${path}`);
}
