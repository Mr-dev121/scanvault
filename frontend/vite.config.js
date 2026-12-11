import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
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
