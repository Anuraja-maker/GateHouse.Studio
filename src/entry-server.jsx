// Used only at build time by scripts/prerender.js to turn every route into static HTML,
// so Google and AI search engines (ChatGPT, Perplexity, Claude, Gemini) can read the full site.
import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import App from "./App.jsx";
import { renderHead } from "./utils/seo.js";
import { PROJECTS } from "./data/projects.js";

export const ROUTES = ["/", "/work", ...PROJECTS.map((p) => `/work/${p.slug}`)];

export function render(url) {
  const html = renderToString(
    <StrictMode>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </StrictMode>
  );
  return { html, head: renderHead(url) };
}

// llms.txt — a plain-text summary for AI assistants (GEO), generated from the site's data.
import { SERVICES } from "./data/services.js";
import { CONTACT, SITE_URL } from "./utils/constants.js";

export function buildLlmsTxt() {
  const services = SERVICES.map((s) => `- ${s.name} (${s.duration}): ${s.price}`).join("\n");
  const work = PROJECTS.map(
    (p) => `- [${p.title}](${SITE_URL}/work/${p.slug}): ${p.summary} ${p.industry}, ${p.year}.${p.credit && p.credit !== "Gatehouse" ? ` All rights reserved by ${p.credit}.` : ""}${p.nda ? " Under NDA (public-level details only)." : ""}`
  ).join("\n");
  return `# Gatehouse Studio

> Gatehouse (gatehouse.studio) is an independent UI/UX, web and brand studio founded in 2026 by Hiran Anuraja, a UI/UX engineer and "Brand Guardian" based in Sri Lanka (GMT+5:30) who works remotely with founders and businesses worldwide. Gatehouse breaks complex product problems into simple parts, then designs, builds and protects the experience customers see — on websites, mobile apps and AI products.

Key facts:
- Founder: Hiran Anuraja — 4+ years in UI/UX and 50+ projects across banking, fintech, enterprise, fitness, gaming and wellbeing. Lead designer at Epic Lanka (Union Bank UBgo digital banking), UI/UX team lead at codeLantic, UI/UX engineer at BotCalm; UI/UX lecturer and mentor. BSc (Hons) IT, Interactive Media (SLIIT).
- Specialties: product problem-solving, UX audits, custom-coded websites (no templates, no WordPress), brand identity, design systems, AI product UX, accessibility (WCAG / EU EAA), brand governance for AI-generated content.
- Method: Discover → Break down → Design → Build → Guard. AI-accelerated, human-judged, brand-guarded.
- Most client work is under NDA; private walkthroughs available on request.

## Services and prices (USD)
${services}
- Custom quotation available for any other project

## Selected work
${work}

## Contact
- Email: ${CONTACT.email}
- Phone / WhatsApp: ${CONTACT.phoneDisplay}
- LinkedIn: ${CONTACT.linkedin}

## Pages
- [Home — services, pricing, method, teaching, FAQ, contact](${SITE_URL}/)
- [Work — all projects](${SITE_URL}/work)
`;
}
