"use client";
import { useEffect } from "react";

// Floating gold particles behind the text of the sections with a plain background (light or dark).
// Three depths: tiny sharp specks in front, soft glowing bokeh further back, and now and then a four-point star
// that twinkles. Everything sways gently as it rises. Sections over photos are left alone. One canvas per section,
// drawn only while it is on screen; nothing runs for visitors who ask for reduced motion.

// [rgb, weight] — on light paper: antique gold, soft gold, sage, a touch of emerald; on dark panels: champagne golds
const LIGHT = [["184,149,90", 5], ["210,182,127", 4], ["156,175,136", 2], ["111,139,102", 1], ["15,74,50", 1]] as const;
const DARK = [["255,236,190", 4], ["241,214,150", 4], ["214,180,112", 3], ["201,214,182", 1]] as const;
type Kind = "speck" | "bokeh" | "star";
type Mote = { k: Kind; x: number; y: number; r: number; vy: number; sway: number; sp: number; ph: number; a: number; tw: number; c: string };

/** Relative luminance (0–1) of every rgb()/rgba() colour in a CSS value (see-through ones skipped). */
function lum(css: string): number[] {
  const out: number[] = [];
  for (const m of css.matchAll(/rgba?\(([^)]+)\)/g)) {
    const [r, g, b, a = 1] = m[1].split(/[ ,/]+/).filter(Boolean).map(Number);
    if (a < 0.35) continue;
    out.push((0.2126 * r + 0.7152 * g + 0.0722 * b) / 255);
  }
  return out;
}

/** "light" or "dark" for a plain background, null for a photo or a mix. */
function tone(el: HTMLElement): "light" | "dark" | null {
  const st = getComputedStyle(el);
  if (st.backgroundImage.includes("url(") || el.querySelector(":scope > .bg-photo, :scope > div > .bg-photo")) return null;
  let all = [...lum(st.backgroundColor), ...lum(st.backgroundImage)];
  if (!all.length) all = lum(getComputedStyle(document.body).backgroundColor); // shows the page
  if (all.length && all.every((l) => l > 0.75)) return "light";
  if (all.length && all.every((l) => l < 0.3)) return "dark";
  return null;
}

const weighted = (list: readonly (readonly [string, number])[]) => {
  const bag = list.flatMap(([c, w]) => Array(w).fill(c) as string[]);
  return () => bag[Math.floor(Math.random() * bag.length)];
};

function attach(section: HTMLElement, mode: "light" | "dark") {
  if (section.querySelector(":scope > canvas.motes")) return () => {};
  const canvas = document.createElement("canvas");
  canvas.className = "motes";
  canvas.setAttribute("aria-hidden", "true");
  section.classList.add("has-motes");
  if (getComputedStyle(section).position === "static") section.style.position = "relative";
  section.prepend(canvas);
  const ctx = canvas.getContext("2d")!;
  const color = weighted(mode === "light" ? LIGHT : DARK);
  const strength = mode === "light" ? 1 : 0.85;
  let w = 0, h = 0, motes: Mote[] = [], raf = 0, on = false, last = 0;

  const make = (y?: number): Mote => {
    const roll = Math.random();
    const k: Kind = roll < 0.6 ? "speck" : roll < 0.9 ? "bokeh" : "star";
    const depth = k === "bokeh" ? 0.45 : 1; // bokeh sits further back: bigger, softer, slower
    return {
      k, x: Math.random() * w, y: y ?? Math.random() * h,
      r: k === "bokeh" ? 3.5 + Math.random() * 6 : k === "star" ? 1.6 + Math.random() * 1.8 : 0.6 + Math.random() * 1.6,
      vy: -(0.06 + Math.random() * 0.2) * depth, sway: 0.15 + Math.random() * 0.45, sp: 0.004 + Math.random() * 0.01,
      ph: Math.random() * 6.28, tw: Math.random() * 6.28,
      a: (k === "bokeh" ? 0.1 + Math.random() * 0.14 : 0.3 + Math.random() * 0.45) * strength,
      c: color(),
    };
  };
  const size = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = section.clientWidth; h = section.clientHeight;
    canvas.width = w * dpr; canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.round(Math.min(80, Math.max(18, (w * h) / 14000)));
    motes = Array.from({ length: n }, () => make());
  };
  const star = (x: number, y: number, s: number) => {
    ctx.beginPath();
    ctx.moveTo(x, y - s * 2.4); ctx.quadraticCurveTo(x, y, x + s * 2.4, y); ctx.quadraticCurveTo(x, y, x, y + s * 2.4);
    ctx.quadraticCurveTo(x, y, x - s * 2.4, y); ctx.quadraticCurveTo(x, y, x, y - s * 2.4); ctx.fill();
  };
  const frame = (t: number) => {
    const dt = Math.min(48, t - (last || t)) / 16.7; last = t;
    ctx.clearRect(0, 0, w, h);
    if (mode === "dark") ctx.globalCompositeOperation = "lighter"; // light on dark: a real glow
    for (let i = 0; i < motes.length; i++) {
      const m = motes[i];
      m.ph += m.sp * dt; m.tw += (m.k === "star" ? 0.05 : 0.022) * dt;
      m.y += m.vy * dt;
      const x = m.x + Math.sin(m.ph) * m.sway * 18;
      if (m.y < -14) { motes[i] = make(h + 12); continue; }
      const tw = 0.6 + 0.4 * Math.sin(m.tw);
      if (m.k === "star") {
        const a = m.a * Math.max(0, Math.sin(m.tw)) ** 2; // mostly hidden, then a brief sparkle
        if (a < 0.02) continue;
        ctx.fillStyle = `rgba(${m.c},${a})`;
        star(x, m.y, m.r * (0.6 + 0.5 * Math.sin(m.tw)));
        const g = ctx.createRadialGradient(x, m.y, 0, x, m.y, m.r * 4);
        g.addColorStop(0, `rgba(${m.c},${a * 0.35})`); g.addColorStop(1, `rgba(${m.c},0)`);
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, m.y, m.r * 4, 0, 6.28); ctx.fill();
        continue;
      }
      const a = m.a * tw;
      const R = m.k === "bokeh" ? m.r : m.r * 2.6;
      const g = ctx.createRadialGradient(x, m.y, 0, x, m.y, R);
      if (m.k === "bokeh") { // soft disc with a slightly brighter rim, like out-of-focus light
        g.addColorStop(0, `rgba(${m.c},${a * 0.7})`); g.addColorStop(0.75, `rgba(${m.c},${a})`); g.addColorStop(1, `rgba(${m.c},0)`);
      } else {
        g.addColorStop(0, `rgba(${m.c},${a})`); g.addColorStop(0.35, `rgba(${m.c},${a * 0.55})`); g.addColorStop(1, `rgba(${m.c},0)`);
      }
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, m.y, R, 0, 6.28); ctx.fill();
    }
    ctx.globalCompositeOperation = "source-over";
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
        if (cleanups.has(s)) return;
        const t = tone(s);
        if (t) cleanups.set(s, attach(s, t));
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
