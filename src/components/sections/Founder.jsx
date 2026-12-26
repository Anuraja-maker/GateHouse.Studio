import { STUDIO, CONTACT } from "../../utils/constants.js";
import portrait from "../../assets/images/hiran-portrait.webp";
import ArrowUpRight from "../common/ArrowUpRight.jsx";

// To change the portrait, replace src/assets/images/hiran-portrait.webp.
const PORTRAIT = { src: portrait, alt: "Portrait of Hiran Anuraja, founder of Gatehouse" };

const FACTS = [
  ["4+ years", "50+ projects across banking, fintech, enterprise, fitness, gaming and wellbeing"],
  ["Lead roles", "Lead designer at Epic Lanka, UI/UX team lead at codeLantic, UI/UX engineer at BotCalm"],
  ["Teacher", "UI/UX lecturer and mentor"],
  ["Designs & codes", "Angular, React · BSc (Hons) IT, Interactive Media, SLIIT"],
];

export default function Founder() {
  return (
    <section aria-labelledby="founder-title" className="py-20 md:py-28">
      <div className="wrap grid items-center gap-12 md:grid-cols-12 md:gap-16">
        <figure className="reveal group relative md:col-span-5">
          <div className="relative aspect-[4/5] overflow-hidden bg-coal">
            <img
              src={PORTRAIT.src}
              alt={PORTRAIT.alt}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover grayscale transition-all duration-[1.2s] group-hover:scale-[1.03] group-hover:grayscale-0"
              style={{ objectPosition: "center 30%" }}
            />
            <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1 bg-orange" />
          </div>
          <figcaption className="label mt-3">{STUDIO.founderRole}</figcaption>
        </figure>
        <div className="md:col-span-7">
          <p className="reveal eyebrow mb-5">
            <span className="text-ash">04 / </span>Who's at the gate
          </p>
          <h2 id="founder-title" className="reveal h-section" style={{ "--i": 1 }}>
            {STUDIO.founder}
          </h2>
          <p className="reveal mt-4 font-display text-3xl font-semibold leading-[1.05] tracking-[-0.03em] text-ash md:text-5xl" style={{ "--i": 2 }}>
            Problem solver.
            <br />
            <span className="text-orange">System thinker.</span>
          </p>
          <p className="reveal mt-6 max-w-xl text-xl leading-relaxed text-bone/90" style={{ "--i": 3 }}>
            I see the whole system before I touch a single screen: how people, product and brand connect. Then I break the messy
            problem into its parts and find the clearest solution, fast. Gatehouse brings that thinking, plus premium craft, to
            founders and brands around the world.
          </p>
          <dl className="mt-10 grid gap-x-8 sm:grid-cols-2">
            {FACTS.map(([k, v], i) => (
              <div key={k} className="reveal border-t border-line py-4" style={{ "--i": i }}>
                <dt className="label">{k}</dt>
                <dd className="mt-1 text-sm text-bone/85">{v}</dd>
              </div>
            ))}
          </dl>
          <a href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer" className="reveal link-line mt-8 inline-block font-mono text-xs uppercase tracking-[0.2em]">
            LinkedIn profile <ArrowUpRight />
          </a>
        </div>
      </div>
    </section>
  );
}
