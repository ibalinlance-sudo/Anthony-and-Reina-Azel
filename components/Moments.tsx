"use client";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { defaultWedding } from "@/lib/wedding";
import { useHiddenSections, useWedding } from "./WeddingProvider";

type Photo = { id: string; guest: string };
const PER_COL = 6; // prints per column before it repeats (few photos are repeated to fill it)
const COLS = 6;    // columns rendered; CSS shows 3 on phones, 5 on tablets, 6 on large screens
// each print shows the whole photo in its own shape (only extreme panoramas / screenshots are kept in bounds)
const shape = (w: number, h: number) => Math.min(2.2, Math.max(0.45, w / h));

/** "Shared Moments": the guests' photos drifting in columns (like the wishes wall), clear and labelled. */
export default function Moments({ photos: initial }: { photos: Photo[] }) {
  // starts with the photos the server found; "moments-refresh" (sent after a guest uploads) reloads them and,
  // when asked, scrolls here — the section appears by itself if it had nothing to show before
  const [photos, setPhotos] = useState(initial);
  const scrollNext = useRef(false);
  useEffect(() => {
    const refresh = async (e: Event) => {
      scrollNext.current = !!(e as CustomEvent).detail?.scroll;
      try {
        const d = await (await fetch(`/api/moments?fresh=1&t=${Date.now()}`, { cache: "no-store" })).json();
        if (Array.isArray(d.photos)) setPhotos(d.photos);
      } catch { /* keep what we have */ }
      if (scrollNext.current) requestAnimationFrame(() => document.getElementById("shared-moments")?.scrollIntoView({ behavior: "smooth", block: "start" }));
    };
    window.addEventListener("moments-refresh", refresh);
    return () => window.removeEventListener("moments-refresh", refresh);
  }, []);
  const wedding = useWedding();
  const m = { ...defaultWedding.moments, ...wedding.moments };
  const hidden = useHiddenSections();
  const canUpload = wedding.snap?.uploads !== false && !hidden.includes("snap");
  const [idx, setIdx] = useState<number | null>(null);
  const [ratio, setRatio] = useState<Record<string, number>>({});
  const n = photos.length;

  // each column starts at a different photo so neighbours never show the same one side by side
  // each column starts at a different photo, so neighbouring columns never show the same one side by side
  const cols = useMemo(() => Array.from({ length: COLS }, (_, c) =>
    Array.from({ length: Math.max(PER_COL, Math.ceil(n / 3)) }, (_, k) => (c * 2 + k * 3 + (k % 2)) % n)), [n]);

  const go = useCallback((d: number) => setIdx((i) => (i === null || !n ? i : (i + d + n) % n)), [n]);
  useEffect(() => {
    if (idx === null) return;
    document.body.classList.add("locked");
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIdx(null);
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => { window.removeEventListener("keydown", onKey); document.body.classList.remove("locked"); };
  }, [idx, go]);

  if (!n) return <section id="shared-moments" hidden />; // waits here: shows itself after a guest uploads
  const src = (i: number) => `/api/moments/${photos[i].id}`;
  return (
    <section id="shared-moments" className="moments">
      <header className="mo-head reveal">
        {m.eyebrow && <p className="mo-eyebrow">{m.eyebrow}</p>}
        <h2 className="mo-title">{m.title || "Shared Moments"}</h2>
        <span className="mo-orn" aria-hidden>
          <svg viewBox="0 0 160 14" fill="none" stroke="currentColor" strokeWidth=".8" strokeLinecap="round">
            <path d="M8 7 H64 M96 7 H152" />
            <path d="M80 2.5 L84.5 7 L80 11.5 L75.5 7 Z" fill="currentColor" fillOpacity=".3" />
            <path d="M73 7 q -5 -5 -10 -2.5 q 4 3.5 10 2.5 Z M87 7 q 5 -5 10 -2.5 q -4 3.5 -10 2.5 Z" fill="currentColor" fillOpacity=".25" />
          </svg>
        </span>
        {m.intro && <p className="mo-intro">{m.intro}</p>}
        {m.count && <span className="mo-count">
          <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" aria-hidden><path d="M4 8h3l2-3h6l2 3h3v11H4Z" /><circle cx="12" cy="13" r="3.5" /></svg>{m.count.replace("{n}", String(n)).replace(/photos/i, (w) => (n === 1 ? w.slice(0, -1) : w))}
        </span>}
      </header>

      <div className="mo-wall">
        <div className="mo-clip">
        <div className="mo-tilt">
          {cols.map((col, c) => (
            <div key={c} className={`mo-col mo-col-${c}`}>
              <div className="mo-rise">
                {[0, 1].map((dup) => (
                  <div key={dup} className="mo-set" aria-hidden={dup === 1}>
                    {col.map((i, k) => (
                      <button key={`${dup}-${k}`} type="button" className="mo-print" onClick={() => setIdx(i)} tabIndex={dup ? -1 : 0}
                        aria-label={`Open photo shared by ${photos[i].guest}`} style={{ "--tilt": `${(((c + k) % 3) - 1) * 1.2}deg` } as React.CSSProperties}>
                        <span className="mo-img" style={{ aspectRatio: String(ratio[photos[i].id] ?? 4 / 5) }}>
                          <img src={src(i)} alt="" loading="lazy" decoding="async"
                            onLoad={(e) => { const im = e.currentTarget; const id = photos[i].id; if (im.naturalWidth && !ratio[id]) setRatio((x) => ({ ...x, [id]: shape(im.naturalWidth, im.naturalHeight) })); }} />
                        </span>
                        <span className="mo-cap">{m.byLabel && <small>{m.byLabel}</small>}<b>{photos[i].guest}</b></span>
                      </button>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
        </div>
      </div>

      {canUpload && m.cta && (
        <div className="mo-foot reveal">
          <a className="mo-cta" href="#snap-share">
            {m.cta}
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M12 19V5M6 11l6-6 6 6" /></svg>
          </a>
        </div>
      )}

      {idx !== null && photos[idx] && (
        <div className="lightbox" role="dialog" aria-modal="true" onClick={() => setIdx(null)}>
          <img src={src(idx)} alt="" onClick={(e) => e.stopPropagation()} />
          <button className="lb-btn lb-close" aria-label="Close" onClick={() => setIdx(null)}>✕</button>
          {n > 1 && <button className="lb-btn lb-prev" aria-label="Previous" onClick={(e) => { e.stopPropagation(); go(-1); }}>‹</button>}
          {n > 1 && <button className="lb-btn lb-next" aria-label="Next" onClick={(e) => { e.stopPropagation(); go(1); }}>›</button>}
          <div className="lb-count">{m.byLabel ? `${m.byLabel} ` : ""}{photos[idx].guest} · {idx + 1} / {n}</div>
        </div>
      )}
    </section>
  );
}
