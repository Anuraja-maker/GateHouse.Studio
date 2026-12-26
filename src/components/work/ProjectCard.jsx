import { Link } from "react-router-dom";
import ImageSlot from "../common/ImageSlot.jsx";
import ArrowUpRight from "../common/ArrowUpRight.jsx";

export default function ProjectCard({ project, ratio = "aspect-[4/3]", index = 0 }) {
  return (
    <article className="reveal group relative flex flex-col" style={{ "--i": index % 3 }}>
      <div className="relative">
        <ImageSlot
          src={project.cover.src}
          alt={project.cover.alt}
          art={project.cover.art}
          position={project.cardPosition}
          ratio={ratio}
          zoom
          label="Screenshot coming soon"
        />
        <div className="absolute left-3 top-3 flex gap-1">
          {project.nda && <span className="rounded-sm bg-black/80 px-2 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-bone backdrop-blur">NDA</span>}
          {project.status && <span className="rounded-sm bg-black/80 px-2 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-bone backdrop-blur">{project.status}</span>}
        </div>
        <span
          aria-hidden="true"
          className="absolute bottom-3 right-3 grid h-11 w-11 translate-y-2 place-items-center rounded-full bg-orange text-black opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100"
        >
          <ArrowUpRight className="h-4 w-4" />
        </span>
      </div>
      <div className="flex flex-1 flex-col pt-5">
        <p className="label">
          {project.industry} · {project.year}
        </p>
        <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight">
          {/* Stretched link: the whole card is clickable */}
          <Link to={`/work/${project.slug}`} className="text-bone no-underline after:absolute after:inset-0 group-hover:text-orange">
            {project.title}
          </Link>
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-ash">{project.summary}</p>
        <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-1 pt-4 font-mono text-[10px] uppercase tracking-[0.16em] text-ash">
          {project.categories.map((c) => (
            <span key={c}>{c}</span>
          ))}
          {project.credit && project.credit !== "Gatehouse" && <span className="ml-auto">© {project.credit}</span>}
        </div>
      </div>
    </article>
  );
}
