import { Link } from "react-router-dom";
import ImageSlot from "../common/ImageSlot.jsx";

export default function ProjectCard({ project }) {
  return (
    <article className="group relative flex flex-col border-2 border-black bg-white shadow-hard transition-all hover:-translate-y-1 hover:shadow-hard-lg">
      <div className="relative">
        <ImageSlot
          src={project.cover.src}
          alt={project.cover.alt}
          art={project.cover.art}
          position={project.cardPosition}
          className="border-0 border-b-2"
          label="Screenshot coming soon"
        />
        <div className="absolute right-0 top-0 flex">
          {project.status && (
            <span className="bg-white px-2 py-1 font-mono text-[10px] font-bold uppercase tracking-widest text-black">{project.status}</span>
          )}
          {project.nda && (
            <span className="bg-black px-2 py-1 font-mono text-[10px] font-bold uppercase tracking-widest text-white">NDA</span>
          )}
        </div>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="font-mono text-[11px] uppercase tracking-widest">
          {project.industry} · {project.year}
        </p>
        <h3 className="mt-2 text-xl font-bold">
          {/* Stretched link: the whole card is clickable */}
          <Link to={`/work/${project.slug}`} className="after:absolute after:inset-0 group-hover:underline">
            {project.title}
          </Link>
        </h3>
        <p className="mt-2 text-sm">{project.summary}</p>
        <div className="mt-auto pt-4">
          {project.credit && project.credit !== "Gatehouse" && (
            <p className="mb-3 font-mono text-[10px] uppercase tracking-widest">© {project.credit}</p>
          )}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <ul className="flex flex-wrap gap-1">
              {project.categories.map((c) => (
                <li key={c} className="border border-black px-2 py-0.5 font-mono text-[10px] uppercase tracking-widest">
                  {c}
                </li>
              ))}
            </ul>
            <span className="font-mono text-xs font-bold uppercase tracking-widest" aria-hidden="true">
              View project →
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}
