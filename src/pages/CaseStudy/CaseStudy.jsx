import { Link, useParams } from "react-router-dom";
import ImageSlot from "../../components/common/ImageSlot.jsx";
import Button from "../../components/common/Button.jsx";
import NotFound from "../NotFound/NotFound.jsx";
import { PROJECTS, getProject } from "../../data/projects.js";
import { whatsappLink, FREE_CALL_MESSAGE } from "../../services/contactService.js";

const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII"];

function Block({ n, title, children }) {
  return (
    <section className="border-t-4 border-black py-10" aria-label={title}>
      <div className="grid gap-6 md:grid-cols-12">
        <h2 className="md:col-span-4">
          <span className="block font-mono text-xs uppercase tracking-[0.25em]">{n}</span>
          <span className="mt-2 block font-display text-2xl font-bold md:text-3xl">{title}</span>
        </h2>
        <div className="md:col-span-8">{children}</div>
      </div>
    </section>
  );
}

function Meta({ project }) {
  const rows = [
    ["Client", project.client],
    project.credit && ["Rights", `All rights reserved by ${project.credit}`],
    ["My role", project.role],
    ["Year", project.year],
    ["Platform", project.platforms],
  ].filter(Boolean);
  return (
    <dl className="border-2 border-black bg-white shadow-hard">
      {rows.map(([k, v], i) => (
        <div key={k} className={`grid grid-cols-3 gap-2 p-3 ${i ? "border-t-2 border-black" : ""}`}>
          <dt className="font-mono text-[11px] font-bold uppercase tracking-widest">{k}</dt>
          <dd className="col-span-2 text-sm">{v}</dd>
        </div>
      ))}
    </dl>
  );
}

function List({ title, items }) {
  if (!items?.length) return null;
  return (
    <div>
      <h3 className="mb-2 font-mono text-xs font-bold uppercase tracking-widest">{title}</h3>
      <ul className="space-y-1 text-sm">
        {items.map((i) => (
          <li key={i}>▪ {i}</li>
        ))}
      </ul>
    </div>
  );
}

