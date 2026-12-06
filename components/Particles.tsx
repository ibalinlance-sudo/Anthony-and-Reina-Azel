"use client";
import { useEffect } from "react";

// Soft floating particles behind the text of every light section (ivory / cream / white backgrounds).
// Sections over photos or dark panels are left alone. One canvas per light section, drawn only while it is on
// screen; nothing runs for visitors who ask for reduced motion.

const COLORS = ["210,102,47", "156,66,32", "52,64,111", "14,20,82", "224,160,123"]; // orange, rust, dusk, navy, peach
type Mote = { x: number; y: number; r: number; vx: number; vy: number; a: number; tw: number; c: string };

/** Relative luminance (0–1) of every rgb()/rgba() colour in a CSS value; null when there is none or it is see-through. */
function lum(css: string): number[] {
  const out: number[] = [];
  for (const m of css.matchAll(/rgba?\(([^)]+)\)/g)) {
    const [r, g, b, a = 1] = m[1].split(/[ ,/]+/).filter(Boolean).map(Number);
    if (a < 0.35) continue;
    out.push((0.2126 * r + 0.7152 * g + 0.0722 * b) / 255);
  }
  return out;
}

function isLight(el: HTMLElement) {
  const st = getComputedStyle(el);
  if (st.backgroundImage.includes("url(")) return false; // a photo behind it
  const all = [...lum(st.backgroundColor), ...lum(st.backgroundImage)];
  if (!all.length) return lum(getComputedStyle(document.body).backgroundColor).every((l) => l > 0.8); // shows the page
  return all.every((l) => l > 0.8);
}

function attach(section: HTMLElement) {
  if (section.querySelector(":scope > canvas.motes")) return () => {};
  const canvas = document.createElement("canvas");
  canvas.className = "motes";
  canvas.setAttribute("aria-hidden", "true");
  section.classList.add("has-motes");
  if (getComputedStyle(section).position === "static") section.style.position = "relative";
  section.prepend(canvas);
  const ctx = canvas.getContext("2d")!;
  let w = 0, h = 0, motes: Mote[] = [], raf = 0, on = false, last = 0;

  const size = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = section.clientWidth; h = section.clientHeight;
    canvas.width = w * dpr; canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.round(Math.min(70, Math.max(14, (w * h) / 16000)));
    motes = Array.from({ length: n }, () => ({
      x: Math.random() * w, y: Math.random() * h,
      r: 0.8 + Math.random() * 2.4,
      vx: (Math.random() - 0.5) * 0.12, vy: -(0.08 + Math.random() * 0.22),
      a: 0.18 + Math.random() * 0.4, tw: Math.random() * Math.PI * 2,
      c: COLORS[Math.floor(Math.random() * COLORS.length)],
    }));
  };
  const frame = (t: number) => {
    const dt = Math.min(48, t - (last || t)) / 16.7; last = t;
    ctx.clearRect(0, 0, w, h);
    for (const m of motes) {
      m.x += m.vx * dt; m.y += m.vy * dt; m.tw += 0.02 * dt;
      if (m.y < -6) { m.y = h + 6; m.x = Math.random() * w; }
      if (m.x < -6) m.x = w + 6; else if (m.x > w + 6) m.x = -6;
      const a = m.a * (0.65 + 0.35 * Math.sin(m.tw));
      const g = ctx.createRadialGradient(m.x, m.y, 0, m.x, m.y, m.r * 2.6);
      g.addColorStop(0, `rgba(${m.c},${a})`); g.addColorStop(1, `rgba(${m.c},0)`);
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(m.x, m.y, m.r * 2.6, 0, Math.PI * 2); ctx.fill();
    }
    raf = requestAnimationFrame(frame);
  };
  const start = () => { if (!on) { on = true; last = 0; raf = requestAnimationFrame(frame); } };
  const stop = () => { on = false; cancelAnimationFrame(raf); };

  size();
  const ro = new ResizeObserver(() => { if (section.clientWidth !== w || section.clientHeight !== h) size(); });
  ro.observe(section);
  const io = new IntersectionObserver(([e]) => (e.isIntersecting ? start() : stop()), { rootMargin: "80px" });
  io.observe(section);
  return () => { stop(); ro.disconnect(); io.disconnect(); canvas.remove(); section.classList.remove("has-motes"); };
}

export default function Particles() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const cleanups = new Map<HTMLElement, () => void>();
    const scan = () => {
      document.querySelectorAll<HTMLElement>("main > section, main > div > section, footer").forEach((s) => {
        if (!cleanups.has(s) && isLight(s)) cleanups.set(s, attach(s));
      });
    };
    scan();
    // sections that appear later (Shared Moments after an upload, wishes loading in)
    const mo = new MutationObserver(() => scan());
    const main = document.querySelector("main");
    if (main) mo.observe(main, { childList: true });
    return () => { mo.disconnect(); cleanups.forEach((c) => c()); };
  }, []);
  return null;
}
