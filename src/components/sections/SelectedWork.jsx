import Button from "../common/Button.jsx";
import SectionHeading from "../common/SectionHeading.jsx";
import ProjectCard from "../work/ProjectCard.jsx";
import NdaNotice from "../work/NdaNotice.jsx";
import { PROJECTS } from "../../data/projects.js";

export default function SelectedWork() {
  const featured = PROJECTS.filter((p) => p.featured).slice(0, 3);
  return (
    <section id="work" aria-labelledby="work-title" className="border-b-4 border-black py-12">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading id="work-title" numeral="III" eyebrow="Selected work" title="Problems solved, start to end.">
          <Button variant="outline" to="/work" className="self-start md:self-auto">
            View all work →
          </Button>
        </SectionHeading>
        <div className="swipe-row sm:grid-cols-3">
          {featured.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
        <NdaNotice compact />
      </div>
    </section>
  );
}
