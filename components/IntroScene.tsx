"use client";
import { useLayoutEffect, useRef } from "react";
import { useWedding } from "./WeddingProvider";
import { weekdayOf } from "@/lib/date";
import Monogram from "./Monogram";

export type Stage = "closed" | "opening" | "rising" | "lifted" | "leaving" | "open";

// Card geometry, in envelope heights (H). Keep in sync with .env-card-wrap / .env-card in globals.css.
const CARD_TOP = 0.04;   // card's top edge sits just inside the envelope
const CARD_H = 1.85;     // card is taller than the envelope (the rest is hidden in the pocket)
const RISE = 1.45;       // how far it is pulled out — its bottom stays tucked inside

// Deterministic "random" dust (same on server and client → no hydration mismatch)
const rand = (i: number, n: number) => { const x = Math.sin(i * 91.37 + n * 12.9) * 43758.5453; return +(x - Math.floor(x)).toFixed(3); };
const dust = Array.from({ length: 26 }, (_, i) => ({
  left: rand(i, 1) * 100, delay: -rand(i, 2) * 18, dur: 12 + rand(i, 3) * 14,
  size: 2 + rand(i, 4) * 3.5, drift: Math.round((rand(i, 5) - 0.5) * 120), op: 0.3 + rand(i, 6) * 0.5,
}));

// Background collage: c1..c12 from scripts/optimize-images.mjs. Positions live in CSS (.c1 … .c12).
const collage: { kind: "pola" | "print"; cap?: string; tape?: "l" | "r" }[] = [
  { kind: "pola", cap: "first chapter" }, { kind: "print", tape: "r" }, { kind: "pola", cap: "you & me" },
  { kind: "print", tape: "l" }, { kind: "pola", cap: "forever" }, { kind: "print" },
  { kind: "pola", cap: "us, always", tape: "l" }, { kind: "pola" }, { kind: "print", tape: "r" },
  { kind: "pola", cap: "♡" }, { kind: "print" }, { kind: "pola", cap: "2027" },
];