export default function CaseStudy() {
  const { slug } = useParams();
  const project = getProject(slug);
  if (!project) return <NotFound />;

  const index = PROJECTS.indexOf(project);
  const next = PROJECTS[(index + 1) % PROJECTS.length];
  const prev = PROJECTS[(index - 1 + PROJECTS.length) % PROJECTS.length];
  const aiSteps = project.steps.filter((s) => s.ai);
  let n = 0;
  const num = () => String(++n).padStart(2, "0");

  return (
    <article className="mx-auto max-w-6xl px-5">
      <nav aria-label="Breadcrumb" className="pt-8 font-mono text-xs uppercase tracking-widest">
        <Link to="/" className="hover:underline">Home</Link> / <Link to="/work" className="hover:underline">Work</Link> /{" "}
        <span aria-current="page" className="font-bold">{project.title}</span>
      </nav>

      <header className="grid gap-8 py-8 md:grid-cols-12 md:items-end">
        <div className="md:col-span-7">
          <p className="flex flex-wrap items-center gap-2 font-mono text-xs uppercase tracking-[0.25em]">
            {project.industry} · {project.categories.join(" / ")} · {project.year}
            {project.nda && <span className="bg-black px-2 py-0.5 tracking-widest text-white">NDA</span>}
            {project.status && <span className="border-2 border-black px-2 py-0.5 tracking-widest">{project.status}</span>}
          </p>
          <h1 className="mt-3 font-display text-4xl font-bold leading-tight md:text-5xl">{project.title}</h1>
          <p className="mt-4 text-lg">{project.summary}</p>
          {project.links.length > 0 && (
            <div className="mt-5 flex flex-wrap gap-3">
              {project.links.map((l) => (
                <Button key={l.href} variant="solid" href={l.href}>{l.label} ↗</Button>
              ))}
            </div>
          )}
        </div>
        <div className="md:col-span-5">
          <Meta project={project} />
        </div>
      </header>

      <ImageSlot
        src={project.cover.src}
        alt={project.cover.alt}
        art={project.cover.art}
        ratio={project.cover.src ? "" : "aspect-[16/9]"}
        label="Screenshot coming soon"
        className="shadow-hard-lg"
        eager
      />
      {project.credit && project.credit !== "Gatehouse" && (
        <p className="mt-3 font-mono text-[11px] uppercase tracking-widest">
          © All rights reserved by {project.credit}. Shown with credit for portfolio purposes.
        </p>
      )}

      {project.nda && (
        <p className="mt-8 border-2 border-dashed border-black p-4 text-sm">
          <strong>Under NDA.</strong> This page shares only public-level details. Ask for a private walkthrough to see more.
        </p>
      )}

      <div className="mt-12">
        <Block n={num()} title="Overview">
          <p className="text-lg">{project.overview}</p>
          {project.challenge && (
            <p className="mt-4 border-l-4 border-black pl-4">
              <span className="font-mono text-xs font-bold uppercase tracking-widest">The challenge › </span>
              {project.challenge}
            </p>
          )}
        </Block>

        {project.breakdown.length > 0 && (
          <Block n={num()} title="Breaking it down">
            <p className="mb-4">Before designing anything, the problem was split into its parts:</p>
            <ol className="grid gap-3 sm:grid-cols-2">
              {project.breakdown.map((b, i) => (
                <li key={b} className="border-2 border-black p-4">
                  <span className="font-display font-bold">{ROMAN[i]}</span>
                  <p className="mt-1 text-sm">{b}</p>
                </li>
              ))}
            </ol>
          </Block>
        )}

        {project.steps.length > 0 && (
          <Block n={num()} title="Start to end">
            <ol className="border-l-4 border-black">
              {project.steps.map((s) => (
                <li key={s.title} className="relative pb-6 pl-6 last:pb-0">
                  <span className="absolute -left-[10px] top-1 h-4 w-4 border-2 border-black bg-white" aria-hidden="true" />
                  <h3 className="font-bold uppercase tracking-wide">
                    <span className="font-display">{s.numeral}</span> · {s.title}
                  </h3>
                  <p className="mt-1">{s.text}</p>
                  {s.ai && (
                    <p className="mt-2 inline-block border-2 border-dashed border-black px-3 py-1.5 text-sm">
                      <span className="font-mono text-xs font-bold uppercase tracking-widest">AI › </span>
                      {s.ai}
                    </p>
                  )}
                </li>
              ))}
            </ol>
          </Block>
        )}

        {aiSteps.length > 0 && (
          <Block n={num()} title="How AI helped">
            <div className="invert-block bg-black p-6 text-white">
              <p className="text-lg">
                AI was used in {aiSteps.length} of {project.steps.length} stages ({aiSteps.map((s) => s.title).join(", ")}) to move faster
                and explore more options. Every output was reviewed, edited and approved by a human designer.
              </p>
              <p className="mt-4 font-mono text-xs uppercase tracking-widest">AI-accelerated · Human-judged · Brand-guarded</p>
            </div>
          </Block>
        )}

        {(project.roleList.length > 0 || project.team.length > 0 || project.deliverables.length > 0) && (
          <Block n={num()} title="Role, team & deliverables">
            <div className="grid gap-6 border-2 border-black p-5 sm:grid-cols-3">
              <List title="My role" items={project.roleList} />
              <List title="Team" items={project.team} />
              <List title="Deliverables" items={project.deliverables} />
            </div>
          </Block>
        )}

        {project.gallery.length > 0 && (
          <Block n={num()} title="More screens">
            <div className="grid gap-6">
              {project.gallery.map((g) => (
                <figure key={g.caption}>
                  <ImageSlot src={g.src} alt={g.caption} ratio="" />
                  <figcaption className="mt-2 font-mono text-xs uppercase tracking-widest">{g.caption}</figcaption>
                </figure>
              ))}
            </div>
          </Block>
        )}

        {project.outcome.length > 0 && (
          <Block n={num()} title="Result">
            <ul className="space-y-2">
              {project.outcome.map((o) => (
                <li key={o} className="border-l-4 border-black pl-3 text-lg">{o}</li>
              ))}
            </ul>
          </Block>
        )}

        {project.nda && (
          <div className="border-t-4 border-black py-8">
            <Button variant="solid" href={whatsappLink(`Hi Hiran, I'd like a private walkthrough of the ${project.title} project.`)}>
              Request a private walkthrough
            </Button>
          </div>
        )}
      </div>

      <nav aria-label="More projects" className="mt-4 grid border-2 border-black sm:grid-cols-2">
        <Link to={`/work/${prev.slug}`} className="p-5 hover:bg-black hover:text-white">
          <span className="font-mono text-xs uppercase tracking-widest">← Previous</span>
          <span className="mt-1 block text-lg font-bold">{prev.title}</span>
        </Link>
        <Link to={`/work/${next.slug}`} className="border-t-2 border-black p-5 text-right hover:bg-black hover:text-white sm:border-l-2 sm:border-t-0">
          <span className="font-mono text-xs uppercase tracking-widest">Next →</span>
          <span className="mt-1 block text-lg font-bold">{next.title}</span>
        </Link>
      </nav>

      <div className="my-12 flex flex-col items-start justify-between gap-4 border-2 border-black p-6 shadow-hard md:flex-row md:items-center">
        <p className="font-display text-2xl font-bold">Facing a similar problem?</p>
        <div className="flex flex-wrap gap-3">
          <Button variant="solid" href={whatsappLink(FREE_CALL_MESSAGE)}>Book a free 20-min call</Button>
          <Button variant="outline" to="/work">All work</Button>
        </div>
      </div>
    </article>
  );
}
