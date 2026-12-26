import { useState } from "react";
import ProjectCard from "../../components/work/ProjectCard.jsx";
import NdaNotice from "../../components/work/NdaNotice.jsx";
import Button from "../../components/common/Button.jsx";
import { PROJECTS, CATEGORIES, ARCHIVE } from "../../data/projects.js";
import ImageSlot from "../../components/common/ImageSlot.jsx";
import { whatsappLink, FREE_CALL_MESSAGE } from "../../services/contactService.js";

export default function Work() {
  const [filter, setFilter] = useState("All");
  const shown = filter === "All" ? PROJECTS : PROJECTS.filter((p) => p.categories.includes(filter));

  return (
    <>
      <section className="wrap pb-16 pt-20 md:pb-20 md:pt-28">
        <p className="eyebrow fade-in" style={{ "--delay": "0s" }}>
          <span className="text-ash">Work — </span>Case studies
        </p>
        <h1 className="mt-6 max-w-4xl font-display text-[clamp(2.8rem,7vw,6rem)] font-semibold leading-[1] tracking-[-0.04em]">
          <span className="rise" style={{ "--i": 0 }}>
            <span>How problems get</span>
          </span>
          <span className="rise" style={{ "--i": 1 }}>
            <span>
              solved <span className="text-orange">here.</span>
            </span>
          </span>
        </h1>
        <p className="fade-in mt-7 max-w-2xl text-lg leading-relaxed text-ash" style={{ "--delay": "0.5s" }}>
          Each project shows the full path — from the first question to the final build — with credit to the company that owns the
          work.
        </p>
      </section>

      <section className="wrap pb-24" aria-label="Projects">
        <NdaNotice />

        <div className="mt-12 flex flex-wrap gap-2" role="group" aria-label="Filter projects">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={filter === c}
              onClick={() => setFilter(c)}
              className={`h-10 rounded-md border px-4 font-mono text-[11px] font-bold uppercase tracking-[0.14em] transition-colors ${
                filter === c ? "border-bone bg-bone text-black" : "border-line text-bone hover:border-bone"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="mt-10 grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((p, i) => (
            <ProjectCard key={p.slug} project={p} index={i} />
          ))}
        </div>

        <section aria-labelledby="archive-title" className="mt-24 border-t border-line pt-10">
          <h2 id="archive-title" className="eyebrow mb-8">
            More from the archive
          </h2>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {ARCHIVE.map((a) => (
              <figure key={a.caption} className="reveal group">
                <ImageSlot src={a.src} alt={a.caption} zoom />
                <figcaption className="label mt-3">{a.caption}</figcaption>
              </figure>
            ))}
            <div className="reveal flex aspect-[3/2] flex-col justify-between border border-line p-6">
              <p className="label">Under NDA</p>
              <div>
                <p className="font-display text-6xl font-semibold tracking-tight">
                  50<span className="text-orange">+</span>
                </p>
                <p className="mt-2 text-sm text-ash">projects delivered for banks, startups and enterprises — most can't be published.</p>
              </div>
            </div>
          </div>
        </section>

        <div className="reveal mt-24 flex flex-col items-start justify-between gap-6 border-t border-line pt-10 md:flex-row md:items-center">
          <p className="font-display text-3xl font-semibold tracking-tight md:text-4xl">Have a problem worth solving?</p>
          <Button variant="solid" href={whatsappLink(FREE_CALL_MESSAGE)} arrow>
            Book a free 20-min call
          </Button>
        </div>
      </section>
    </>
  );
}