export default function IntroScene({ stage, onOpen, onSkip }: { stage: Stage; guest?: string; onOpen: () => void; onSkip: () => void }) {
  const wedding = useWedding();
  const weekday = weekdayOf(wedding);
  const cardPhoto = wedding.photos.slots.card.d ?? wedding.photos.slots.card.m;
  const scene = useRef<HTMLDivElement>(null);
  const envRef = useRef<HTMLButtonElement>(null);
  const wrapRef = useRef<HTMLSpanElement>(null);
  const cardRef = useRef<HTMLSpanElement>(null);
  const envScale = useRef(1);

  useLayoutEffect(() => {
    const sc = scene.current, env = envRef.current, wrap = wrapRef.current, card = cardRef.current;
    if (!sc || !env || !wrap || !card) return;
    const vw = window.innerWidth, vh = window.innerHeight;

    if (stage === "rising") {
      // fit envelope + pulled-out card on screen: scale down if needed and re-centre
      const r = env.getBoundingClientRect();
      const H = r.height;
      const top = r.top + (CARD_TOP - RISE) * H;
      const bottom = r.bottom + 0.06 * H;
      const s = Math.min(1, (vh * 0.9) / (bottom - top));
      const cy = r.top + H / 2;
      const ty = vh / 2 - cy - ((top + bottom) / 2 - cy) * s;
      envScale.current = s;
      sc.style.setProperty("--rs", s.toFixed(4));
      sc.style.setProperty("--rty", `${ty.toFixed(1)}px`);
    }

    if (stage === "lifted") {
      // bring the card to the centre of the screen, as large as fits
      const c = card.getBoundingClientRect();
      const w = wrap.getBoundingClientRect();
      const s = envScale.current;
      const k = Math.min((vh * 0.82) / c.height, (vw * 0.9) / c.width);
      const cx = c.left + c.width / 2, cy = c.top + c.height / 2;
      wrap.style.transformOrigin = `${((cx - w.left) / s).toFixed(1)}px ${((cy - w.top) / s).toFixed(1)}px`;
      wrap.style.setProperty("--lx", `${((vw / 2 - cx) / s).toFixed(1)}px`);
      wrap.style.setProperty("--ly", `${((vh * 0.47 - cy) / s).toFixed(1)}px`); // a little above centre, leaving room for the hint
      wrap.style.setProperty("--lk", k.toFixed(4));
    }
  }, [stage]);

  const onMove = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || !scene.current) return;
    scene.current.style.setProperty("--px", ((e.clientX / window.innerWidth - 0.5) * 2).toFixed(3));
    scene.current.style.setProperty("--py", ((e.clientY / window.innerHeight - 0.5) * 2).toFixed(3));
  };

  return (
    <div ref={scene} className={`intro stage-${stage}`} onPointerMove={onMove} onClick={onSkip}>
      <div className="intro-bg" />

      {/* photo collage on the "table" */}
      <div className="collage" aria-hidden>
        {collage.map((c, i) => (
          <figure key={i} className={`cl ${c.kind} c${i + 1}`} style={{ animationDelay: `${0.05 + i * 0.07}s` }}>
            <img src={wedding.photos.collage[i] ?? `/images/c${i + 1}.webp`} alt="" decoding="async" />
            {c.cap && <figcaption>{c.cap}</figcaption>}
            {c.tape && <span className={`tape tape-${c.tape}`} />}
          </figure>
        ))}
      </div>

      <div className="intro-shade" />
      <div className="intro-linen" />
      <div className="intro-leak" />

      <div className="intro-dust" aria-hidden>
        {dust.map((d, i) => (
          <span key={i} style={{
            left: `${d.left}%`, width: d.size, height: d.size, opacity: d.op,
            animationDuration: `${d.dur}s`, animationDelay: `${d.delay}s`, ["--drift" as string]: `${d.drift}px`,
          }} />
        ))}
      </div>

      <div className="intro-content">
        <header className="intro-head">
          <p className="intro-eyebrow">Together with their families</p>
          <h1 className="intro-names">{wedding.bride} <span className="amp">&amp;</span> {wedding.groom}</h1>
          <p className="intro-date">{weekday} <i /> {wedding.dateLabel}</p>
        </header>

        <button ref={envRef} className="env" onClick={onOpen} aria-label="Open the invitation">
          <span className="env-shadow" />
          <span className="env-back"><EnvelopeLiner id="back" /></span>

          <span ref={wrapRef} className="env-card-wrap">
            <span ref={cardRef} className="env-card">
              {/* full-width photo, monogram medallion pressed over its lower edge */}
              <span className="card-photo">
                <img src={cardPhoto} alt="" />
                <span className="card-medal"><Monogram /></span>
              </span>
              <span className="card-body">
                <span className="card-invited">You are invited</span>
                <span className="card-to">to the wedding of</span>
                <span className="card-names">{wedding.bride} <i>&amp;</i> {wedding.groom}</span>
                <span className="card-when">
                  <span>{weekday}</span>
                  <b>{Number(wedding.dateISO.slice(8, 10))}</b>
                  <span>{wedding.dateLabel.split(" ")[0]} {wedding.dateISO.slice(0, 4)}</span>
                </span>
                <span className="card-time">at {wedding.ceremony.time}</span>
                <span className="card-venue">
                  {wedding.ceremony.name}
                  {wedding.ceremony.address && <small>{wedding.ceremony.address}</small>}
                </span>
              </span>
            </span>
          </span>

          <span className="env-pocket">
            <EnvelopeFront />
          </span>

          <span className="env-flap">
            <span className="flap-out"><FlapOuter /></span>
            <span className="flap-in"><FlapInner /></span>
          </span>

          {/* peony bouquet tucked over the bottom-left corner */}
          <span className="env-deco" aria-hidden><img src="/decoration/peony-corner.webp" alt="" decoding="async" /></span>

          <span className="env-seal">
            <span className="seal-half seal-l"><SealBody id="l" /></span>
            <span className="seal-half seal-r"><SealBody id="r" /></span>
          </span>
        </button>

        <p className="intro-hint"><span className="hint-dot" /> Tap the seal to open</p>
      </div>

      <p className="intro-skip">Tap anywhere to continue</p>
    </div>
  );
}

