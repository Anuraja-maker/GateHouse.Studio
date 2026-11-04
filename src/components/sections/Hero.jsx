import Button from "../common/Button.jsx";
import Art from "../common/Art.jsx";
import { whatsappLink, FREE_CALL_MESSAGE } from "../../services/contactService.js";
import { STUDIO } from "../../utils/constants.js";

const STRIP = ["4+ years", "50+ projects", "Fintech", "Enterprise", "Web & mobile", "Worldwide"];

export default function Hero() {
  return (
    <section aria-labelledby="hero-title" className="border-b-4 border-black">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-10 md:py-14 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-7">
          <p className="mb-5 font-mono text-xs uppercase tracking-[0.25em]">
            <span className="font-bold">I ·</span> UI/UX, Web & Brand Studio · Est. {STUDIO.foundedRoman}
          </p>
          <h1 id="hero-title" className="font-display text-4xl font-bold leading-[1.08] sm:text-5xl lg:text-6xl">
            Complex problems in. Clear, on-brand products out.
          </h1>
          <p className="mt-6 max-w-xl text-lg">
            Gatehouse is the studio of <strong>Hiran Anuraja</strong>, UI/UX engineer and Brand Guardian. I break hard
            problems into simple parts, then design, build and protect the experience your customers see — on web,
            apps and AI.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button variant="solid" href={whatsappLink(FREE_CALL_MESSAGE)}>
              Book a free 20-min call
            </Button>
            <Button variant="outline" to="/work">
              See the work →
            </Button>
          </div>
          <ul className="mt-10 flex flex-wrap gap-x-4 gap-y-2 font-mono text-xs uppercase tracking-widest" aria-label="Highlights">
            {STRIP.map((s, i) => (
              <li key={s} className="flex items-center gap-4">
                {i > 0 && <span aria-hidden="true">/</span>}
                {s}
              </li>
            ))}
          </ul>
        </div>

        <div className="hidden md:block lg:col-span-5">
          <div className="invert-block relative border-2 border-black bg-black text-white shadow-hard-lg">
            <Art variant="arch" inverted className="block aspect-[4/3] w-full" />
            <div className="border-t-2 border-white px-4 py-3 font-mono text-[11px] uppercase tracking-widest">
              Discover · Break down · Design · Build · Guard
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
