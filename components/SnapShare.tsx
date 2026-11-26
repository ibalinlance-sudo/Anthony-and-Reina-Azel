"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import qrcode from "qrcode-generator";
import { useWedding } from "./WeddingProvider";
import { QR } from "./Venues";
import Monogram from "./Monogram";
import { IconCopy, IconCheck } from "./Icons";
import { useToast, copyText } from "./useToast";
import { resizeImage, blobToBase64 } from "./dashboard/upload";

type Item = { id: number; name: string; preview: string; status: "waiting" | "sending" | "done" | "error"; error?: string };
const MAX_FILES = 10; // per selection

/** Draw the QR into a PNG (white margin, burgundy modules) so guests can save it to their phone. */
function qrPng(value: string, scale = 16) {
  const qr = qrcode(0, "M");
  qr.addData(value);
  qr.make();
  const n = qr.getModuleCount(), pad = 3, size = (n + pad * 2) * scale;
  const c = document.createElement("canvas");
  c.width = c.height = size;
  const ctx = c.getContext("2d")!;
  ctx.fillStyle = "#fff"; ctx.fillRect(0, 0, size, size);
  ctx.fillStyle = "#511d29";
  for (let r = 0; r < n; r++) for (let k = 0; k < n; k++) if (qr.isDark(r, k)) ctx.fillRect((k + pad) * scale, (r + pad) * scale, scale, scale);
  return c.toDataURL("image/png");
}

