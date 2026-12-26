import { useEffect, useRef, useState } from "react";
import SectionLink from "../common/SectionLink.jsx";
import heroImage from "../../assets/images/hero-photo.webp";

// To change the hero picture, replace src/assets/images/hero-photo.webp (wide, orange-lit photo, ~1700px+).

// Content tiles placed on the grid. Desktop = 8×3, mobile = 4×3.
const TILES = [
  { n: "01", title: ["Brand", "identity"], tone: "bone", desk: "md:col-start-2 md:row-start-1", mob: "col-start-2 row-start-1" },
  { n: "02", title: ["Custom", "websites"], tone: "orange", desk: "md:col-start-4 md:row-start-3", mob: "col-start-1 row-start-3" },
  { n: "03", title: ["Brand", "Guardian"], tone: "bone", desk: "md:col-start-7 md:row-start-2", mob: "col-start-4 row-start-2" },
];
const BLUR = [3, 9, 18]; // plain cells with frosted glass
const ORDER = [5, 18, 11, 2, 15, 8, 20, 0, 13, 6, 17, 3, 10, 19, 7, 14, 1, 12, 4, 16, 9]; // shutter opening order

const STRIP = [
  ["4+", " years"],
  ["50+", " projects"],
  ["", "Fintech · Luxury · AI"],
  ["", "Clients worldwide"],
];

function Crosses({ cols, className }) {
  const points = [];
  for (let r = 1; r < 3; r++) for (let c = 1; c < cols; c++) points.push([r, c]);
  return (
    <div className={`pointer-events-none absolute inset-0 ${className}`} aria-hidden="true">
      {points.map(([r, c]) => (
        <span key={`${r}-${c}`} className="cross" style={{ left: `calc(${(c / cols) * 100}% - 4px)`, top: `calc(${(r / 3) * 100}% - 4px)` }} />
      ))}
    </div>
  );
}

const REPLAY_EVERY = 9000; // ms between gate replays

export default function Hero() {
  // The gate opens on load, then closes and re-opens every few seconds while the hero is on screen.
  const gridRef = useRef(null);
  const [cycle, setCycle] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let visible = true;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting), { threshold: 0.35 });
    if (gridRef.current) io.observe(gridRef.current);
    const timer = setInterval(() => {
      if (visible && !document.hidden) {
        window.dispatchEvent(new Event("snow-shake")); // knock the snow off the tiles as the gate closes
        setCycle((c) => c + 1);
      }
    }, REPLAY_EVERY);
    return () => {
      clearInterval(timer);
      io.disconnect();
    };
  }, []);

  const cellAnim = cycle === 0 ? "gate-cell" : "gate-cell-replay";
  const tileAnim = cycle === 0 ? "gate-tile" : "gate-tile-replay";

  return (
    <section aria-labelledby="hero-title">
      <div className="wrap pb-20 pt-16 text-center md:pb-24 md:pt-24">
        <p className="eyebrow fade-in" style={{ "--delay": "0s" }}>
          Brand · Web · UI/UX — AI-powered creative studio
        </p>
        <h1 id="hero-title" className="mx-auto mt-6 max-w-6xl font-display text-[clamp(2.9rem,7vw,8rem)] font-semibold leading-[1] tracking-[-0.04em]">
          <span className="rise" style={{ "--i": 0 }}>
            <span>We build brands</span>
          </span>
          <span className="rise" style={{ "--i": 1 }}>
            <span>
              people <span className="text-orange">trust.</span>
            </span>
          </span>
        </h1>
        <p className="fade-in mx-auto mt-7 max-w-xl text-lg leading-relaxed text-ash" style={{ "--delay": "0.55s" }}>
          Brand identities, custom websites and the monthly care that keeps them strong — designed, built and guarded by Hiran Anuraja.
        </p>
      </div>

      {/* The gate grid */}
      <div
        ref={gridRef}
        data-snow=""
        className="relative grid grid-flow-dense grid-cols-4 border-y border-line bg-cover bg-center md:grid-cols-8"
        style={{ backgroundImage: `url(${heroImage})`, backgroundPosition: "center 45%" }}
      >
        {TILES.map((t, i) => (
          <SectionLink
            key={`${t.n}-${cycle}`}
            section="services"
            data-snow="shake"
            className={`${tileAnim} group relative z-20 flex aspect-square flex-col justify-end p-3 no-underline transition-colors duration-500 sm:p-5 ${t.mob} ${t.desk} ${
              t.tone === "orange" ? "bg-orange text-black" : "bg-bone text-black"
            } hover:bg-black hover:text-bone`}
            style={{ "--t": i }}
          >
            <span aria-hidden="true" className="absolute right-3 top-2 text-2xl font-light transition-transform duration-500 group-hover:rotate-45 group-hover:text-orange sm:right-4 sm:top-3">
              +
            </span>
            <span className="font-mono text-[10px] tracking-[0.12em] sm:text-[11px]">{t.n}</span>
            <span className="mt-1 font-display text-[13px] font-semibold leading-tight tracking-tight sm:text-lg lg:text-xl">{t.title[0]}
              <br />
              {t.title[1]}
            </span>
          </SectionLink>
        ))}
        {ORDER.map((d, i) => (
          <div
            key={`${i}-${cycle}`}
            aria-hidden="true"
            className={`${cellAnim} relative aspect-square border-b border-r border-line ${i >= 9 ? "max-md:hidden" : ""} ${
              BLUR.includes(i) ? "backdrop-blur-xl" : ""
            }`}
            style={{ "--d": d }}
          />
        ))}
        <Crosses cols={8} className="max-md:hidden" />
        <Crosses cols={4} className="md:hidden" />
      </div>

      <div className="wrap flex justify-between gap-4 py-5 font-mono text-[11px] uppercase tracking-[0.2em] text-ash">
        {STRIP.map(([n, l], i) => (
          <span key={l} className={i > 1 ? "max-md:hidden" : ""}>
            {n && <span className="text-orange">{n}</span>}
            {l}
          </span>
        ))}
      </div>
    </section>
  );
}
