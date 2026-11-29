"use client";
import { defaultWedding, type Wedding } from "@/lib/wedding";
import { Area, Card, Grid, Text } from "./fields";
import GuestPhotos from "./GuestPhotos";

type Up = (fn: (d: Wedding) => void) => void;
type Snap = Wedding["snap"];
type Moments = Wedding["moments"];

/** Dashboard → Snap & Share: quick switches, the guest photos, then the wording (folded away until needed). */
export default function SnapEditor({ c, up, connected }: { c: Wedding; up: Up; connected: boolean }) {
  const snap: Snap = { ...defaultWedding.snap, ...c.snap };
  const mo: Moments = { ...defaultWedding.moments, ...c.moments };
  const setSnap = (p: Partial<Snap>) => up((d) => { d.snap = { ...defaultWedding.snap, ...d.snap, ...p }; });
  const setMo = (p: Partial<Moments>) => up((d) => { d.moments = { ...defaultWedding.moments, ...d.moments, ...p }; });
  const parts = ([["scan", "Scan"], ["share", "Share"], ["uploads", "Upload"]] as const).filter(([k]) => snap[k] !== false).map(([, l]) => l);

  return (
    <section id="snap" className="db-section db-snap">
      <header className="db-section-head">
        <h2>Snap &amp; Share</h2>
        <p>Guests scan, share and send you their photos — and see them on the Shared Moments wall.</p>
      </header>

      {/* quick switches */}
      <div className="db-card db-snap-switches">
        <div className="db-snap-group">
          <span className="db-snap-group-label">On the site</span>
          <Switch on={snap.scan !== false} label="Scan" hint="QR code" onChange={(v) => setSnap({ scan: v })} />
          <Switch on={snap.share !== false} label="Share" hint="Share buttons" onChange={(v) => setSnap({ share: v })} />
          <Switch on={snap.uploads !== false} label="Upload" hint="Guests send photos" onChange={(v) => setSnap({ uploads: v })} />
        </div>
        <div className="db-snap-group">
          <span className="db-snap-group-label">Shared Moments wall</span>
          <Switch on={mo.enabled !== false} label="Show the wall" hint="Appears once there are photos" onChange={(v) => setMo({ enabled: v })} />
          <Switch on={!!mo.approval} label="Approve first" hint={mo.approval ? "Only photos you Show" : "Every upload appears"} onChange={(v) => setMo({ approval: v })} disabled={mo.enabled === false} />
        </div>
        {!parts.length && <p className="db-hint">All three parts are off, so the Snap &amp; Share section is hidden.</p>}
      </div>

      <Card title="Guest photos">
        <GuestPhotos enabled={connected} auto={mo.enabled !== false && !mo.approval} />
      </Card>

      {/* wording, folded away */}
      <details className="db-card db-fold">
        <summary><span><b>Snap &amp; Share wording</b><small>{snap.title || "Capture the Moments"} · {parts.join(" · ") || "hidden"}</small></span></summary>
        <div className="db-fold-body">
          <Grid>
            <Text label="Small title" value={c.snap?.eyebrow ?? ""} placeholder="Snap & Share" onChange={(v) => setSnap({ eyebrow: v })} hint="Leave empty to hide it." />
            <Text label="Title" value={c.snap?.title ?? ""} placeholder="Capture the Moments" onChange={(v) => setSnap({ title: v })} />
          </Grid>
          <Area label="Intro" value={c.snap?.intro ?? ""} onChange={(v) => setSnap({ intro: v })}
            hint="If you hide Scan or Share, reword this to match — e.g. “Send us the photos you take on our day.”" />
          <Text label="Shared album link (optional)" value={c.snap?.albumUrl ?? ""} placeholder="https://photos.app.goo.gl/…"
            onChange={(v) => setSnap({ albumUrl: v.trim() })} hint="Shown under the upload button as “Open the shared album →”." />
        </div>
      </details>

      <details className="db-card db-fold">
        <summary><span><b>Shared Moments wording</b><small>{mo.title || "Shared Moments"}{mo.enabled === false ? " · off" : ""}</small></span></summary>
        <div className="db-fold-body">
          <Grid>
            <Text label="Small title" value={c.moments?.eyebrow ?? ""} onChange={(v) => setMo({ eyebrow: v })} hint="Leave empty to hide it." />
            <Text label="Header" value={c.moments?.title ?? ""} placeholder="Shared Moments" onChange={(v) => setMo({ title: v })} />
          </Grid>
          <Area label="Intro (subheading)" value={c.moments?.intro ?? ""} onChange={(v) => setMo({ intro: v })} hint="Leave empty to hide it." />
          <Grid>
            <Text label="Photo count badge" value={c.moments?.count ?? ""} placeholder="{n} photos shared" onChange={(v) => setMo({ count: v })} hint="{n} = number of photos. Empty hides it." />
            <Text label="Label above each name" value={c.moments?.byLabel ?? ""} placeholder="Shared by" onChange={(v) => setMo({ byLabel: v })} hint="Empty shows just the name." />
          </Grid>
          <Text label="Button under the photos" value={c.moments?.cta ?? ""} placeholder="Share your photos" onChange={(v) => setMo({ cta: v })} hint="Takes guests to Upload. Empty hides it." />
          <p className="db-hint">Move the wall or leave it out of personal links in <b>Page Layout</b>.</p>
        </div>
      </details>
    </section>
  );
}

function Switch({ on, label, hint, onChange, disabled }: { on: boolean; label: string; hint?: string; onChange: (v: boolean) => void; disabled?: boolean }) {
  return (
    <label className={`db-sw ${on ? "is-on" : ""} ${disabled ? "is-off" : ""}`}>
      <input type="checkbox" role="switch" checked={on} disabled={disabled} onChange={(e) => onChange(e.target.checked)} />
      <span className="db-sw-track" aria-hidden><i /></span>
      <span className="db-sw-text"><b>{label}</b>{hint && <small>{hint}</small>}</span>
    </label>
  );
}