/* ───────── envelope artwork (SVG) ───────── */
// Matte olive envelope, wine + rose striped liner with blush peonies, blind-embossed monogram seal.

const OLIVE = "#97a45b";        // reference envelope green
const OLIVE_LIGHT = "#9eab62";
const OLIVE_SHADE = "#8c994f";
const EDGE_LIGHT = "#cfd99c";
const SHADOW = "#252b0a";
const WINE = "#651527";
const ROSE = "#c25a6b";
const PETAL = "#f2aaa7";
const PETAL_LIGHT = "#f7bdb9";
const INK = "#8a2a3b";

// matte paper: fine tooth + soft mottling, multiplied over the flat colour
function PaperDefs({ id }: { id: string }) {
  return (
    <>
      <filter id={`grain-${id}`} x="0" y="0" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency="1.4" numOctaves="2" seed="4" result="n" />
        <feColorMatrix in="n" type="matrix" values="0 0 0 0 0.12  0 0 0 0 0.14  0 0 0 0 0.04  0 0 0 0.11 0" />
        <feComposite in2="SourceGraphic" operator="in" />
      </filter>
      <filter id={`mottle-${id}`} x="0" y="0" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency="0.018 0.03" numOctaves="3" seed="11" result="m" />
        <feColorMatrix in="m" type="matrix" values="0 0 0 0 0.2  0 0 0 0 0.24  0 0 0 0 0.06  0 0 0 0.09 -0.02" />
        <feComposite in2="SourceGraphic" operator="in" />
      </filter>
      {/* paper tooth lit from the top-left: tiny highlights and pits */}
      <filter id={`tooth-${id}`} x="0" y="0" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="7" result="t" />
        <feDiffuseLighting in="t" surfaceScale="0.9" lightingColor="#fff" result="l"><feDistantLight azimuth="225" elevation="58" /></feDiffuseLighting>
        <feColorMatrix in="l" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0.16 0 0 0 -0.1" />
        <feComposite in2="SourceGraphic" operator="in" />
      </filter>
    </>
  );
}

const Paper = ({ d, id }: { d: string; id: string }) => (
  <>
    <path d={d} fill="#fff" filter={`url(#mottle-${id})`} />
    <path d={d} fill="#fff" filter={`url(#tooth-${id})`} />
    <path d={d} fill="#fff" filter={`url(#grain-${id})`} />
  </>
);

