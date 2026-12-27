import Button from "../common/Button.jsx";
import useGoTo from "../../hooks/useGoTo.js";
import { SERVICES } from "../../data/services.js";
import { whatsappLink, FREE_CALL_MESSAGE } from "../../services/contactService.js";

// The main service. Everything else on the site is secondary to this section.
const FACES = [
  "Logo & identity",
  "Brand book",
  "Website",
  "Mobile & web app design",
  "Social media posts",
  "Brand videos",
  "Stationery & print",
  "Monthly content & editing",
];

const STAGES = [
  {
    label: "Stage 1",
    title: "Build the brand",
    service: SERVICES.find((s) => s.id === "brand-ecosystem"),
    points: ["Discovery at your office or online", "Vision, mission and brand strategy", "Brand book and logo", "Website, app designs and social kit"],
  },
  {
    label: "Stage 2",
    title: "Guard the brand",
    service: SERVICES.find((s) => s.id === "brand-guardian"),
    points: ["Monthly content plan", "Social posts and videos designed", "Editing and scheduling support", "Every asset checked, AI-made ones too"],
  },
];

export default function BrandEcosystem() {
  const goTo = useGoTo();

  return (
    <section id="brand" aria-labelledby="brand-title" className="border-t border-line py-20 md:py-28">
      <div className="wrap">
        <p className="reveal eyebrow mb-5">
          <span className="text-ash">01 / </span>The main service
        </p>

        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* the promise */}
          <div className="lg:col-span-7">
            <h2 id="brand-title" className="reveal font-display text-[clamp(2.6rem,6vw,6.5rem)] font-semibold leading-[0.98] tracking-[-0.04em]" style={{ "--i": 1 }}>
              One face for your <span className="text-orange">whole</span> business.
            </h2>
            <p className="reveal mt-8 max-w-2xl text-lg leading-relaxed text-ash 2xl:text-xl" style={{ "--i": 2 }}>
              <span className="text-bone">I don't design one logo and leave.</span> I learn your business, build your entire brand,
              then guard it every month. Logo, brand book, website, apps and social media: every place people meet you, speaking with one voice.
            </p>
            <p className="reveal mt-5 max-w-2xl leading-relaxed text-ash" style={{ "--i": 3 }}>
              New business or full rebrand. You might have a team, or you might not. My job is to bring every face of your business into a single alignment.
            </p>
            <div className="reveal mt-9 flex flex-wrap gap-3" style={{ "--i": 4 }}>
              <Button arrow onClick={() => goTo("contact", { service: "Full Brand Ecosystem" })}>
                Discuss my brand
              </Button>
              <Button variant="outline" href={whatsappLink(FREE_CALL_MESSAGE)}>
                Book a free call
              </Button>
            </div>
          </div>

          {/* every face we cover */}
          <div className="lg:col-span-5">
            <p className="reveal label mb-4">Every face we cover</p>
            <ul className="grid grid-cols-2 border-l border-t border-line">
              {FACES.map((f, i) => (
                <li
                  key={f}
                  className="reveal group flex min-h-[6.5rem] flex-col justify-between border-b border-r border-line p-4 transition-colors duration-500 hover:bg-orange hover:text-black md:min-h-[7.5rem] md:p-5"
                  style={{ "--i": i % 4 }}
                >
                  <span className="font-mono text-[10px] text-ash transition-colors group-hover:text-black">{String(i + 1).padStart(2, "0")}</span>
                  <span className="font-display text-base font-semibold leading-tight tracking-tight md:text-lg">{f}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* two stages */}
        <div className="mt-16 grid gap-px border border-line bg-line md:grid-cols-2">
          {STAGES.map((st, i) => (
            <div key={st.title} className="reveal flex flex-col bg-black p-7 md:p-10" style={{ "--i": i }}>
              <div className="flex items-baseline justify-between gap-4">
                <span className="label">{st.label}</span>
                <span className="label">{st.service.duration}</span>
              </div>
              <h3 className="mt-5 font-display text-3xl font-semibold tracking-tight md:text-4xl">{st.title}</h3>
              <ul className="mt-6 space-y-2 text-ash">
                {st.points.map((p) => (
                  <li key={p} className="flex gap-3">
                    <span aria-hidden="true" className="mt-[0.6em] h-[3px] w-3 shrink-0 rounded-full bg-orange" />
                    {p}
                  </li>
                ))}
              </ul>
              <div className="mt-auto flex flex-col items-start gap-5 pt-10 sm:flex-row sm:items-end sm:justify-between">
                <span className="font-display text-2xl font-semibold tracking-tight md:text-3xl">{st.service.price}</span>
                <Button variant="outline" arrow className="whitespace-nowrap" onClick={() => goTo("contact", { service: st.service.name })}>
                  {st.service.cta}
                </Button>
              </div>
            </div>
          ))}
        </div>

        <p className="reveal mt-6 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.16em] text-ash">
          <span aria-hidden="true" className="inline-block h-2 w-2 rounded-full bg-orange" />
          Your concept, vision and mission stay confidential. I work under NDA.
        </p>
      </div>
    </section>
  );
}
