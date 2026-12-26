import { FAQ } from "../../data/faq.js";

// Native <details> accordion: works without JavaScript and is fully readable by search and AI crawlers.
export default function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="border-t border-line py-20 md:py-28">
      <div className="wrap grid gap-12 md:grid-cols-12">
        <div className="md:col-span-4">
          <p className="reveal eyebrow mb-5">
            <span className="text-ash">06 / </span>Questions
          </p>
          <h2 id="faq-title" className="reveal h-section" style={{ "--i": 1 }}>
            Straight answers.
          </h2>
        </div>
        <div className="border-t border-line md:col-span-8">
          {FAQ.map((f, i) => (
            <details key={f.q} className="reveal group border-b border-line" style={{ "--i": i % 4 }}>
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 [&::-webkit-details-marker]:hidden">
                <h3 className="font-display text-lg font-medium tracking-tight transition-colors group-hover:text-orange md:text-xl">{f.q}</h3>
                <span
                  aria-hidden="true"
                  className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-line text-lg transition-all duration-500 group-open:rotate-45 group-open:border-orange group-open:bg-orange group-open:text-black"
                >
                  +
                </span>
              </summary>
              <p className="max-w-2xl pb-6 pr-12 leading-relaxed text-ash">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
