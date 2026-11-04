import Button from "../common/Button.jsx";
import { whatsappLink } from "../../services/contactService.js";
import softSkills from "../../assets/images/talk-soft-skills.webp";
import presenting from "../../assets/images/talk-presenting.webp";
import designReview from "../../assets/images/talk-design-review.webp";
import workshop from "../../assets/images/talk-workshop.webp";

// Photos from sessions Hiran has led. Edit captions here.
const PHOTOS = [
  { src: softSkills, alt: "Hiran presenting a session on designer soft skills", caption: "Soft skills for designers: listening, storytelling, feedback", big: true },
  { src: presenting, alt: "Hiran presenting a UI/UX session to a room", caption: "Leading a UI/UX session" },
  { src: designReview, alt: "Hiran walking an audience through a product design on screen", caption: "Walking through real product work" },
  { src: workshop, alt: "Students with laptops during a hands-on design session", caption: "Hands-on, laptops open" },
];

const TOPICS = ["UI/UX lectures & guest sessions", "Real project walkthroughs", "Soft skills for designers"];

export default function Talks() {
  return (
    <section id="talks" aria-labelledby="talks-title" className="border-b-4 border-black py-12">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.25em]">
            <span className="font-bold">VI ·</span> Beyond the screen
          </p>
          <h2 id="talks-title" className="font-display text-3xl font-bold md:text-4xl">
            Teaching & mentoring.
          </h2>
          <p className="mt-4">
            Good design grows when it's shared. Alongside client work I lecture UI/UX and lead sessions for students and design
            teams — from walking through real product work to the soft skills every designer needs.
          </p>
          <ul className="mt-5 space-y-2">
            {TOPICS.map((t) => (
              <li key={t} className="border-l-4 border-black pl-3 text-sm font-bold">{t}</li>
            ))}
          </ul>
          <Button
            variant="outline"
            href={whatsappLink("Hi Hiran, I'd like to invite you to run a UI/UX session for our team/students. Details: ")}
            className="mt-6"
          >
            Invite me to speak
          </Button>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:col-span-8">
          {PHOTOS.map((p) => (
            <figure key={p.caption}>
              <div className="aspect-square overflow-hidden border-2 border-black shadow-hard">
                <img src={p.src} alt={p.alt} loading="lazy" decoding="async" className="h-full w-full object-cover" style={p.big ? { objectPosition: "center 30%" } : undefined} />
              </div>
              <figcaption className="mt-2 font-mono text-[10px] uppercase tracking-widest">{p.caption}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
