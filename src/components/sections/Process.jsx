import SectionHeading from "../common/SectionHeading.jsx";
import { PROCESS } from "../../data/process.js";

// The bone (light) section of the home page — the 30% that gives the black room to breathe.
// Each step sits inside an arch, the shape of the Gatehouse mark. Hover or focus fills the
// arch black and reveals the AI note; on touch screens the note is always visible.
export default function Process() {
  return (
    <section id="process" aria-labelledby="process-title" className="bg-bone py-20 text-black md:py-28">
      <div className="wrap">
        <SectionHeading
          id="process-title"
          numeral="02"
          eyebrow="How it works"
          title="From your idea to a guarded brand."
          intro="Five gates. Nothing is designed until I understand your business."
          light
        />
        <ol className="swipe-row sm:grid-cols-2 sm:gap-5 lg:grid-cols-5">
          {PROCESS.map((step, i) => (
            <li key={step.title} className="reveal" style={{ "--i": i }}>
              <div
                tabIndex={0}
                className="group relative flex h-[26rem] flex-col justify-start overflow-hidden rounded-t-full border border-line-dark px-6 pb-7 pt-40 outline-none transition-colors duration-500 hover:border-black hover:bg-black focus-visible:border-black focus-visible:bg-black lg:h-[28rem]"
              >
                {/* lintel — the orange bar from the logo, lights up on hover */}
                <span
                  aria-hidden="true"
                  className="absolute left-1/2 top-10 h-[3px] w-10 -translate-x-1/2 rounded-full bg-black/15 transition-all duration-500 group-hover:w-14 group-hover:bg-orange group-focus-visible:w-14 group-focus-visible:bg-orange"
                />
                <span className="font-mono text-xs text-stone transition-colors duration-500 group-hover:text-orange group-focus-visible:text-orange">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight transition-colors duration-500 group-hover:text-bone group-focus-visible:text-bone">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-stone transition-colors duration-500 group-hover:text-ash group-focus-visible:text-ash">
                  {step.text}
                </p>
                <p className="mt-4 text-xs leading-relaxed text-stone transition-all duration-500 group-hover:text-ash group-focus-visible:text-ash [@media(hover:hover)]:max-h-0 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover:max-h-24 [@media(hover:hover)]:group-hover:opacity-100 [@media(hover:hover)]:group-focus-visible:max-h-24 [@media(hover:hover)]:group-focus-visible:opacity-100">
                  <span className="font-mono uppercase tracking-[0.16em] text-black transition-colors duration-500 group-hover:text-bone group-focus-visible:text-bone">AI: </span>
                  {step.ai}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
