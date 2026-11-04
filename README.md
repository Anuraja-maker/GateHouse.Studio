# Gatehouse Studio — website

React + Vite + Tailwind CSS (v4), following the "React + Vite + Tailwind Structure" guide:
strict black-and-white theme, Roman display type (Cinzel) + futuristic body/mono (Space Grotesk, Space Mono).

## Commands

| Command | What it does |
|---|---|
| `npm install` | Install dependencies (once) |
| `npm run dev` | Local dev server at http://localhost:5173 |
| `npm run build` | Production site in `dist/` — every page prerendered to real HTML + `sitemap.xml` |
| `npm run preview` | Preview the production build locally |
| `npm run build:preview` | One self-contained HTML file in `dist-preview/` (used for the claude.ai preview) |

## Sitemap

```
/                               Home (one page)
├── #services                   II  Services & pricing (free 20-min call + custom quote)
├── #work                       III Selected work (3 projects)
├── #process                    IV  The Gatehouse method
├──                             V   Founder
├── #faq                        VI  FAQ
└── #contact                    VII Contact + custom quotation form
/work                           All projects (filters: All / Web / Mobile / Brand / AI) + NDA note
└── /work/:slug                 Case study preview: challenge → breakdown → start-to-end steps → how AI helped → screens → outcome
/404                            Not found
```

## Where to edit things

| What | File |
|---|---|
| Email, phone, WhatsApp, LinkedIn, studio details | `src/utils/constants.js` |
| Services & prices | `src/data/services.js` |
| **Projects / case studies (template)** | `src/data/projects.js` |
| FAQ | `src/data/faq.js` |
| Method steps | `src/data/process.js` |
| Your portrait | `src/components/sections/Founder.jsx` (+ image in `public/images/`) |
| SEO titles, descriptions, structured data | `src/utils/seo.js` |
| AI-search summary (GEO) | `public/llms.txt` |
| Colours, fonts | `src/styles/index.css` |

### Adding a real project
1. Put images in `public/images/` (1600×1000, JPG/WebP, < 300 KB).
2. Copy one object in `src/data/projects.js`, give it a new `slug`, fill in the text, set `cover.src: "/images/your-file.jpg"`.
3. `nda: true` hides visuals and shows a "private walkthrough" button. Never write client names under NDA.
4. Add the new page to `public/llms.txt`. `sitemap.xml` updates itself on build.

## SEO + GEO (AI search) included
- Every route is prerendered to static HTML, so Google and AI crawlers read the full text without JavaScript.
- Per-page `<title>`, description, canonical, Open Graph + Twitter cards (`public/og-image.png`).
- JSON-LD structured data: Organization / ProfessionalService, Person, WebSite, OfferCatalog with prices, FAQPage, CollectionPage, CreativeWork, BreadcrumbList.
- `robots.txt` (explicitly allows GPTBot, ClaudeBot, PerplexityBot, Google-Extended…), `sitemap.xml`, `llms.txt`.
- Semantic HTML, skip link, visible focus states, reduced-motion support.

## Contact form
There is no server. The quote form prepares the message and the visitor sends it by WhatsApp or email
(or copies it). To receive forms directly later, add a `submitQuote()` in `src/services/contactService.js`
(e.g. Formspree or a serverless function).

## Deploy
Upload `dist/` to Netlify, Vercel or Cloudflare Pages (build command `npm run build`, output `dist`),
then connect the `gatehouse.studio` domain. After going live, submit `https://gatehouse.studio/sitemap.xml`
in Google Search Console and Bing Webmaster Tools.
