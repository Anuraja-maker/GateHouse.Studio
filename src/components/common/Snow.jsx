import { useEffect, useRef } from "react";

// Seasonal snowfall over the whole page (one canvas, one draw loop).
//  • Flakes that land on the top edge of an element marked `data-snow` stay there and build a soft pile.
//  • Sweep the mouse through a pile: the snow is pushed off and gathers into a snowball under the cursor.
//    Move on and the snowball drops and rolls away.
//  • A "snow-shake" window event (sent by the hero when the gate replays) knocks the snow off tiles.
// Only between SEASON_START and SEASON_END; never blocks clicks; pauses when the tab is hidden;
// off for people who prefer reduced motion.

const SEASON_START = { month: 12, day: 1 };
const SEASON_END = { month: 1, day: 7 };
const COL = 4; // px per pile column
const MAX_PILE = 16; // px, tallest a pile can get
const BRUSH = 34; // px, radius of the mouse sweep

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
    const BONE = "#F5F3EF";
    let w = 0;
    let h = 0;
    let flakes = [];
    let frame = 0;
    let last = performance.now();
    let surfaces = []; // { el, rect (viewport), heights: Float32Array, shakeable }
    let ball = null; // { x, y, r, vx, vy, held, life }
    const loose = []; // snow knocked off a pile, falling as clumps
    const mouse = { x: -999, y: -999, px: -999, py: -999, vx: 0, active: false, moved: 0 };

    const make = (y) => ({
      x: Math.random() * w,
      y: y ?? Math.random() * h,
      r: 0.6 + Math.random() * 1.9,
      vy: 18 + Math.random() * 32,
      drift: 8 + Math.random() * 16,
      phase: Math.random() * Math.PI * 2,
      a: 0.35 + Math.random() * 0.5,
    });

    // Find every element that can hold snow, keeping existing piles when the element is the same.
    const collect = () => {
      const els = [...document.querySelectorAll("[data-snow]")];
      surfaces = els.map((el) => {
        const old = surfaces.find((s) => s.el === el);
        const rect = el.getBoundingClientRect();
        const cols = Math.max(1, Math.ceil(rect.width / COL));
        let heights = old?.heights;
        if (!heights || heights.length !== cols) heights = new Float32Array(cols);
        return { el, rect, heights, shakeable: el.dataset.snow === "shake" };
      });
    };
    const updateRects = () => surfaces.forEach((s) => (s.rect = s.el.getBoundingClientRect()));

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round(Math.min(110, (w * h) / 16000));
      flakes = Array.from({ length: count }, () => make());
      collect();
    };

    // Add snow to a pile with a soft spread to neighbouring columns.
    const deposit = (s, col, amount) => {
      for (let k = -2; k <= 2; k++) {
        const i = col + k;
        if (i < 0 || i >= s.heights.length) continue;
        const fall = amount * (1 - Math.abs(k) * 0.3);
        s.heights[i] = Math.min(MAX_PILE, s.heights[i] + fall);
      }
    };

    // Let piles settle a little so they look like rounded drifts, not spikes.
    const smooth = (s) => {
      const hgt = s.heights;
      for (let i = 1; i < hgt.length - 1; i++) {
        const avg = (hgt[i - 1] + hgt[i + 1]) / 2;
        if (hgt[i] > avg + 1.5) {
          const move = (hgt[i] - avg) * 0.25;
          hgt[i] -= move;
          hgt[i - 1] += move / 2;
          hgt[i + 1] += move / 2;
        }
      }
      // snow tapers off at the very edges
      if (hgt.length > 2) {
        hgt[0] *= 0.5;
        hgt[hgt.length - 1] *= 0.5;
      }
    };

    // Mouse sweep: remove snow near the cursor and grow the snowball.
    const sweep = () => {
      if (!mouse.active) return;
      const speed = Math.hypot(mouse.x - mouse.px, mouse.y - mouse.py);
      let gathered = 0;
      for (const s of surfaces) {
        const top = s.rect.top;
        if (mouse.y < top - MAX_PILE - BRUSH || mouse.y > top + BRUSH) continue;
        const c0 = Math.max(0, Math.floor((mouse.x - BRUSH - s.rect.left) / COL));
        const c1 = Math.min(s.heights.length - 1, Math.ceil((mouse.x + BRUSH - s.rect.left) / COL));
        for (let i = c0; i <= c1; i++) {
          const cx = s.rect.left + i * COL;
          const d = Math.hypot(cx - mouse.x, top - s.heights[i] / 2 - mouse.y);
          if (d < BRUSH && s.heights[i] > 0.2) {
            const take = s.heights[i] * Math.min(1, 0.25 + speed * 0.04);
            s.heights[i] -= take;
            gathered += take;
          }
        }
      }
      if (gathered > 0.5) {
        if (!ball || !ball.held) ball = { x: mouse.x, y: mouse.y, r: 5, vx: 0, vy: 0, held: true, life: 1 };
        ball.r = Math.min(30, Math.sqrt(ball.r * ball.r + gathered * 2.2));
      }
    };

    const onMove = (e) => {
      mouse.vx = e.clientX - mouse.x;
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
      mouse.moved = performance.now();
    };
    const onLeave = () => {
      mouse.active = false;
      mouse.x = mouse.y = -999;
    };
    const onShake = () => {
      for (const s of surfaces) {
        if (!s.shakeable) continue;
        s.heights.forEach((v, i) => {
          if (v > 1.5 && i % 3 === 0) {
            loose.push({ x: s.rect.left + i * COL, y: s.rect.top - v, r: 1 + v * 0.25, vy: 20 + Math.random() * 40, vx: (Math.random() - 0.5) * 30 });
          }
        });
        s.heights.fill(0);
      }
    };

    let rectTimer = 0;
    const tick = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      rectTimer += dt;
      if (rectTimer > 0.25) {
        rectTimer = 0;
        collect();
      } else updateRects();

      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = BONE;

      // falling flakes, landing on piles
      for (const f of flakes) {
        f.phase += dt * 0.8;
        const prevY = f.y;
        f.y += f.vy * dt;
        f.x += Math.sin(f.phase) * f.drift * dt;
        let landed = false;
        for (const s of surfaces) {
          const r = s.rect;
          if (f.x < r.left || f.x > r.right || r.top < 0 || r.top > h) continue;
          const col = Math.floor((f.x - r.left) / COL);
          const surfaceY = r.top - s.heights[col];
          if (prevY <= surfaceY && f.y >= surfaceY) {
            deposit(s, col, f.r * 2.4);
            landed = true;
            break;
          }
        }
        if (landed || f.y > h + 4) Object.assign(f, make(-4));
        if (f.x > w + 4) f.x = -4;
        if (f.x < -4) f.x = w + 4;
        ctx.globalAlpha = f.a;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fill();
      }

      sweep();

      // draw piles as soft rounded drifts
      ctx.globalAlpha = 0.92;
      for (const s of surfaces) {
        smooth(s);
        const r = s.rect;
        if (r.bottom < -20 || r.top > h + 20) continue;
        const hgt = s.heights;
        ctx.beginPath();
        ctx.moveTo(r.left, r.top + 0.5);
        for (let i = 0; i < hgt.length; i++) {
          const x = Math.min(r.right, r.left + i * COL);
          ctx.lineTo(x, r.top + 0.5 - hgt[i]);
        }
        ctx.lineTo(r.right, r.top + 0.5);
        ctx.closePath();
        ctx.fill();
      }

      // knocked-off snow
      ctx.globalAlpha = 0.85;
      for (let i = loose.length - 1; i >= 0; i--) {
        const c = loose[i];
        c.vy += 420 * dt;
        c.x += c.vx * dt;
        c.y += c.vy * dt;
        if (c.y > h + 10) loose.splice(i, 1);
        else {
          ctx.beginPath();
          ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // snowball: follows the cursor while you sweep, then drops and rolls away
      if (ball) {
        if (ball.held) {
          ball.x += (mouse.x - ball.x) * 0.35;
          ball.y += (mouse.y + ball.r * 0.6 - ball.y) * 0.35;
          const still = now - mouse.moved > 350;
          const away = !surfaces.some((s) => mouse.y > s.rect.top - MAX_PILE - BRUSH * 1.6 && mouse.y < s.rect.top + BRUSH * 1.6);
          if (!mouse.active || away || still) {
            ball.held = false;
            ball.vx = Math.max(-500, Math.min(500, mouse.vx * 25)) || (Math.random() - 0.5) * 120;
            ball.vy = -60;
          }
        } else {
          ball.vy += 900 * dt;
          ball.vx *= 0.995;
          ball.x += ball.vx * dt;
          ball.y += ball.vy * dt;
          if (ball.y > h + ball.r * 2) ball = null;
        }
        if (ball) {
          const g = ctx.createRadialGradient(ball.x - ball.r * 0.35, ball.y - ball.r * 0.35, ball.r * 0.2, ball.x, ball.y, ball.r);
          g.addColorStop(0, "#FFFFFF");
          g.addColorStop(1, "#D9D6CF");
          ctx.globalAlpha = 1;
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(ball.x, ball.y, ball.r, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = BONE;
        }
      }

      mouse.px = mouse.x;
      mouse.py = mouse.y;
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
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    window.addEventListener("blur", onLeave);
    window.addEventListener("snow-shake", onShake);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("blur", onLeave);
      window.removeEventListener("snow-shake", onShake);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 z-50" />;
}
