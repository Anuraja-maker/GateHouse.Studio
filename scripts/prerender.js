// Turns every route into a real HTML file with full content + SEO tags.
// Runs automatically after `npm run build`.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const serverDir = path.join(root, "dist-server");
const SITE_URL = "https://gatehouse.studio";

const template = fs.readFileSync(path.join(dist, "index.html"), "utf-8");
const { render, ROUTES, buildLlmsTxt } = await import(pathToFileURL(path.join(serverDir, "entry-server.js")).href);

function write(file, url) {
  const { html, head } = render(url);
  const page = template.replace("<!--app-head-->", head).replace("<!--app-html-->", html);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, page);
  console.log("  prerendered", url.padEnd(36), "→", path.relative(dist, file));
}

for (const url of ROUTES) {
  write(path.join(dist, url === "/" ? "" : url, "index.html"), url);
}
write(path.join(dist, "404.html"), "/404");

// sitemap.xml
const today = new Date().toISOString().slice(0, 10);
const urls = ROUTES.map((u) => {
  const priority = u === "/" ? "1.0" : u === "/work" ? "0.8" : "0.6";
  return `  <url><loc>${SITE_URL}${u === "/" ? "/" : u}</loc><lastmod>${today}</lastmod><priority>${priority}</priority></url>`;
}).join("\n");
fs.writeFileSync(
  path.join(dist, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
);
console.log("  wrote sitemap.xml with", ROUTES.length, "URLs");

fs.writeFileSync(path.join(dist, "llms.txt"), buildLlmsTxt());
console.log("  wrote llms.txt");

fs.rmSync(serverDir, { recursive: true, force: true });
