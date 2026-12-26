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
const MAX_PILE = 84; // px, tallest a drift can get (scaled down on narrow surfaces)
const BRUSH = 40; // px, radius of the mouse sweep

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
        const cols = Math.max(1, Math.ceil(rect.width / COL)) + 1;
        if (old && old.heights.length === cols) return { ...old, rect };
        const max = Math.max(12, Math.min(MAX_PILE, rect.width * 0.058));
        // rolling-hill profile: a few slow waves with random phases (0.35 – 1)
        const waves = [0, 1, 2].map((k) => ({ f: (k + 1.3) * (0.6 + Math.random() * 0.8), p: Math.random() * 6.28, a: 1 / (k + 1) }));
        const raw = new Float32Array(cols);
        for (let i = 0; i < cols; i++) {
          const t = i / cols;
          let v = 0;
          for (const wv of waves) v += Math.sin(t * Math.PI * 2 * wv.f + wv.p) * wv.a;
          raw[i] = v;
        }
        let lo = Infinity;
        let hi = -Infinity;
        raw.forEach((v) => {
          lo = Math.min(lo, v);
          hi = Math.max(hi, v);
        });
        const profile = new Float32Array(cols);
        for (let i = 0; i < cols; i++) {
          const norm = (raw[i] - lo) / (hi - lo || 1); // 0 = deepest dip, 1 = highest hill
          const edge = Math.min(1, Math.min(i, cols - 1 - i) / 12); // round off near the ends
          profile[i] = (0.42 + 0.58 * norm) * (0.6 + 0.4 * edge);
        }
        const heights = new Float32Array(cols);
        for (let i = 0; i < cols; i++) heights[i] = max * 0.7 * profile[i];
        return { el, rect, heights, profile, max, shakeable: el.dataset.snow === "shake" };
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

    // Add snow to a drift: a wide, soft spread shaped by the drift's hill profile.
    const deposit = (s, col, amount) => {
      const R = 14;
      for (let k = -R; k <= R; k++) {
        const i = col + k;
        if (i < 0 || i >= s.heights.length) continue;
        const wgt = Math.exp(-(k * k) / (2 * (R / 2.2) ** 2));
        const cap = s.max * s.profile[i];
        const room = Math.max(0, 1 - s.heights[i] / cap); // slows down near the top, so peaks round off instead of flattening
        s.heights[i] += amount * wgt * 0.5 * s.profile[i] * room;
      }
    };

    // Gentle settling: snow spreads a little to its neighbours each frame, so slopes stay curved.
    const smooth = (s) => {
      const hgt = s.heights;
      const n = hgt.length;
      const next = new Float32Array(n);
      for (let i = 0; i < n; i++) {
        const l = hgt[i > 0 ? i - 1 : i];
        const r = hgt[i < n - 1 ? i + 1 : i];
        next[i] = hgt[i] + 0.12 * (l + r - 2 * hgt[i]);
      }
      hgt.set(next);
    };

    // Display shape: a wide blur of the heights (no straight ramps or flat tops),
    // with round, puffy ends like a drift sitting on a box.
    const shapeFor = (s, width) => {
      const hgt = s.heights;
      const n = hgt.length;
      const R = 10;
      const sigma = R / 2;
      if (!s.kernel) {
        s.kernel = [];
        let sum = 0;
        for (let k = -R; k <= R; k++) {
          const v = Math.exp(-(k * k) / (2 * sigma * sigma));
          s.kernel.push(v);
          sum += v;
        }
        s.kernel = s.kernel.map((v) => v / sum);
      }
      const out = s.display && s.display.length === n ? s.display : (s.display = new Float32Array(n));
      for (let i = 0; i < n; i++) {
        let v = 0;
        for (let k = -R; k <= R; k++) {
          const j = Math.min(n - 1, Math.max(0, i + k));
          v += hgt[j] * s.kernel[k + R];
        }
        out[i] = v;
      }
      // round ends: a quarter-ellipse over the last stretch at each side
      const step = width / (n - 1);
      for (let i = 0; i < n; i++) {
        const dEdge = Math.min(i, n - 1 - i) * step;
        const E = Math.max(12, Math.min(48, out[i] * 1.1));
        if (dEdge < E) {
          const t = 1 - dEdge / E;
          out[i] *= Math.sqrt(Math.max(0, 1 - t * t));
        }
      }
      return out;
    };

    // Fine grain so the snow looks like snow, not a flat white shape.
    const grain = document.createElement("canvas");
    grain.width = grain.height = 160;
    const g2 = grain.getContext("2d");
    g2.fillStyle = "#EEEDEA";
    g2.fillRect(0, 0, 160, 160);
    for (let i = 0; i < 4200; i++) {
      const v = Math.random();
      g2.fillStyle = v > 0.5 ? `rgba(255,255,255,${0.35 + v * 0.4})` : `rgba(150,148,142,${0.08 + v * 0.18})`;
      g2.fillRect(Math.random() * 160, Math.random() * 160, 1, 1);
    }
    const grainPattern = ctx.createPattern(grain, "repeat");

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
      if (gathered > 0.8) {
        if (!ball || !ball.held) ball = { x: mouse.x, y: mouse.y, r: 5, vx: 0, vy: 0, held: true, life: 1 };
        ball.r = Math.min(38, Math.sqrt(ball.r * ball.r + gathered * 0.9));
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

      // draw drifts: one smooth curve, round puffy ends that overhang the edge a little, grain and soft shading
      for (const s of surfaces) {
        smooth(s);
        const r = s.rect;
        if (r.bottom < -100 || r.top > h + 100) continue;
        const d = shapeFor(s, r.width);
        const n = d.length;
        const over = Math.min(8, s.max * 0.12); // overhang past each edge
        const X = (i) => r.left - over + (i / (n - 1)) * (r.width + over * 2);
        const Y = (i) => r.top + 2 - d[i];

        ctx.beginPath();
        ctx.moveTo(X(0), r.top + 4);
        ctx.lineTo(X(0), Y(0));
        for (let i = 1; i < n - 1; i++) {
          const mx = (X(i) + X(i + 1)) / 2;
          const my = (Y(i) + Y(i + 1)) / 2;
          ctx.quadraticCurveTo(X(i), Y(i), mx, my);
        }
        ctx.lineTo(X(n - 1), Y(n - 1));
        ctx.lineTo(X(n - 1), r.top + 4);
        // soft, slightly wavy underside just inside the element
        for (let x = r.right + over; x >= r.left - over; x -= 20) {
          ctx.lineTo(x, r.top + 3 + Math.sin(x * 0.04 + r.left) * 1.8);
        }
        ctx.closePath();

        ctx.globalAlpha = 1;
        ctx.fillStyle = grainPattern;
        ctx.fill();
        // shading: a touch of shadow low down and on the far sides of the hills
        const shade = ctx.createLinearGradient(0, r.top - s.max, 0, r.top + 4);
        shade.addColorStop(0, "rgba(255,255,255,0.25)");
        shade.addColorStop(0.7, "rgba(255,255,255,0)");
        shade.addColorStop(1, "rgba(60,58,54,0.18)");
        ctx.fillStyle = shade;
        ctx.fill();
        ctx.fillStyle = BONE;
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
