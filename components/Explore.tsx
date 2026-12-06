"use client";
import { useWedding } from "./WeddingProvider";
import { QR, VenueSlides } from "./Venues";
import type { Spot } from "@/lib/wedding";

function SpotCard({ s, i }: { s: Spot; i: number }) {
  const images = (s.images ?? []).filter(Boolean);
  return (
    <article className={`venue spot reveal d${(i % 3) + 1}`}>
      {images.length > 0 && (
        <div className="spot-media">
          <VenueSlides images={images} alt={s.name} delay={5200 + i * 900} />
          {s.credit && (
            <a className="spot-credit" href={s.creditUrl || undefined} target="_blank" rel="noopener noreferrer">Photo: {s.credit}</a>
          )}
        </div>
      )}
      <div className="venue-body">
        <div className="venue-top">{s.kind && <span className="venue-label">{s.kind}</span>}</div>
        <h3 className="venue-name">{s.name}</h3>
        {s.distance && <p className="spot-dist">{s.distance}</p>}
        {s.address && <p className="venue-addr">{s.address}</p>}
        {s.note && <p className="stay-note">{s.note}</p>}
        {s.mapUrl && (
          <div className="venue-map">
            <QR value={s.mapUrl} label={`QR code: directions to ${s.name}`} />
            <div className="venue-map-text">
              <p className="venue-scan">Scan the code or</p>
              <a className="venue-btn" href={s.mapUrl} target="_blank" rel="noopener noreferrer">
                <span>Get Directions</span>
                <svg viewBox="0 0 24 24" aria-hidden><path d="M5 12h14M13 6l6 6-6 6" /></svg>
              </a>
              <p className="venue-via">opens in Google Maps</p>
            </div>
          </div>
        )}
      </div>
    </article>
  );
}

/** "Explore Ilocos Norte": sights near the ceremony and reception. Hides itself when no spot is shown. */
export default function Explore() {
  const e = useWedding().explore;
  const spots = (e?.spots ?? []).filter((s) => !s.hidden && s.name);
  if (!spots.length) return null;
  return (
    <section id="explore" className="section">
      <div className="container">
        <header className="center reveal">
          {e.eyebrow && <p className="eyebrow">{e.eyebrow}</p>}
          <h2 className="title">{e.title || "Explore"}</h2>
          <div className="rule" />
          {e.intro && <p className="lead stay-intro" style={{ marginTop: 22 }}>{e.intro}</p>}
        </header>
        <div className="venues stay-list spot-list">
          {spots.map((s, i) => <SpotCard key={s.name + i} s={s} i={i} />)}
        </div>
      </div>
    </section>
  );
}
