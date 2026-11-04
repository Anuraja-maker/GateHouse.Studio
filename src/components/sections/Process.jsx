import SectionHeading from "../common/SectionHeading.jsx";
import { PROCESS } from "../../data/process.js";

export default function Process() {
  return (
    <section id="process" aria-labelledby="process-title" className="dot-grid border-b-4 border-black py-12">
      <div className="mx-auto max-w-6xl px-5">
        <div className="bg-white">
          <SectionHeading
            id="process-title"
            numeral="IV"
            eyebrow="The Gatehouse method"
            title="Five gates from problem to protected brand."
            intro="AI-accelerated. Human-judged. Brand-guarded."
          />
        </div>
        <ol className="swipe-row sm:grid-cols-5 sm:gap-0 sm:border-2 sm:border-black sm:bg-white">
          {PROCESS.map((step, i) => (
            <li key={step.title} className={`flex flex-col border-2 border-black bg-white p-5 sm:border-0 ${i > 0 ? "sm:border-l-2" : ""}`}>
              <span className="font-display text-3xl font-bold">{step.numeral}</span>
              <h3 className="mt-3 text-lg font-bold uppercase tracking-wide">{step.title}</h3>
              <p className="mt-2 text-sm">{step.text}</p>
              <p className="mt-auto pt-4 text-xs italic">
                <span className="not-italic font-mono font-bold uppercase tracking-widest">AI › </span>
                {step.ai}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
