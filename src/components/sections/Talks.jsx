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
    <section id="talks" aria-labelledby="talks-title" className="border-t border-line py-24 md:py-32">
      <div className="wrap grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="reveal eyebrow mb-5">
            <span className="text-ash">05 — </span>Beyond the screen
          </p>
          <h2 id="talks-title" className="reveal h-section" style={{ "--i": 1 }}>
            Teaching & mentoring.
          </h2>
          <p className="reveal mt-6 leading-relaxed text-ash" style={{ "--i": 2 }}>
            Good design grows when it's shared. Alongside client work I lecture UI/UX and lead sessions for students and design
            teams — from walking through real product work to the soft skills every designer needs.
          </p>
          <ul className="reveal mt-8 border-t border-line" style={{ "--i": 3 }}>
            {TOPICS.map((t) => (
              <li key={t} className="border-b border-line py-3 text-sm text-bone/85">
                {t}
              </li>
            ))}
          </ul>
          <Button
            variant="outline"
            href={whatsappLink("Hi Hiran, I'd like to invite you to run a UI/UX session for our team/students. Details: ")}
            className="reveal mt-8"
            arrow
          >
            Invite me to speak
          </Button>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:col-span-8">
          {PHOTOS.map((p, i) => (
            <figure key={p.caption} className="reveal group" style={{ "--i": i }}>
              <div className="aspect-square overflow-hidden bg-coal">
                <img
                  src={p.src}
                  alt={p.alt}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover grayscale transition-all duration-[1.2s] group-hover:scale-[1.04] group-hover:grayscale-0"
                  style={p.big ? { objectPosition: "center 30%" } : undefined}
                />
              </div>
              <figcaption className="label mt-3">{p.caption}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
