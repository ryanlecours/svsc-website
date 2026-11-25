import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Every page is pre-built as a static HTML file in `out/`.
  // There is no server, so the site can be hosted anywhere that serves files.
  output: "export",

  // Emit `gate-13/index.html` (not `gate-13.html`) so URLs end in a slash
  // and work the same way on every static host.
  trailingSlash: true,

  // No image server exists in a static export. Images are sized by hand
  // (or at build time) before they are committed.
  images: { unoptimized: true },

  experimental: {
    // English and Spanish have separate root layouts (so <html lang> is right
    // for each). This lets one shared 404 page exist outside both.
    globalNotFound: true,
  },

  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
