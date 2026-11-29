"use client";
import { useEffect, useRef, useState } from "react";
import { defaultWedding } from "@/lib/wedding";
import { useWedding } from "./WeddingProvider";

const SPOTLIGHT_MS = 2800;

/** "Gentle Reminders": a fanned row of small photos, a title, and short centred notes separated by fine rules. */
export default function Reminders() {
  const wedding = useWedding();
  const r = { ...defaultWedding.reminders, ...wedding.reminders };
  const items = (r.items ?? []).filter((it) => it.title || it.text);
  const photos = (r.photos ?? []).filter(Boolean).slice(0, 6);

  // The photos are dealt out of a stack once the row scrolls into view, then a "spotlight" moves from photo to photo:
  // the lit one rises, straightens and catches a sheen of light. Hover / tap a photo to bring it forward yourself.
  const row = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);
  const [inView, setInView] = useState(false);
  const [active, setActive] = useState(-1);
  const [held, setHeld] = useState(false);
  useEffect(() => {
    const el = row.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { setInView(e.isIntersecting); if (e.isIntersecting) setSeen(true); }, { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!inView || held || photos.length < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // first spotlight after the deal has finished
    const start = setTimeout(() => setActive((a) => (a + 1) % photos.length), active < 0 ? 900 + photos.length * 110 : SPOTLIGHT_MS);
    return () => clearTimeout(start);
  }, [inView, held, active, photos.length]);
  return (
    <section id="reminders" className="section sec-ivory reminders grain">
      <div className="container gr">
        {photos.length > 0 && (
          <div ref={row} className={`gr-photos ${seen ? "is-dealt" : ""}`} aria-hidden onMouseLeave={() => setHeld(false)}>
            {photos.map((src, i) => (
              <span key={src + i} className={`gr-photo ${i === active ? "is-lit" : ""}`}
                style={{ "--i": i - (photos.length - 1) / 2, "--k": i } as React.CSSProperties}
                onMouseEnter={() => { setHeld(true); setActive(i); }} onClick={() => setActive(i)}>
                <span className="gr-photo-in"><img src={src} alt="" loading="lazy" decoding="async" /></span>
              </span>
            ))}
          </div>
        )}
        <header className="gr-head reveal">
          <h2 className="gr-title">{r.title || "Gentle Reminders"}</h2>
          {r.intro && <p className="gr-intro">{r.intro}</p>}
        </header>
        <div className="gr-list">
          {items.map((it, i) => (
            <article key={i} className={`gr-item reveal d${Math.min(i, 3) + 1}`}>
              <span className="gr-rule" aria-hidden />
              {it.title && <h3 className="gr-item-title">{it.title}</h3>}
              {it.text && <p className="gr-item-text">{it.text}</p>}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
