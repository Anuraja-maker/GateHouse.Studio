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
      <section className="border-b-4 border-black">
        <div className="mx-auto max-w-6xl px-5 py-12">
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.25em]">
            <span className="font-bold">Work ·</span> Case studies
          </p>
          <h1 className="font-display text-4xl font-bold md:text-5xl">How problems get solved here.</h1>
          <p className="mt-4 max-w-2xl text-lg">
            Each project shows the full path — from the first question to the final build — with credit to the company
            that owns the work. Click any project to open its preview.
          </p>
        </div>
      </section>

      <section className="py-10" aria-label="Projects">
        <div className="mx-auto max-w-6xl px-5">
          <NdaNotice />

          <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Filter projects">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                type="button"
                aria-pressed={filter === c}
                onClick={() => setFilter(c)}
                className={`border-2 border-black px-4 py-1.5 font-mono text-xs font-bold uppercase tracking-widest ${
                  filter === c ? "bg-black text-white" : "bg-white text-black hover:bg-black hover:text-white"
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {shown.map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>

          <section aria-labelledby="archive-title" className="mt-14">
            <h2 id="archive-title" className="mb-4 font-mono text-xs font-bold uppercase tracking-[0.25em]">More from the archive</h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {ARCHIVE.map((a) => (
                <figure key={a.caption}>
                  <ImageSlot src={a.src} alt={a.caption} />
                  <figcaption className="mt-2 font-mono text-[11px] uppercase tracking-widest">{a.caption}</figcaption>
                </figure>
              ))}
              <div className="invert-block flex aspect-[3/2] flex-col justify-between border-2 border-black bg-black p-6 text-white">
                <p className="font-mono text-xs uppercase tracking-widest">Under NDA</p>
                <div>
                  <p className="font-display text-6xl font-bold">50+</p>
                  <p className="mt-2 text-sm">projects delivered for banks, startups and enterprises — most can't be published.</p>
                </div>
              </div>
            </div>
          </section>

          <div className="mt-12 flex flex-col items-start justify-between gap-4 border-2 border-black p-6 shadow-hard md:flex-row md:items-center">
            <p className="font-display text-2xl font-bold">Have a problem worth solving?</p>
            <Button variant="solid" href={whatsappLink(FREE_CALL_MESSAGE)}>
              Book a free 20-min call
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
