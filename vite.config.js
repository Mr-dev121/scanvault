import { writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { PAGES } from "./src/seo/pages.js";

/*
  Writes robots.txt and sitemap.xml into the built site. Set VITE_SITE_URL
  (and VITE_BASE_PATH for subpath hosting) when you build for the live site.
*/
function seoFiles() {
  return {
    name: "scanvault-seo-files",
    apply: "build",
    closeBundle() {
      const base = (process.env.VITE_BASE_PATH || "/").replace(/\/+$/, "");
      const liveUrl = process.env.VITE_SITE_URL;
      const origin = (liveUrl || "http://localhost:5173").replace(/\/+$/, "");

      if (!liveUrl) {
        console.warn(
          "[seo] VITE_SITE_URL is not set, so sitemap.xml and robots.txt use http://localhost:5173. " +
            "Set VITE_SITE_URL to the live site address before you deploy.",
        );
      }
      const pageUrl = (path) => `${origin}${base}${path === "/" ? "/" : path}`;

      const entries = PAGES.map(
        (page) =>
          `  <url>\n    <loc>${pageUrl(page.path)}</loc>\n    <changefreq>monthly</changefreq>\n    <priority>${page.priority}</priority>\n  </url>`,
      ).join("\n");

      writeFileSync(
        resolve("dist/sitemap.xml"),
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`,
      );
      writeFileSync(
        resolve("dist/robots.txt"),
        `User-agent: *\nAllow: /\nDisallow: /admin\n\nSitemap: ${pageUrl("/sitemap.xml")}\n`,
      );
    },
  };
}

export default defineConfig({
  plugins: [react(), seoFiles()],
  base: process.env.VITE_BASE_PATH || "/",
  server: {
    port: 5173,
    open: false,
    proxy: {
      "/api/v1/admin": {
        target: "http://127.0.0.1:80",
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api\/v1\/admin/, "/scanvault/backend/admin-api.php"),
      },
      "/api/v1/gallery": {
        target: "http://127.0.0.1:80",
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api\/v1\/gallery/, "/scanvault/backend/images.php"),
      },
      "/api/v1/site": {
        target: "http://127.0.0.1:80",
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api\/v1\/site/, "/scanvault/backend/site.php"),
      },
      "/api/v1/contact": {
        target: "http://127.0.0.1:80",
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api\/v1\/contact/, "/scanvault/backend/contact.php"),
      },
      "/scanvault/backend/": {
        target: "http://127.0.0.1:80",
        changeOrigin: true,
      },
      "/scanvault/admin/": {
        target: "http://127.0.0.1:80",
        changeOrigin: true,
      },
    },
    watch: {
      ignored: ["**/.tmp-chrome2/**"],
    },
  },
  build: {
    outDir: "dist",
    sourcemap: true,
  },
});
