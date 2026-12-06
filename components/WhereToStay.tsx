"use client";
import { useWedding, usePhotoSlot } from "./WeddingProvider";
import { QR, VenueSlides } from "./Venues";
import Photo from "./Photo";
import type { Hotel } from "@/lib/wedding";

function HotelCard({ h, i }: { h: Hotel; i: number }) {
  const images = (h.images ?? []).filter(Boolean);
  return (
    <article className={`venue reveal d${(i % 3) + 1}`}>
      {images.length > 0 && (
        <div className="spot-media">
          <VenueSlides images={images} alt={h.name} delay={5000 + i * 1200} />
          {h.credit && (
            <a className="spot-credit" href={h.creditUrl || undefined} target="_blank" rel="noopener noreferrer">Photo: {h.credit}</a>
          )}
        </div>
      )}
      <div className="venue-body">
        <div className="venue-top">
          <span className="venue-label">Recommended Stay</span>
        </div>
        <h3 className="venue-name">{h.name}</h3>
        {h.address && <p className="venue-addr">{h.address}</p>}
        {h.note && <p className="stay-note">{h.note}</p>}
        {h.mapUrl && (
          <div className="venue-map">
            <QR value={h.mapUrl} label={`QR code: directions to ${h.name}`} />
            <div className="venue-map-text">
              <p className="venue-scan">Scan the code or</p>
              <a className="venue-btn" href={h.mapUrl} target="_blank" rel="noopener noreferrer">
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

export default function WhereToStay() {
  const a = useWedding().accommodation;
  const banner = usePhotoSlot("stay");
  const hotels = (a?.hotels ?? []).filter((h) => !h.hidden && h.name);
  if (!hotels.length) return null;
  return (
    <section id="where-to-stay" className="sec-cream">
      <div className={`dress-hero ${banner.m || banner.d ? "" : "no-photo"}`}>
        <div className="bg-photo"><Photo name="stay" alt="" /></div>
        <div className="shade" />
        <div className="inner reveal">
          {a.eyebrow && <p className="eyebrow">{a.eyebrow}</p>}
          <h2 className="title">{a.title || "Where to Stay"}</h2>
          <div className="rule" />
        </div>
      </div>
      <div className="section container" style={{ paddingTop: 30 }}>
        {a.intro && <p className="lead center stay-intro reveal">{a.intro}</p>}
        <div className={`venues stay-list ${hotels.length === 1 ? "is-single" : ""}`}>
          {hotels.map((h, i) => <HotelCard key={h.name + i} h={h} i={i} />)}
        </div>
        {a.note && <p className="stay-foot reveal">{a.note}</p>}
      </div>
    </section>
  );
}
