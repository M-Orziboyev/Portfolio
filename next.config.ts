import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
  },
  // Photos uploaded from /admin are shrunk in the browser first; this leaves room for a GIF.
  experimental: {
    serverActions: { bodySizeLimit: "4mb" },
  },
  // Keep links from the old React (CRA) version of the site working.
  async redirects() {
    return [
      { source: "/project", destination: "/#work", permanent: true },
      { source: "/about", destination: "/#about", permanent: true },
    ];
  },
};

export default nextConfig;
