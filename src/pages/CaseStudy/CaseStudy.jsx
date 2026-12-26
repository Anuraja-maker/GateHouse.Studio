import { Link, useParams } from "react-router-dom";
import ImageSlot from "../../components/common/ImageSlot.jsx";
import Button from "../../components/common/Button.jsx";
import NotFound from "../NotFound/NotFound.jsx";
import { PROJECTS, getProject } from "../../data/projects.js";
import { whatsappLink, FREE_CALL_MESSAGE } from "../../services/contactService.js";

function Block({ n, title, children }) {
  return (
    <section className="reveal border-t border-line py-14" aria-label={title}>
      <div className="grid gap-6 md:grid-cols-12">
        <h2 className="md:col-span-4">
          <span className="block eyebrow">{n}</span>
          <span className="mt-3 block font-display text-3xl font-semibold leading-[1.05] tracking-tight md:text-4xl">{title}</span>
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
    <dl className="border-t border-line">
      {rows.map(([k, v]) => (
        <div key={k} className="grid grid-cols-3 gap-2 border-b border-line py-3">
          <dt className="label">{k}</dt>
          <dd className="col-span-2 text-sm text-bone/85">{v}</dd>
        </div>
      ))}
    </dl>
  );
}

function List({ title, items }) {
  if (!items?.length) return null;
  return (
    <div>
      <h3 className="label mb-3">{title}</h3>
      <ul className="space-y-1.5 text-sm text-bone/85">
        {items.map((i) => (
          <li key={i}>{i}</li>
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
    <article className="wrap">
      <nav aria-label="Breadcrumb" className="pt-10 font-mono text-[11px] uppercase tracking-[0.2em] text-ash">
        <Link to="/" className="link-line text-ash hover:text-bone">Home</Link> / <Link to="/work" className="link-line text-ash hover:text-bone">Work</Link> /{" "}
        <span aria-current="page" className="font-bold text-bone">{project.title}</span>
      </nav>

      <header className="grid gap-10 py-12 md:grid-cols-12 md:items-end">
        <div className="md:col-span-7">
          <p className="flex flex-wrap items-center gap-2 eyebrow">
            {project.industry} · {project.categories.join(" / ")} · {project.year}
            {project.nda && <span className="rounded-sm bg-orange px-2 py-0.5 tracking-widest text-black">NDA</span>}
            {project.status && <span className="rounded-sm border border-line px-2 py-0.5 tracking-widest text-bone">{project.status}</span>}
          </p>
          <h1 className="mt-5 font-display text-5xl font-semibold leading-[1] tracking-[-0.04em] md:text-7xl">{project.title}</h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ash">{project.summary}</p>
          {project.links.length > 0 && (
            <div className="mt-5 flex flex-wrap gap-3">
              {project.links.map((l) => (
                <Button key={l.href} variant="solid" href={l.href} arrow>{l.label}</Button>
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
        className=""
        eager
      />
      {project.credit && project.credit !== "Gatehouse" && (
        <p className="label mt-3">
          © All rights reserved by {project.credit}. Shown with credit for portfolio purposes.
        </p>
      )}

      {project.nda && (
        <p className="mt-8 border-l-2 border-orange pl-4 text-sm text-ash">
          <span className="text-bone">Under NDA.</span> This page shares only public-level details. Ask for a private walkthrough to see more.
        </p>
      )}

      <div className="mt-12">
        <Block n={num()} title="Overview">
          <p className="text-xl leading-relaxed text-bone/90">{project.overview}</p>
          {project.challenge && (
            <p className="mt-6 border-l-2 border-orange pl-4 leading-relaxed text-ash">
              <span className="mb-1 block font-mono text-[11px] uppercase tracking-[0.2em] text-orange">The challenge</span>
              {project.challenge}
            </p>
          )}
        </Block>

        {project.breakdown.length > 0 && (
          <Block n={num()} title="Breaking it down">
            <p className="mb-6 text-ash">Before designing anything, the problem was split into its parts:</p>
            <ol className="grid gap-px bg-line sm:grid-cols-2">
              {project.breakdown.map((b, i) => (
                <li key={b} className="bg-black p-6">
                  <span className="block font-mono text-xs text-orange">{String(i + 1).padStart(2, "0")}</span>
                  <p className="mt-3 text-bone/85">{b}</p>
                </li>
              ))}
            </ol>
          </Block>
        )}

        {project.steps.length > 0 && (
          <Block n={num()} title="Start to end">
            <ol className="border-l border-line">
              {project.steps.map((s) => (
                <li key={s.title} className="relative pb-10 pl-8 last:pb-0">
                  <span className="absolute -left-[5px] top-2 h-[9px] w-[9px] rounded-full bg-orange" aria-hidden="true" />
                  <h3 className="font-display text-xl font-semibold tracking-tight">
                    <span className="font-mono text-xs font-normal text-ash">{s.numeral} — </span>{s.title}
                  </h3>
                  <p className="mt-2 leading-relaxed text-ash">{s.text}</p>
                  {s.ai && (
                    <p className="mt-3 inline-block border border-line px-3 py-2 text-sm text-bone/85">
                      <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-orange">AI — </span>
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
            <div className="border border-line bg-coal p-6 md:p-8">
              <p className="text-lg leading-relaxed">
                AI was used in {aiSteps.length} of {project.steps.length} stages ({aiSteps.map((s) => s.title).join(", ")}) to move faster
                and explore more options. Every output was reviewed, edited and approved by a human designer.
              </p>
              <p className="mt-4 font-mono text-xs uppercase tracking-widest text-ash">AI-accelerated · Human-judged · Brand-guarded</p>
            </div>
          </Block>
        )}

        {(project.roleList.length > 0 || project.team.length > 0 || project.deliverables.length > 0) && (
          <Block n={num()} title="Role, team & deliverables">
            <div className="grid gap-8 sm:grid-cols-3">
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
                  <figcaption className="mt-2 font-mono text-xs uppercase tracking-widest text-ash">{g.caption}</figcaption>
                </figure>
              ))}
            </div>
          </Block>
        )}

        {project.outcome.length > 0 && (
          <Block n={num()} title="Result">
            <ul className="space-y-2">
              {project.outcome.map((o) => (
                <li key={o} className="border-l-2 border-orange pl-4 text-lg">{o}</li>
              ))}
            </ul>
          </Block>
        )}

        {project.nda && (
          <div className="py-8">
            <Button variant="solid" arrow href={whatsappLink(`Hi Hiran, I'd like a private walkthrough of the ${project.title} project.`)}>
              Request a private walkthrough
            </Button>
          </div>
        )}
      </div>

      <nav aria-label="More projects" className="mt-10 grid border-y border-line sm:grid-cols-2">
        <Link to={`/work/${prev.slug}`} className="group py-8 no-underline transition-colors hover:bg-coal sm:px-5">
          <span className="label">← Previous</span>
          <span className="mt-2 block font-display text-2xl font-semibold tracking-tight text-bone group-hover:text-orange">{prev.title}</span>
        </Link>
        <Link to={`/work/${next.slug}`} className="group border-t border-line py-8 text-right no-underline transition-colors hover:bg-coal sm:border-l sm:border-t-0 sm:px-5">
          <span className="label">Next →</span>
          <span className="mt-2 block font-display text-2xl font-semibold tracking-tight text-bone group-hover:text-orange">{next.title}</span>
        </Link>
      </nav>

      <div className="my-24 flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
        <p className="font-display text-3xl font-semibold tracking-tight md:text-5xl">Facing a similar <span className="text-orange">problem?</span></p>
        <div className="flex flex-wrap gap-3">
          <Button variant="solid" href={whatsappLink(FREE_CALL_MESSAGE)} arrow>Book a free 20-min call</Button>
          <Button variant="outline" to="/work">All work</Button>
        </div>
      </div>
    </article>
  );
}
