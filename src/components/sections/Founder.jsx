import ImageSlot from "../common/ImageSlot.jsx";
import { STUDIO, CONTACT } from "../../utils/constants.js";
import portrait from "../../assets/images/hiran-portrait.webp";

// To change the portrait, replace src/assets/images/hiran-portrait.webp.
const PORTRAIT = { src: portrait, alt: "Portrait of Hiran Anuraja, founder of Gatehouse" };

const FACTS = [
  "4+ years · 50+ projects across banking, fintech, enterprise, fitness, gaming and wellbeing",
  "Lead designer at Epic Lanka, UI/UX team lead at codeLantic, UI/UX engineer at BotCalm",
  "UI/UX lecturer and mentor",
  "Designs and codes (Angular, React) · BSc (Hons) IT, Interactive Media — SLIIT",
];

export default function Founder() {
  return (
    <section aria-labelledby="founder-title" className="border-b-4 border-black py-12">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 md:grid-cols-12">
        <div className="w-44 md:col-span-3 md:w-auto">
          <ImageSlot src={PORTRAIT.src} alt={PORTRAIT.alt} art="arch" ratio="aspect-square" label="Your portrait" className="shadow-hard-lg" position="center 30%" />
        </div>
        <div className="md:col-span-9">
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.25em]">
            <span className="font-bold">V ·</span> Who's at the gate
          </p>
          <h2 id="founder-title" className="font-display text-3xl font-bold md:text-4xl">
            {STUDIO.founder}
          </h2>
          <p className="mt-1 font-mono text-xs uppercase tracking-widest">{STUDIO.founderRole}</p>
          <p className="mt-5 max-w-2xl text-lg">
            My strength is thinking deeply: taking a messy problem, breaking it into its parts and finding the clearest
            solution — fast. Gatehouse exists to bring that thinking, plus premium craft, to founders and brands around
            the world.
          </p>
          <ul className="mt-6 grid gap-2 sm:grid-cols-2">
            {FACTS.map((f) => (
              <li key={f} className="border-l-4 border-black pl-3 text-sm">
                {f}
              </li>
            ))}
          </ul>
          <a href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer" className="link-invert mt-6 inline-block font-mono text-xs font-bold uppercase tracking-widest">
            LinkedIn profile →
          </a>
        </div>
      </div>
    </section>
  );
}
