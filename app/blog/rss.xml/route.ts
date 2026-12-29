import { getEntries, stripHtml } from "@/lib/blog";
import { site } from "@/lib/site";

export const dynamic = "force-static";

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export function GET() {
  const items = getEntries()
    .slice(0, 50)
    .map((e) => {
      const link = e.kind === "article" ? `${site.url}/blog/${e.slug}` : `${site.url}/blog#note-${e.id}`;
      const text = stripHtml(e.html);
      const title = e.kind === "article" ? e.title : text.length > 80 ? `${text.slice(0, 77)}…` : text;
      const description = e.kind === "article" ? e.summary || text.slice(0, 280) : text;
      return `    <item>
      <title>${esc(title)}</title>
      <link>${link}</link>
      <guid isPermaLink="${e.kind === "article"}">${link}</guid>
      <pubDate>${new Date(e.date).toUTCString()}</pubDate>
      <description>${esc(description)}</description>
    </item>`;
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${esc(site.name)} — Blog</title>
    <link>${site.url}/blog</link>
    <atom:link href="${site.url}/blog/rss.xml" rel="self" type="application/rss+xml" />
    <description>Articles on software engineering, AI agents and economics, plus short notes.</description>
    <language>en</language>
${items}
  </channel>
</rss>`;

  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
