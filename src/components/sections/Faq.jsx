import { FAQ } from "../../data/faq.js";

// Native <details> accordion: works without JavaScript and is fully readable by search and AI crawlers.
export default function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="border-b-4 border-black py-12">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 md:grid-cols-12">
        <div className="md:col-span-4">
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.25em]">
            <span className="font-bold">VII ·</span> Questions
          </p>
          <h2 id="faq-title" className="font-display text-3xl font-bold md:text-4xl">
            Straight answers.
          </h2>
        </div>
        <div className="border-t-2 border-black md:col-span-8">
          {FAQ.map((f) => (
            <details key={f.q} className="group border-b-2 border-black">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-bold hover:underline [&::-webkit-details-marker]:hidden">
                <h3 className="text-base md:text-lg">{f.q}</h3>
                <span aria-hidden="true" className="font-mono text-xl transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="pb-5 pr-8">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
