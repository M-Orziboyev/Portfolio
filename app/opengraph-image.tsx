import { ImageResponse } from "next/og";
import { projects } from "@/lib/projects";
import { site } from "@/lib/site";

export const alt = `${site.name} — ${site.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OG() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "radial-gradient(circle at 50% -20%, rgba(182,156,255,0.45), #09090b 60%)",
          color: "#f3f1ec",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ fontSize: 28, color: "#a1a09a", display: "flex" }}>{site.location}</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 96, fontWeight: 700, letterSpacing: -4, lineHeight: 1 }}>{site.name}</div>
          <div style={{ fontSize: 40, color: "#b69cff", marginTop: 20 }}>{site.role}</div>
        </div>
        <div style={{ display: "flex", gap: 16 }}>
          {projects.map((p) => (
            <div
              key={p.slug}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                fontSize: 26,
                padding: "12px 22px",
                borderRadius: 999,
                border: "1px solid rgba(255,255,255,0.16)",
              }}
            >
              <div style={{ width: 14, height: 14, borderRadius: 999, background: p.accent }} />
              {p.name}
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