const ic = { fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
const Icons = {
  share: <svg viewBox="0 0 24 24" {...ic}><path d="M12 15V3M7.5 7.5 12 3l4.5 4.5" /><path d="M5 12v7.5A1.5 1.5 0 0 0 6.5 21h11a1.5 1.5 0 0 0 1.5-1.5V12" /></svg>,
  facebook: <svg viewBox="0 0 24 24" {...ic}><path d="M14.5 8H17V4.5h-2.5C12 4.5 10.5 6 10.5 8.6V11H8v3.5h2.5V21H14v-6.5h2.6l.5-3.5H14V9c0-.6.4-1 .5-1z" /></svg>,
  messenger: <svg viewBox="0 0 24 24" {...ic}><path d="M12 3C7 3 3 6.7 3 11.4c0 2.6 1.2 4.9 3.2 6.4V21l3-1.6c.9.2 1.8.4 2.8.4 5 0 9-3.7 9-8.4S17 3 12 3z" /><path d="m7.5 13.5 3-3.2 2.2 2 3.8-2.8-3 3.2-2.2-2z" /></svg>,
  whatsapp: <svg viewBox="0 0 24 24" {...ic}><path d="M4 20l1.2-3.6A8.5 8.5 0 1 1 8 19z" /><path d="M9.2 8.5c.3 2.6 2.2 4.9 5 5.8l1-1.2-1.6-.9-.7.7c-1-.4-1.8-1.2-2.2-2.2l.7-.7-.9-1.6z" /></svg>,
  viber: <svg viewBox="0 0 24 24" {...ic}><path d="M12 3c-4.6 0-8 1.6-8 7.3 0 3 .8 5 2.6 6V20l2.8-2.5c.8.1 1.7.2 2.6.2 4.6 0 8-1.6 8-7.4S16.6 3 12 3z" /><path d="M9.4 8.3c.2 2.4 2 4.4 4.4 4.9l.8-.9-1.3-.8-.6.5c-.8-.4-1.5-1.1-1.9-1.9l.5-.6-.8-1.3zM13 6.6a3 3 0 0 1 2.6 2.7" /></svg>,
  x: <svg viewBox="0 0 24 24" {...ic}><path d="M4.5 4h4l11 16h-4zM19.5 4l-6.3 7.2M10.8 12.8 4.5 20" /></svg>,
  link: <svg viewBox="0 0 24 24" {...ic}><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1" /><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" /></svg>,
  camera: <svg viewBox="0 0 24 24" {...ic}><path d="M4 8.5A1.5 1.5 0 0 1 5.5 7h2l1.5-2h6l1.5 2h2A1.5 1.5 0 0 1 20 8.5v9a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 17.5z" /><circle cx="12" cy="13" r="3.5" /></svg>,
  download: <svg viewBox="0 0 24 24" {...ic}><path d="M12 4v11M7.5 10.5 12 15l4.5-4.5M5 20h14" /></svg>,
};

export default function SnapShare() {
  const wedding = useWedding();
  const snap = wedding.snap;
  const toast = useToast();
  const [url, setUrl] = useState("");
  const [canShare, setCanShare] = useState(false);
  const [touch, setTouch] = useState(false);
  const [copied, setCopied] = useState(false);
  const [guest, setGuest] = useState("");
  const [items, setItems] = useState<Item[]>([]);
  const [busy, setBusy] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const seq = useRef(0);

  // the plain site address — never the guest's personal ?to= link
  useEffect(() => {
    setUrl(`${(process.env.NEXT_PUBLIC_SITE_URL || window.location.origin).replace(/\/$/, "")}/`);
    setCanShare(typeof navigator.share === "function");
    setTouch(navigator.maxTouchPoints > 0);
  }, []);
  useEffect(() => () => items.forEach((i) => URL.revokeObjectURL(i.preview)), []); // eslint-disable-line react-hooks/exhaustive-deps

  const couple = `${wedding.bride} & ${wedding.groom}`;
  const text = `You're invited to the wedding of ${couple}! ${wedding.hashtag ?? ""}`.trim();
  const links = useMemo(() => {
    if (!url) return [];
    const u = encodeURIComponent(url), t = encodeURIComponent(text), ut = encodeURIComponent(`${text} ${url}`);
    type L = { key: keyof typeof Icons; label: string; href: string };
    return [
      { key: "facebook", label: "Facebook", href: `https://www.facebook.com/sharer/sharer.php?u=${u}` },
      ...(touch ? [{ key: "messenger", label: "Messenger", href: `fb-messenger://share/?link=${u}` }] : []),
      { key: "whatsapp", label: "WhatsApp", href: `https://wa.me/?text=${ut}` },
      { key: "viber", label: "Viber", href: `viber://forward?text=${ut}` },
      { key: "x", label: "X", href: `https://x.com/intent/post?text=${t}&url=${u}` },
    ] as L[];
  }, [url, text, touch]);

  const copyLink = async () => {
    if (!(await copyText(url))) return;
    toast.show("Link copied");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  const nativeShare = () => navigator.share({ title: `${couple} — Wedding`, text, url }).catch(() => {});
  const saveQr = () => {
    const a = document.createElement("a");
    a.href = qrPng(url);
    a.download = `${wedding.bride}-${wedding.groom}-invitation-QR.png`.replace(/\s+/g, "-");
    a.click();
  };

  const patch = (id: number, p: Partial<Item>) => setItems((list) => list.map((i) => (i.id === id ? { ...i, ...p } : i)));
  const onFiles = async (files: File[]) => {
    const pics = files.filter((f) => f.type.startsWith("image/")).slice(0, MAX_FILES);
    if (files.length > MAX_FILES) toast.show(`Sending the first ${MAX_FILES} photos`);
    if (!pics.length) return;
    const batch: Item[] = pics.map((f) => ({ id: ++seq.current, name: f.name, preview: URL.createObjectURL(f), status: "waiting" }));
    setItems((list) => [...batch, ...list]);
    setBusy(true);
    for (const [k, f] of pics.entries()) {
      const it = batch[k];
      patch(it.id, { status: "sending" });
      try {
        const blob = await resizeImage(f, { maxEdge: 2000 });
        const res = await fetch("/api/guest-photos", {
          method: "POST", headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name: f.name, mimeType: blob.type, data: await blobToBase64(blob), guest: guest.trim() }),
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok || !data.ok) throw new Error(data.error || "Upload failed");
        patch(it.id, { status: "done" });
      } catch (e) {
        patch(it.id, { status: "error", error: e instanceof Error ? e.message : "Upload failed" });
      }
    }
    setBusy(false);
  };

  const sent = items.filter((i) => i.status === "done").length;
  const showUpload = snap?.uploads !== false;

  const prints = [0, 1, 2, 3, 4, 5].map((i) => wedding.photos.collage?.[i] ?? `/images/c${i + 1}.webp`);
  const caps = ["say cheese", "", "us, always", "", "♡", ""];

  return (
    <section id="snap-share" className="snap">
      {/* the opening scene's mood: burgundy glow, scattered prints, linen grain and a slow light leak */}
      <div className="snap-bg" aria-hidden>
        {prints.map((src, i) => (
          <figure key={i} className={`snap-print sp${i + 1} ${caps[i] ? "pola" : ""}`}>
            <img src={src} alt="" loading="lazy" decoding="async" />
            {caps[i] && <figcaption>{caps[i]}</figcaption>}
          </figure>
        ))}
        <div className="snap-shade" />
        <div className="intro-linen" />
        <div className="intro-leak" />
      </div>

      <div className="snap-inner">
        <header className="snap-head reveal">
          <p className="snap-eyebrow">Snap &amp; Share</p>
          <h2 className="snap-title">Capture the Moments</h2>
          {snap?.intro && <p className="snap-intro">{snap.intro}</p>}
        </header>

        <div className={`snap-panel reveal d1 ${showUpload ? "" : "is-two"}`}>
          <span className="snap-seal" aria-hidden><Monogram /></span>
          {/* scan */}
          <div className="snap-col">
            <ColHead n="I" title="Scan" sub="Open the invitation on any phone" />
            <div className="snap-qr">{url ? <QR value={url} label={`QR code for ${url}`} /> : <span className="snap-qr-wait" />}</div>
            <button type="button" className="snap-link" onClick={saveQr} disabled={!url}>{Icons.download} Save QR</button>
          </div>

          {/* share */}
          <div className="snap-col">
            <ColHead n="II" title="Share" sub="Send it to family and friends" />
            <ul className="snap-socials">
              {links.map((l) => (
                <li key={l.key}>
                  <a href={l.href} target="_blank" rel="noopener noreferrer" aria-label={`Share on ${l.label}`} title={l.label}>{Icons[l.key]}</a>
                </li>
              ))}
              <li>
                <button type="button" onClick={copyLink} disabled={!url} aria-label="Copy link" title="Copy link">
                  {copied ? <IconCheck width={18} height={18} /> : Icons.link}
                </button>
              </li>
            </ul>
            {canShare && <button type="button" className="snap-btn" onClick={nativeShare}>{Icons.share} Share invitation</button>}
            {wedding.hashtag && (
              <button type="button" className="snap-tag" onClick={async () => (await copyText(wedding.hashtag)) && toast.show("Hashtag copied")}>
                <span>{wedding.hashtag}</span> <IconCopy width={13} height={13} />
              </button>
            )}
          </div>

          {/* upload */}
          {showUpload && (
            <div className="snap-col">
              <ColHead n="III" title="Upload" sub="Send us the photos you take" />
              <input className="snap-name" value={guest} onChange={(e) => setGuest(e.target.value)} maxLength={60} placeholder="Your name (optional)" autoComplete="name" aria-label="Your name (optional)" />
              <button type="button" className="snap-drop" disabled={busy} onClick={() => input.current?.click()}
                onDragOver={(e) => e.preventDefault()} onDrop={(e) => { e.preventDefault(); if (!busy) onFiles(Array.from(e.dataTransfer.files)); }}>
                {Icons.camera}
                <span><b>{busy ? "Sending…" : "Send us your photos"}</b><small>Up to {MAX_FILES} at a time</small></span>
              </button>
              <input ref={input} type="file" accept="image/*" multiple hidden onChange={(e) => {
                const files = Array.from(e.target.files ?? []);
                e.target.value = "";
                onFiles(files);
              }} />
              {items.length > 0 && (
                <>
                  <ul className="snap-thumbs">
                    {items.slice(0, 8).map((i) => (
                      <li key={i.id} className={`is-${i.status}`} title={i.error ?? i.name}>
                        <img src={i.preview} alt="" />
                        <span aria-hidden>{i.status === "done" ? <IconCheck width={12} height={12} /> : i.status === "error" ? "!" : ""}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="snap-progress" aria-live="polite">
                    {busy ? `Sending ${Math.min(sent + 1, items.length)} of ${items.length}…` : `${sent} photo${sent === 1 ? "" : "s"} sent — thank you!`}
                  </p>
                  {items.some((i) => i.status === "error") && <p className="snap-err">{items.find((i) => i.status === "error")?.error}</p>}
                </>
              )}
              {snap?.albumUrl && <a className="snap-album" href={snap.albumUrl} target="_blank" rel="noopener noreferrer">Open the shared album →</a>}
            </div>
          )}
        </div>
      </div>
      {toast.node}
    </section>
  );
}

function ColHead({ n, title, sub }: { n: string; title: string; sub: string }) {
  return (
    <div className="snap-colhead">
      <span className="snap-num">{n}</span>
      <h3>{title}</h3>
      <p>{sub}</p>
    </div>
  );
}