function EnvelopeFront() {
  // side flaps meet under the bottom flap; the bottom flap rises in a soft curved V to a rounded point
  const left = "M0 6 Q0 0 6 2 L292 214 Q300 222 292 230 L6 412 Q0 414 0 408 Z";
  const right = "M600 6 Q600 0 594 2 L308 214 Q300 222 308 230 L594 412 Q600 414 600 408 Z";
  const bottomEdge = "M0 398 C 96 336, 196 268, 270 214 Q300 190 330 214 C 404 268, 504 336, 600 398";
  const bottom = `${bottomEdge} L600 408 Q600 414 594 414 L6 414 Q0 414 0 408 Z`;
  return (
    <svg className="env-svg" viewBox="0 0 600 414" preserveAspectRatio="none" aria-hidden>
      <defs>
        <PaperDefs id="front" />
        <linearGradient id="sideL" x1="0" y1="0" x2="1" y2=".3">
          <stop offset="0" stopColor={OLIVE} /><stop offset=".7" stopColor={OLIVE_SHADE} /><stop offset="1" stopColor="#879449" />
        </linearGradient>
        <linearGradient id="sideR" x1="1" y1="0" x2="0" y2=".3">
          <stop offset="0" stopColor={OLIVE} /><stop offset=".7" stopColor={OLIVE_SHADE} /><stop offset="1" stopColor="#879449" />
        </linearGradient>
        <linearGradient id="bottomG" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor={OLIVE} /><stop offset=".75" stopColor={OLIVE_LIGHT} /><stop offset="1" stopColor="#a2ae66" />
        </linearGradient>
        {/* the bottom flap sits on top of the side flaps: soft contact shadow just above its edge */}
        <filter id="foldShadow" x="-10%" y="-30%" width="120%" height="160%">
          <feDropShadow dx="0" dy="-1.5" stdDeviation="2.2" floodColor={SHADOW} floodOpacity="0.3" />
        </filter>
        <filter id="sideShadow" x="-10%" y="-10%" width="120%" height="120%">
          <feDropShadow dx="0" dy="0" stdDeviation="1.6" floodColor={SHADOW} floodOpacity="0.22" />
        </filter>
      </defs>
      <path d={left} fill="url(#sideL)" filter="url(#sideShadow)" />
      <path d={right} fill="url(#sideR)" filter="url(#sideShadow)" />
      <Paper d={left} id="front" />
      <Paper d={right} id="front" />
      <path d={bottom} fill="url(#bottomG)" filter="url(#foldShadow)" />
      <Paper d={bottom} id="front" />
      {/* crisp folded edge: bright lip, then a hairline shadow under it */}
      <path d={bottomEdge} fill="none" stroke={EDGE_LIGHT} strokeOpacity=".75" strokeWidth="1.1" transform="translate(0 1)" />
      <path d={bottomEdge} fill="none" stroke={SHADOW} strokeOpacity=".22" strokeWidth=".8" transform="translate(0 -.6)" />
      {/* slight crease where the side flaps fold at the outer edges */}
      <path d="M1.5 8 L1.5 406 M598.5 8 L598.5 406" stroke={EDGE_LIGHT} strokeOpacity=".35" strokeWidth="1" />
    </svg>
  );
}

function FlapOuter() {
  const edge = "M0 4 C 104 72, 214 158, 270 204 Q300 230 330 204 C 386 158, 496 72, 600 4";
  const shape = `M0 4 Q0 0 6 0 L594 0 Q600 0 600 4 C 496 72, 386 158, 330 204 Q300 230 270 204 C 214 158, 104 72, 0 4 Z`;
  return (
    <svg className="env-svg flap-svg" viewBox="0 0 600 240" preserveAspectRatio="none" aria-hidden>
      <defs>
        <PaperDefs id="flap" />
        <linearGradient id="flapG" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={OLIVE_SHADE} /><stop offset=".45" stopColor={OLIVE} /><stop offset="1" stopColor="#a1ad65" />
        </linearGradient>
        <filter id="flapShadow" x="-5%" y="-5%" width="110%" height="140%">
          <feDropShadow dx="0" dy="2.5" stdDeviation="2.4" floodColor={SHADOW} floodOpacity="0.3" />
          <feDropShadow dx="0" dy="8" stdDeviation="8" floodColor={SHADOW} floodOpacity="0.14" />
        </filter>
      </defs>
      <path d={shape} fill="url(#flapG)" filter="url(#flapShadow)" />
      <Paper d={shape} id="flap" />
      <path d={edge} fill="none" stroke={EDGE_LIGHT} strokeOpacity=".7" strokeWidth="1.1" transform="translate(0 -.8)" />
      <path d="M0 1 L600 1" stroke={EDGE_LIGHT} strokeOpacity=".4" strokeWidth="1.2" />
    </svg>
  );
}

