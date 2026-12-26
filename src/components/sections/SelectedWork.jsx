import Button from "../common/Button.jsx";
import SectionHeading from "../common/SectionHeading.jsx";
import ProjectCard from "../work/ProjectCard.jsx";
import NdaNotice from "../work/NdaNotice.jsx";
import { PROJECTS } from "../../data/projects.js";

export default function SelectedWork() {
  const featured = PROJECTS.filter((p) => p.featured).slice(0, 3);
  return (
    <section id="work" aria-labelledby="work-title" className="border-t border-line py-20 md:py-28">
      <div className="wrap">
        <SectionHeading id="work-title" numeral="02" eyebrow="Selected work" title="Problems solved, start to end.">
          <Button variant="outline" to="/work" arrow>
            All work
          </Button>
        </SectionHeading>
        <div className="swipe-row sm:grid-cols-3 sm:gap-6 2xl:gap-8">
          {featured.map((p, i) => (
            <ProjectCard key={p.slug} project={p} index={i} ratio="aspect-[4/5]" />
          ))}
        </div>
        <NdaNotice compact />
      </div>
    </section>
  );
}
