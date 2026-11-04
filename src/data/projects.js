// ─────────────────────────────────────────────────────────────────────────────
// PROJECTS
// Each object is one project card + one case-study page (/work/<slug>).
//
// Images live in src/assets/images/ and are imported below (Vite optimises them).
// To add a project: import its image, copy one object, change the slug and text.
//
// credit      → company that owns the work ("All rights reserved by …" line)
// nda: true   → shows an "NDA" tag and a note that only public-level details are shared
// featured    → shown in "Selected work" on the Home page (keep 3)
// steps[].ai  → add a sentence when AI was used in that stage (shows an "AI ›" note)
// Leave any list empty ([]) to hide that block on the page.
// ─────────────────────────────────────────────────────────────────────────────

import ubWeb from "../assets/images/ub-web.webp";
import ubMobile from "../assets/images/ub-mobile.webp";
import hush from "../assets/images/hush.webp";
import ziusDark from "../assets/images/zius-dark.webp";
import ziusOrange from "../assets/images/zius-orange.webp";
import mindEngineering from "../assets/images/mind-engineering.webp";
import infinityDayPlanner from "../assets/images/infinity-day-planner.webp";
import codequest from "../assets/images/codequest.webp";
import growthApp from "../assets/images/growth-app.webp";
import syntax from "../assets/images/syntax-jd-generator.webp";

export const CATEGORIES = ["All", "Web", "Mobile", "Brand"];