function FlapInner() {
  const d = "M0 240 L600 240 L600 236 C 496 168, 386 82, 330 36 Q300 10 270 36 C 214 82, 104 168, 0 236 Z";
  return (
    <svg className="env-svg flap-svg" viewBox="0 0 600 240" preserveAspectRatio="none" aria-hidden>
      <defs><LinerPattern id="flapin" /></defs>
      <path d={d} fill={OLIVE} />
      {/* liner sits inside an olive border, like a lined envelope */}
      <path d={d} fill="url(#liner-flapin)" transform="translate(300 240) scale(.9) translate(-300 -240)" />
    </svg>
  );
}

// ruffled ring of n petals around radius r (wobble makes it look hand-drawn)
function ruffle(r: number, n: number, rot: number, wobble = 0.12) {
  const pt = (a: number, rr: number) => `${(Math.cos(a) * rr).toFixed(1)} ${(Math.sin(a) * rr).toFixed(1)}`;
  let d = "";
  for (let i = 0; i < n; i++) {
    const a = rot + (i / n) * Math.PI * 2, b = rot + ((i + 1) / n) * Math.PI * 2;
    const k = 1 + Math.sin(i * 2.3 + r) * wobble;
    d += `${i ? "" : `M${pt(a, r * 0.8)}`} C${pt(a + 0.08, r * 1.12 * k)} ${pt(b - 0.08, r * 1.12 * k)} ${pt(b, r * 0.8)} `;
  }
  return d + "Z";
}

function Leaf({ x, y, a, s = 1 }: { x: number; y: number; a: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={INK} strokeWidth={1 / s} strokeLinecap="round">
      <path d="M0 0 C 18 -20, 62 -22, 92 0 C 62 20, 18 18, 0 0 Z" fill={PETAL} />
      <path d="M2 0 Q 46 -3 88 0" fill="none" />
      {[18, 34, 50, 66].map((v) => <path key={v} d={`M${v} -1 Q ${v + 8} -8 ${v + 14} -12 M${v} 1 Q ${v + 8} 8 ${v + 14} 11`} fill="none" />)}
    </g>
  );
}

// line-drawn peony: blush petals, wine outlines (after the reference liner)
function Peony({ x, y, s = 1, rot = 0 }: { x: number; y: number; s?: number; rot?: number }) {
  const line = { stroke: INK, strokeWidth: 1.1 / s, strokeLinejoin: "round" as const };
  const rings: [number, number, string][] = [[64, 12, PETAL], [54, 11, PETAL_LIGHT], [44, 10, PETAL], [34, 9, PETAL_LIGHT], [24, 8, PETAL], [14, 6, PETAL_LIGHT]];
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      {rings.map(([r, n, fill], i) => <path key={i} d={ruffle(r, n, i * 0.37)} fill={fill} {...line} />)}
      {/* petal creases */}
      {Array.from({ length: 14 }, (_, i) => {
        const a = (i / 14) * Math.PI * 2 + 0.2, r1 = 18 + (i % 3) * 12;
        return <path key={i} d={`M${(Math.cos(a) * r1).toFixed(1)} ${(Math.sin(a) * r1).toFixed(1)} q ${(Math.cos(a + 1.2) * 6).toFixed(1)} ${(Math.sin(a + 1.2) * 6).toFixed(1)} ${(Math.cos(a) * 9).toFixed(1)} ${(Math.sin(a) * 9).toFixed(1)}`} fill="none" {...line} />;
      })}
    </g>
  );
}

