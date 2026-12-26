import { useEffect, useRef } from "react";

// Seasonal snowfall over the whole page (canvas, one draw loop).
// - Only between SEASON_START and SEASON_END (month/day), so it switches itself off after the holidays.
// - Never blocks clicks (pointer-events: none), pauses when the tab is hidden,
//   and stays off for visitors who prefer reduced motion.
const SEASON_START = { month: 12, day: 1 };
const SEASON_END = { month: 1, day: 7 };

function inSeason(d = new Date()) {
  const m = d.getMonth() + 1;
  const day = d.getDate();
  if (m === SEASON_START.month) return day >= SEASON_START.day;
  if (m === SEASON_END.month) return day <= SEASON_END.day;
  return false;
}

export default function Snow() {
  const ref = useRef(null);

  useEffect(() => {
    if (!inSeason() || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    let w = 0;
    let h = 0;
    let flakes = [];
    let frame = 0;
    let last = performance.now();

    const make = (y) => ({
      x: Math.random() * w,
      y: y ?? Math.random() * h,
      r: 0.6 + Math.random() * 1.9, // radius
      vy: 18 + Math.random() * 32, // fall speed, px/s
      drift: 8 + Math.random() * 16, // sideways sway
      phase: Math.random() * Math.PI * 2,
      a: 0.35 + Math.random() * 0.5, // opacity
    });

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round(Math.min(110, (w * h) / 16000)); // light density, fewer on phones
      flakes = Array.from({ length: count }, () => make());
    };

    const tick = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = "#F5F3EF";
      for (const f of flakes) {
        f.phase += dt * 0.8;
        f.y += f.vy * dt;
        f.x += Math.sin(f.phase) * f.drift * dt;
        if (f.y > h + 4) Object.assign(f, make(-4));
        if (f.x > w + 4) f.x = -4;
        if (f.x < -4) f.x = w + 4;
        ctx.globalAlpha = f.a;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fill();
      }
      frame = requestAnimationFrame(tick);
    };

    const onVisibility = () => {
      cancelAnimationFrame(frame);
      if (!document.hidden) {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      }
    };

    resize();
    frame = requestAnimationFrame(tick);
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 z-50 mix-blend-screen" />;
}