export const PROJECTS = [
  {
    slug: "ubgo-digital-banking",
    title: "UBgo Digital Banking Revamp",
    client: "Union Bank of Colombo PLC",
    credit: "Epic Lanka (Pvt) Ltd",
    industry: "Fintech · Banking",
    categories: ["Web", "Mobile"],
    year: "2023–2024",
    platforms: "Internet banking (web) & mobile banking app",
    role: "Lead designer, at Epic Lanka",
    nda: true,
    featured: true,
    summary:
      "A full revamp of Union Bank's internet banking and mobile app — one seamless experience for transfers, bill payments and portfolio management.",
    overview:
      "UBgo is Union Bank's digital banking platform in Sri Lanka, offering both Internet Banking and a Mobile Banking App. It lets customers transfer funds, pay bills, manage their portfolio and more. Working at Epic Lanka — first as an intern, then as Associate UI/UX Developer — I was the lead designer on the full revamp, aligning the web and mobile experiences with Union Bank's design consultant.",
    challenge:
      "Bring internet banking and the mobile app into one seamless, consistent experience, while meeting the clarity, accessibility and trust that banking customers expect.",
    breakdown: [
      "Journeys — every flow defined in the bank's Functional Specification Documents (FSDs)",
      "Core tasks — fund transfers, bill payments and portfolio management",
      "Consistency — one design language across web and mobile",
      "Validation — testing decisions with real users",
    ],
    steps: [
      { numeral: "I", title: "Discover", text: "Reviewed the Functional Specification Documents (FSDs) to understand every user journey and feature interaction.", ai: "" },
      { numeral: "II", title: "Structure", text: "Turned the FSDs into well-defined wireframes mapping user journeys, and worked through each flow in discussions with product, BA and bank-side teams.", ai: "" },
      { numeral: "III", title: "Design", text: "Designed high-fidelity web and mobile screens on a shared component library, aligning both platforms with Union Bank's design consultant.", ai: "" },
      { numeral: "IV", title: "Build", text: "Took part in front-end development (Angular and SCSS) alongside the web and mobile developers.", ai: "" },
      { numeral: "V", title: "Refine with real feedback", text: "Ran usability tests to validate design decisions, improve accessibility and optimise interactions based on real user insights.", ai: "" },
    ],
    roleList: ["Team leadership", "Wireframing & design system", "UI/UX design & prototyping", "Front-end development (Angular & SCSS)", "User testing & QA"],
    team: ["Product managers", "Web developers", "Mobile developers", "BA & QA team", "Bank-side mentor and team"],
    deliverables: ["Component libraries", "High-fidelity designs"],
    outcome: ["Live as UBgo Internet Banking and the UBgo app on the App Store and Google Play", "One component library shared by web and mobile"],
    links: [],
    cover: { src: ubWeb, alt: "UBgo internet banking login page designed for Union Bank" },
    gallery: [{ src: ubMobile, caption: "Mobile app — login and fund transfer summary" }],
  },
  {
    slug: "hush-gaming-platform",
    title: "Hush Platform Dashboard",
    client: "Hush",
    credit: "BotCalm (Pvt) Ltd",
    industry: "iGaming · Crypto",
    categories: ["Web", "Mobile", "Brand"],
    year: "2025",
    platforms: "Web admin & mobile-responsive",
    role: "UI/UX engineer & design lead, at BotCalm",
    nda: true,
    featured: true,
    cardPosition: "center 40%",
    summary:
      "A complex gaming-platform back office made manageable — revenue, deposits, player bets and users, on desktop and mobile.",
    overview:
      "Hush is an online gaming platform with a deep back office: deposits, withdrawals, bonuses, vault transactions, user and admin management, activity logs and reporting — in both fiat and crypto. At BotCalm I designed the web and mobile-responsive experience, leading the project piece by piece to reduce complexity and add better UX. I also guide Hush's social media post guidelines.",
    challenge:
      "A very large admin system with many modules had to stay clear and fast to use — on a desktop screen and on a phone.",
    breakdown: [
      "Money — deposits, withdrawals, vault and all transactions (fiat & crypto)",
      "Players — bets, daily bonuses, instant codes and user management",
      "Control — admin roles, activity logs and system management",
      "Insight — real-time profit, revenue and page-view analytics",
    ],
    steps: [
      { numeral: "I", title: "Discover", text: "Mapped the platform's modules and the daily work of the people who run it.", ai: "" },
      { numeral: "II", title: "Break down", text: "Led the project piece by piece — one module at a time — to reduce complexity instead of redesigning everything at once.", ai: "" },
      { numeral: "III", title: "Design", text: "Designed a dark, data-rich dashboard and its mobile-responsive version, adding clearer UX to every key workflow.", ai: "" },
      { numeral: "IV", title: "Guard", text: "Guide the brand's social media post guidelines so the platform stays consistent beyond the product.", ai: "" },
    ],
    roleList: ["Web & mobile-responsive UI/UX", "Project guidance and design leadership", "UX simplification of complex workflows", "Social media post guidelines"],
    team: [],
    deliverables: ["Web admin dashboard", "Mobile-responsive designs", "Social media post guidelines"],
    outcome: [],
    links: [],
    cover: { src: hush, alt: "Hush platform admin dashboard on tablet and mobile" },
    gallery: [],
  },
  {
    slug: "zius-gym-app",
    title: "Zius Gym Mobile App",
    client: "Zius Gym",
    credit: "Nova Solutions (Pvt) Ltd",
    industry: "Fitness",
    categories: ["Mobile"],
    year: "2024–2025",
    platforms: "iOS & Android",
    role: "Design lead, with Nova Solutions",
    nda: true,
    featured: true,
    summary:
      "A fitness app for members and gym admins — personalised workouts, progress tracking and QR door access.",
    overview:
      "Zius Gym is a fitness management app for both gym members and administrators. It gathers member details to create personalised workout schedules that members track daily, and integrates with a fitness-centre CRM for membership management, scheduling and inventory control. Features include IoT-enabled QR code access, progress tracking and gym-day planning.",
    challenge:
      "Bring members' daily training and the gym's operations — memberships, schedules, inventory and door access — into one simple mobile app.",
    breakdown: [
      "Onboarding — the details that personalise each workout plan",
      "Training — daily schedules, guided sessions and progress tracking",
      "Access — IoT-enabled QR code entry",
      "Operations — CRM integration for memberships, scheduling and inventory",
    ],
    steps: [
      { numeral: "I", title: "Audit", text: "Ran a UI audit to find what to keep, fix and rebuild.", ai: "" },
      { numeral: "II", title: "System", text: "Built a design system and component library for a bold, dark, energetic look.", ai: "" },
      { numeral: "III", title: "Design", text: "Designed and prototyped the member journey — onboarding, training, progress and access.", ai: "" },
      { numeral: "IV", title: "Handoff", text: "Delivered high-fidelity designs to the mobile developers and supported BA & QA.", ai: "" },
    ],
    roleList: ["Team leadership", "Design system", "UI/UX design & prototyping", "UI audit"],
    team: ["Product managers", "Mobile developers", "BA & QA team", "Nova Solutions team"],
    deliverables: ["Component libraries", "High-fidelity designs"],
    outcome: ["Available on the App Store and Google Play"],
    links: [],
    cover: { src: ziusDark, alt: "Zius Gym app — onboarding, home and profile screens" },
    gallery: [{ src: ziusOrange, caption: "Splash, welcome and sign-in screens" }],
  },
  {
    slug: "mind-engineering-app",
    title: "Mind Engineering: Web to Mobile",
    client: "Mind Engineers",
    credit: "Nova Solutions (Pvt) Ltd",
    industry: "Wellbeing",
    categories: ["Mobile"],
    year: "2024",
    platforms: "Mobile app (from an existing web platform)",
    role: "Lead UI/UX Designer (freelance project)",
    nda: true,
    summary: "Turning a personal-growth web platform into a calm, intuitive mobile app.",
    overview:
      "The Mind Engineering app turns an existing web platform into a seamless mobile experience. It helps people with personal growth, emotional wellbeing and organisational happiness through tools like Mind Mandala, Mandala Alignment and Awareness Lotus. By fixing the UX issues of the original web platform, the mobile version offers a refined, intuitive and engaging experience.",
    challenge:
      "The web platform had UX issues, and its complex tools needed to work just as well — or better — on a small screen.",
    breakdown: [
      "Features — which web tools move to mobile, and how",
      "Key tools — Mind Mandala, Mandala Alignment and Awareness Lotus",
      "Design system — calm and consistent, built around emotional and personal growth",
      "Handoff — a smooth transition from web to mobile",
    ],
    steps: [
      { numeral: "I", title: "Redesign for mobile", text: "Transformed the platform's complex features into an intuitive mobile experience while keeping functionality and visual consistency.", ai: "" },
      { numeral: "II", title: "Design key tools", text: "Designed user-friendly interfaces for Mind Mandala and Awareness Lotus.", ai: "" },
      { numeral: "III", title: "Design system", text: "Built a scalable design system aligned with the app's focus on emotional and personal growth.", ai: "" },
      { numeral: "IV", title: "Build with developers", text: "Worked closely with the development team for a seamless move from web to mobile.", ai: "" },
      { numeral: "V", title: "Research & testing", text: "Gathered user feedback to refine designs and improve usability.", ai: "" },
    ],
    roleList: ["Lead UI/UX design", "Web-to-mobile redesign", "Design system", "Developer collaboration", "User research & testing"],
    team: ["Product managers", "Mobile developers", "BA & QA team", "Nova Solutions team"],
    deliverables: ["Component libraries", "High-fidelity designs"],
    outcome: ["Users responded positively, praising the improved UI and UX", "Available on the App Store and Google Play"],
    links: [],
    cover: { src: mindEngineering, alt: "Mind Engineers app — welcome and home screens" },
    gallery: [],
  },
  {
    slug: "infinity-day-planner",
    title: "Infinity Day Planner",
    client: "Enterprise workforce platform",
    credit: "codeLantic (Pvt) Ltd",
    industry: "Enterprise · Operations",
    categories: ["Web", "Mobile"],
    year: "2024–2025",
    platforms: "Web, mobile-responsive, mobile app & admin",
    role: "UI/UX Team Lead, at codeLantic",
    nda: true,
    summary: "An enterprise planning platform for managing in-house and outsourced staff — on web and mobile.",
    overview:
      "Infinity Day Planner (IDP) is an enterprise-level staff planning platform that handles both in-house and outsourced employee operations — staff onboarding, customer details, contracts, work orders, schedules and work-hour allocation. At codeLantic I led the UI/UX across web, mobile-responsive, mobile and admin.",
    challenge:
      "Enterprise teams juggle staff, clients, contracts, work orders and hours. The product had to make all of it clear, on any screen.",
    breakdown: [
      "People — onboarding for in-house and outsourced staff",
      "Work — contracts, work orders and schedules",
      "Insight — clients, invoices and planned vs completed hours",
      "Platforms — web, mobile and admin from one design system",
    ],
    steps: [
      { numeral: "I", title: "Lead", text: "Led the design team and set priorities with the wider project team.", ai: "" },
      { numeral: "II", title: "System", text: "Created the design system shared by web, mobile and admin.", ai: "" },
      { numeral: "III", title: "Design", text: "Designed dashboards and operational flows for both web and mobile.", ai: "" },
      { numeral: "IV", title: "Prototype & QA", text: "Prototyped key journeys and checked the build against the designs.", ai: "" },
    ],
    roleList: ["Team leadership", "Design system", "UI/UX design", "Prototyping & QA"],
    team: [],
    deliverables: [],
    outcome: [],
    links: [],
    cover: { src: infinityDayPlanner, alt: "Infinity Day Planner dashboard with work allocation chart" },
    gallery: [],
  },
  {
    slug: "codequest-learning-platform",
    title: "CodeQuest Gamified Learning",
    client: "CodeQuest",
    credit: "",
    industry: "Education",
    categories: ["Web", "Brand"],
    year: "2023–2024",
    platforms: "Website & admin",
    role: "Lead designer — brand to UI",
    nda: false,
    summary: "A playful platform that teaches programming languages through courses, games and tournaments.",
    overview:
      "CodeQuest is a gamified education website that makes learning programming languages fun — with courses, tournaments and a blog. I led the project from branding and user flows to the design system, final UI and the admin side.",
    challenge: "Make learning to code feel like play, not a classroom — while staying easy to navigate.",
    breakdown: [
      "Brand — a bright, playful identity and characters",
      "Learning — courses and progress",
      "Play — tournaments and challenges",
      "Admin — managing courses, users and content",
    ],
    steps: [
      { numeral: "I", title: "Brand", text: "Created the brand direction: bold colour, gaming energy and friendly characters.", ai: "" },
      { numeral: "II", title: "User flows", text: "Mapped flows for learners and for the admin side.", ai: "" },
      { numeral: "III", title: "Design system & UI", text: "Built the design system and designed the website screens.", ai: "" },
      { numeral: "IV", title: "Prototype & QA", text: "Prototyped and checked the build against the designs.", ai: "" },
    ],
    roleList: ["Team leadership", "Branding", "User flows", "Design system", "UI/UX design", "Prototyping & QA"],
    team: [],
    deliverables: [],
    outcome: [],
    links: [],
    cover: { src: codequest, alt: "CodeQuest homepage — Play & Learn Languages" },
    gallery: [],
  },
  {
    slug: "growth-habits-app",
    title: "Personal Growth & Habits App",
    client: "Gatehouse — own product",
    credit: "Gatehouse",
    industry: "Wellbeing · Own product",
    categories: ["Mobile"],
    year: "2026",
    platforms: "Mobile app",
    role: "Founder — research, product, UX & UI",
    nda: false,
    status: "In research",
    summary: "My own product: helping people build small habits, be honest about pressure and reach goals together.",
    overview:
      "An ongoing product of my own, designed to help people improve their small daily habits, collaborate with others and keep moving towards their goals. Every part — research, product thinking, UX and UI — is done by me. It is currently in the research phase.",
    challenge:
      "Habits are easier to keep when you're honest about how you feel. The product starts with a private check-in and builds habits and support around it.",
    breakdown: [
      "Check-ins — a private “How are you, really?” with a pressure level",
      "Habits — small daily habits, tracked over 30 days",
      "Circles — share with people you trust, only when you choose",
      "Weekly reflection — a summary of check-ins, habits and mood every Sunday",
    ],
    steps: [
      { numeral: "I", title: "Research", text: "Researching user needs and validating the concept — the current phase.", ai: "" },
      { numeral: "II", title: "Break down", text: "Defined the four core parts: check-ins, habits, circles and weekly reflection.", ai: "" },
      { numeral: "III", title: "Concept design", text: "Early UI concepts: calm, warm and private by default.", ai: "" },
    ],
    roleList: ["Product strategy", "User research", "UX & UI design"],
    team: [],
    deliverables: [],
    outcome: ["Status: in research (2026)"],
    links: [],
    cover: { src: growthApp, alt: "Habit and check-in app concept screens" },
    gallery: [],
  },
  {
    slug: "vesant-website-redesign",
    title: "Vesant.ai Website Redesign",
    client: "Vesant.ai",
    credit: "",
    industry: "RegTech · AI",
    categories: ["Web"],
    year: "2026",
    platforms: "Website",
    role: "Web redesign",
    nda: false,
    summary: "A website redesign for an AI-powered risk intelligence and compliance platform.",
    overview:
      "Vesant.ai is a risk intelligence and compliance platform for gaming, crypto, fintech and payments companies. I redesigned its website to present a complex, enterprise-grade product with clarity and trust.",
    challenge: "",
    breakdown: [],
    steps: [],
    roleList: ["Web redesign", "Visual direction"],
    team: [],
    deliverables: [],
    outcome: [],
    links: [{ label: "Visit vesant.ai", href: "https://vesant.ai/" }],
    cover: { src: null, art: "network", alt: "Vesant.ai website redesign" },
    gallery: [],
  },
];

// Extra screens shown on the Work page (no case study).
export const ARCHIVE = [{ src: syntax, caption: "AI job-description generator — web app" }];

export function getProject(slug) {
  return PROJECTS.find((p) => p.slug === slug);
}
