// SEO + GEO (AI-search) data for every route.
// Used twice: by the prerender script (writes real <head> tags into static HTML)
// and by useSeo() in the browser (keeps tags right during client-side navigation).

import { SITE_URL, STUDIO, CONTACT } from "./constants.js";
import { SERVICES } from "../data/services.js";
import { FAQ } from "../data/faq.js";
import { PROJECTS, getProject } from "../data/projects.js";
import portrait from "../assets/images/hiran-portrait.webp";

const OG_IMAGE = `${SITE_URL}/og-image.png`;
const ORG_ID = `${SITE_URL}/#organization`;
const PERSON_ID = `${SITE_URL}/#founder`;

const organization = {
  "@type": ["Organization", "ProfessionalService"],
  "@id": ORG_ID,
  name: "Gatehouse Studio",
  alternateName: ["Gatehouse", "gatehouse.studio"],
  url: SITE_URL,
  logo: `${SITE_URL}/favicon.svg`,
  image: OG_IMAGE,
  description:
    "Brand ecosystem studio. Gatehouse learns your business, then builds and guards its whole face: logo, brand book, website, mobile and web app designs, social media content and monthly brand care, for businesses worldwide.",
  email: CONTACT.email,
  telephone: CONTACT.phoneIntl,
  foundingDate: String(STUDIO.founded),
  founder: { "@id": PERSON_ID },
  address: { "@type": "PostalAddress", addressCountry: "LK" },
  areaServed: "Worldwide",
  knowsLanguage: ["en"],
  sameAs: [CONTACT.linkedin],
  priceRange: "$0 – $5,000+",
  knowsAbout: ["UI/UX design", "Product strategy", "Web design", "Brand identity", "Design systems", "AI product design", "Accessibility (WCAG)", "Brand governance for AI content"],
};

const person = {
  "@type": "Person",
  "@id": PERSON_ID,
  name: STUDIO.founder,
  jobTitle: "Founder, problem solver and system thinker; UI/UX Engineer & Brand Guardian",
  worksFor: { "@id": ORG_ID },
  url: SITE_URL,
  image: `${SITE_URL}${portrait}`,
  sameAs: [CONTACT.linkedin],
  alumniOf: { "@type": "CollegeOrUniversity", name: "Sri Lanka Institute of Information Technology (SLIIT)" },
};

const offerCatalog = {
  "@type": "OfferCatalog",
  name: "Gatehouse services",
  itemListElement: SERVICES.map((s) => ({
    "@type": "Offer",
    name: s.name,
    description: s.summary,
    ...(s.minPrice !== null
      ? { priceSpecification: { "@type": "PriceSpecification", priceCurrency: "USD", minPrice: s.minPrice } }
      : {}),
    itemOffered: { "@type": "Service", name: s.name, provider: { "@id": ORG_ID } },
  })),
};

const breadcrumb = (items) => ({
  "@type": "BreadcrumbList",
  itemListElement: items.map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: `${SITE_URL}${path}` })),
});

export function getSeo(pathname) {
  const path = pathname.replace(/\/+$/, "") || "/";

  if (path === "/") {
    return {
      title: "Gatehouse Studio | Your Whole Brand, Built and Guarded",
      description:
        "Gatehouse by Hiran Anuraja builds your whole brand as one: logo, brand book, website, mobile and web app designs and social media, then guards it with a monthly content subscription. Book a free 20-minute call.",
      path: "/",
      jsonLd: {
        "@context": "https://schema.org",
        "@graph": [
          { ...organization, hasOfferCatalog: offerCatalog },
          person,
          { "@type": "WebSite", "@id": `${SITE_URL}/#website`, url: SITE_URL, name: "Gatehouse Studio", publisher: { "@id": ORG_ID } },
          {
            "@type": "FAQPage",
            mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
          },
        ],
      },
    };
  }

  if (path === "/work") {
    return {
      title: "Work & Case Studies | Gatehouse Studio",
      description:
        "Selected UI/UX, web and brand projects by Hiran Anuraja (Gatehouse): digital banking, gaming platforms, fitness, wellbeing and enterprise apps, from first problem to final build. 50+ projects delivered, most under NDA.",
      path: "/work",
      jsonLd: {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "CollectionPage",
            name: "Gatehouse work",
            url: `${SITE_URL}/work`,
            isPartOf: { "@id": `${SITE_URL}/#website` },
            mainEntity: {
              "@type": "ItemList",
              itemListElement: PROJECTS.map((p, i) => ({ "@type": "ListItem", position: i + 1, url: `${SITE_URL}/work/${p.slug}`, name: p.title })),
            },
          },
          breadcrumb([["Home", "/"], ["Work", "/work"]]),
        ],
      },
    };
  }

  const match = path.match(/^\/work\/([\w-]+)$/);
  const project = match && getProject(match[1]);
  if (project) {
    return {
      title: `${project.title} | Case Study | Gatehouse Studio`,
      description: `${project.summary} ${project.industry} project by Hiran Anuraja${project.credit && project.credit !== "Gatehouse" ? `, credited to ${project.credit}` : ""}.`,
      path: `/work/${project.slug}`,
      ogType: "article",
      jsonLd: {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "CreativeWork",
            name: project.title,
            headline: `${project.title}: case study`,
            abstract: project.summary,
            url: `${SITE_URL}/work/${project.slug}`,
            dateCreated: project.year.slice(0, 4),
            creator: { "@id": PERSON_ID },
            ...(project.credit && project.credit !== "Gatehouse" ? { copyrightHolder: { "@type": "Organization", name: project.credit } } : {}),
            ...(project.cover.src ? { image: `${SITE_URL}${project.cover.src}` } : {}),
            about: project.industry,
            keywords: [...project.categories, ...project.roleList].join(", "),
          },
          breadcrumb([["Home", "/"], ["Work", "/work"], [project.title, `/work/${project.slug}`]]),
        ],
      },
    };
  }

  return {
    title: "Page not found | Gatehouse Studio",
    description: "This page doesn't exist. Head back to Gatehouse Studio.",
    path,
    noindex: true,
    jsonLd: null,
  };
}

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

/** Full <head> markup for a route (used at build time). */
export function renderHead(pathname) {
  const seo = getSeo(pathname);
  const url = `${SITE_URL}${seo.path === "/" ? "/" : seo.path}`;
  const tags = [
    `<title>${esc(seo.title)}</title>`,
    `<meta name="description" content="${esc(seo.description)}" />`,
    seo.noindex ? `<meta name="robots" content="noindex" />` : `<meta name="robots" content="index, follow, max-image-preview:large" />`,
    !seo.noindex && `<link rel="canonical" href="${url}" />`,
    `<meta property="og:site_name" content="Gatehouse Studio" />`,
    `<meta property="og:type" content="${seo.ogType || "website"}" />`,
    `<meta property="og:title" content="${esc(seo.title)}" />`,
    `<meta property="og:description" content="${esc(seo.description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${OG_IMAGE}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(seo.title)}" />`,
    `<meta name="twitter:description" content="${esc(seo.description)}" />`,
    `<meta name="twitter:image" content="${OG_IMAGE}" />`,
    seo.jsonLd && `<script type="application/ld+json">${JSON.stringify(seo.jsonLd).replace(/</g, "\\u003c")}</script>`,
  ];
  return tags.filter(Boolean).join("\n    ");
}