function LinerPattern({ id }: { id: string }) {
  return (
    <>
      <pattern id={`linerstripes-${id}`} width="44" height="44" patternUnits="userSpaceOnUse">
        <rect width="44" height="44" fill={WINE} />
        <rect x="22" width="22" height="44" fill={ROSE} />
      </pattern>
      <pattern id={`liner-${id}`} width="600" height="414" patternUnits="userSpaceOnUse">
        <rect width="600" height="414" fill={`url(#linerstripes-${id})`} />
        {/* stems */}
        <g fill="none" stroke={INK} strokeWidth="1.3">
          <path d="M300 120 C 330 170, 360 210, 420 250" /><path d="M300 120 C 250 170, 200 220, 150 260" />
          <path d="M470 70 C 450 120, 430 170, 420 250" />
        </g>
        <Leaf x={330} y={170} a={-35} s={0.9} /><Leaf x={270} y={170} a={215} s={0.9} />
        <Leaf x={440} y={150} a={-70} s={0.8} /><Leaf x={200} y={225} a={160} s={0.8} />
        <Leaf x={380} y={225} a={10} s={0.85} /><Leaf x={455} y={110} a={-10} s={0.7} />
        <Peony x={300} y={110} s={1.05} rot={8} />
        <Peony x={485} y={60} s={0.85} rot={-20} />
        <Peony x={130} y={70} s={0.8} rot={30} />
        <Peony x={300} y={300} s={1} rot={-12} />
        <Peony x={560} y={250} s={0.85} rot={14} />
        <Peony x={40} y={260} s={0.85} rot={-30} />
      </pattern>
    </>
  );
}

function EnvelopeLiner({ id }: { id: string }) {
  return (
    <svg className="env-svg" viewBox="0 0 600 414" preserveAspectRatio="none" aria-hidden>
      <defs><LinerPattern id={id} /></defs>
      <rect width="600" height="414" rx="5" fill={OLIVE} />
      <rect x="22" y="20" width="556" height="394" rx="3" fill={`url(#liner-${id})`} />
    </svg>
  );
}

function SealBody({ id }: { id: string }) {
  return (
    <>
      <WaxSeal id={id} />
      <span className="seal-mono seal-mono-shadow"><Monogram /></span>
      <span className="seal-mono seal-mono-light"><Monogram /></span>
      <span className="seal-mono"><Monogram /></span>
    </>
  );
}

// warm wine wax seal (no blue in the reds, so it never reads violet) with a soft gold rim and the stamped monogram
function WaxSeal({ id }: { id: string }) {
  return (
    <svg className="seal-svg" viewBox="0 0 120 120" aria-hidden>
      <defs>
        <radialGradient id={`waxG-${id}`} cx="36%" cy="30%" r="75%">
          <stop offset="0" stopColor="#a5413f" /><stop offset=".45" stopColor="#6f1f28" /><stop offset="1" stopColor="#3a0c13" />
        </radialGradient>
        <radialGradient id={`waxInner-${id}`} cx="60%" cy="65%" r="70%">
          <stop offset="0" stopColor="#521620" /><stop offset="1" stopColor="#74242d" />
        </radialGradient>
        <filter id={`waxShadow-${id}`} x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="1" dy="4" stdDeviation="3.5" floodColor="#1a0406" floodOpacity=".55" />
        </filter>
      </defs>
      {/* irregular poured-wax edge */}
      <path filter={`url(#waxShadow-${id})`} fill={`url(#waxG-${id})`}
        d="M60 4 C 74 3, 82 9, 92 12 C 104 16, 109 26, 113 37 C 118 48, 116 58, 117 68 C 118 82, 111 92, 102 101 C 93 110, 82 115, 68 116 C 55 118, 44 117, 33 111 C 21 105, 12 97, 7 85 C 2 73, 3 62, 4 51 C 5 39, 10 27, 19 19 C 29 10, 44 5, 60 4 Z" />
      {/* stamped recess */}
      <circle cx="60" cy="60" r="38" fill={`url(#waxInner-${id})`} />
      <circle cx="60" cy="60" r="38" fill="none" stroke="#26070c" strokeOpacity=".5" strokeWidth="2" />
      <circle cx="60" cy="60" r="40.5" fill="none" stroke="#d2a26f" strokeOpacity=".32" strokeWidth="1.5" />
      {/* glossy highlight */}
      <ellipse cx="40" cy="30" rx="16" ry="7" fill="#fff" fillOpacity=".16" transform="rotate(-30 40 30)" />
    </svg>
  );
}
