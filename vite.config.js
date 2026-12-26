import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { viteSingleFile } from "vite-plugin-singlefile";
import path from "path";

// Preview build only: a static title and an inline favicon (no public/ folder there).
const MARK =
  "data:image/svg+xml," +
  encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><rect width="40" height="40" fill="#111111"/><path d="M12 36V20a8 8 0 0 1 16 0v16z" fill="#F6F6F4"/><rect x="8" y="7" width="24" height="2" fill="#F6F6F4"/></svg>');
function previewHead() {
  return {
    name: "preview-head",
    transformIndexHtml: (html) =>
      html
        .replace("<!--app-head-->", "<title>Gatehouse Studio | UI/UX, Web & Brand</title>")
        .replace('href="/favicon.svg"', `href="${MARK}"`)
        .replace(/\s*<link rel="apple-touch-icon"[^>]*>/, "")
        .replace(/\s*<link rel="alternate"[^>]*>/, ""),
  };
}

// `npm run build`         → real website in dist/ (prerendered, SEO-ready)
// `npm run build:preview` → one self-contained HTML file in dist-preview/ (for claude.ai preview)
export default defineConfig(({ mode }) => {
  const preview = mode === "artifact";
  return {
    plugins: [react(), tailwindcss(), ...(preview ? [previewHead(), viteSingleFile()] : [])],
    resolve: {
      alias: { "@": path.resolve(import.meta.dirname, "./src") },
    },
    base: preview ? "./" : "/",
    publicDir: preview ? false : "public",
    build: preview ? { outDir: "dist-preview", assetsInlineLimit: 100_000_000 } : { outDir: "dist" },
    server: { port: 5173 },
  };
});
