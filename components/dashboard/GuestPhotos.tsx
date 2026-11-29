"use client";
import { useCallback, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Icon } from "./icons";
import { ConfirmDialog } from "./ReplyDialog";

type Photo = { id: string; name: string; guest: string; created: string; size: number; status: "" | "shown" | "hidden" };
type Status = Photo["status"] | "delete";
type Filter = "all" | "new" | "shown" | "hidden";

/** Dashboard → Snap & Share → Guest photos: everything guests sent, with Show / Hide / Delete. */
export default function GuestPhotos({ enabled, auto }: { enabled: boolean; auto: boolean }) {
  const [photos, setPhotos] = useState<Photo[] | null>(null);
  const [folderUrl, setFolderUrl] = useState<string>();
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState<string | null>(null);
  const [filter, setFilter] = useState<Filter>("all");
  const [view, setView] = useState<string | null>(null); // id of the photo open full screen
  const [ask, setAsk] = useState<Photo | null>(null);     // photo waiting for the delete confirmation
  const [askErr, setAskErr] = useState("");

  const load = useCallback(async () => {
    setErr("");
    try {
      const d = await (await fetch("/api/admin/guest-photos", { cache: "no-store" })).json();
      if (!d.ok) throw new Error(d.error === "old-script"
        ? "Your Google Apps Script is an older version. Paste the new google-apps-script/Code.gs and redeploy it (New version)."
        : d.error || "Could not load the guest photos.");
      setPhotos(d.photos); setFolderUrl(d.folderUrl);
    } catch (e) { setErr(e instanceof Error ? e.message : "Could not load the guest photos."); setPhotos([]); }
  }, []);
  useEffect(() => { if (enabled) load(); }, [enabled, load]);

  /** Sends the change; returns an error message, or "" when it worked. */
  const set = async (p: Photo, status: Status) => {
    setBusy(p.id); setErr("");
    try {
      const d = await (await fetch("/api/admin/guest-photos", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: p.id, status }) })).json();
      if (!d.ok) throw new Error(d.error || "Could not update the photo.");
      setPhotos((l) => (status === "delete" ? l?.filter((x) => x.id !== p.id) : l?.map((x) => (x.id === p.id ? { ...x, status } : x))) ?? null);
      return "";
    } catch (e) {
      return e instanceof Error ? e.message : "Could not update the photo.";
    } finally { setBusy(null); }
  };
  const toggle = async (p: Photo) => { const e = await set(p, onSite(p) ? "hidden" : "shown"); if (e) setErr(e); };
  const confirmDelete = async () => {
    if (!ask) return;
    const e = await set(ask, "delete");
    if (e) { setAskErr(e); return; }
    if (view === ask.id) setView(null);
    setAsk(null); setAskErr("");
  };

  // viewer: Esc closes, arrows move, the page behind doesn't scroll (the delete dialog handles its own keys)
  useEffect(() => {
    if (!view) return;
    const onKey = (e: KeyboardEvent) => {
      if (ask) return;
      if (e.key === "Escape") setView(null);
      if (e.key === "ArrowRight") document.querySelector<HTMLButtonElement>(".db-gp-view-nav.next")?.click();
      if (e.key === "ArrowLeft") document.querySelector<HTMLButtonElement>(".db-gp-view-nav.prev")?.click();
    };
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = overflow; };
  }, [view, ask]);

  if (!enabled) return <p className="db-hint">Guest photos appear here once the dashboard is connected to Google Sheets.</p>;
  const onSite = (p: Photo) => p.status === "shown" || (auto && p.status === "");
  const all = photos ?? [];
  const match = (p: Photo, f: Filter) => f === "all" || (f === "new" ? !p.status : f === "shown" ? onSite(p) : !onSite(p));
  const list = all.filter((p) => match(p, filter));
  const img = (p: Photo) => `/api/admin/guest-photos/${p.id}`;
  const when = (iso: string) => new Date(iso).toLocaleString("en-US", { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" });
  const badge = (p: Photo) => (p.status === "shown" ? "Shown" : p.status === "hidden" ? "Hidden" : auto ? "New · on the site" : "New · waiting");
  const open = list.find((p) => p.id === view) ?? null;
  const step = (d: number) => { if (!open) return; const i = list.indexOf(open); setView(list[(i + d + list.length) % list.length].id); };

  return (
    <div className="db-gp">
      <div className="db-gp-bar">
        <div className="db-gp-filters" role="tablist" aria-label="Filter guest photos">
          {([["all", "All"], ["new", "New"], ["shown", "On the site"], ["hidden", "Hidden"]] as const).map(([k, label]) => (
            <button key={k} type="button" role="tab" aria-selected={filter === k} className={filter === k ? "on" : ""} onClick={() => setFilter(k)}>
              {label} <em>{all.filter((p) => match(p, k)).length}</em>
            </button>
          ))}
        </div>
        <span className="db-gp-tools">
          <button type="button" className="db-btn db-btn-ghost" onClick={load} aria-label="Refresh"><Icon name="replace" size={15} /><span>Refresh</span></button>
          {folderUrl && <a className="db-btn db-btn-ghost" href={folderUrl} target="_blank" rel="noreferrer" aria-label="Open in Google Drive"><Icon name="external" size={15} /><span>Open in Drive</span></a>}
        </span>
      </div>
      {err && <p className="db-err">{err}</p>}

      {photos === null ? <p className="db-hint">Loading guest photos…</p>
        : !list.length ? <p className="db-gp-empty">{all.length ? "No photos in this list." : "No guest photos yet. They appear here as soon as guests send them from Snap & Share."}</p>
        : (
          <ul className="db-gp-grid">
            {list.map((p) => (
              <li key={p.id} className={`db-gp-item ${onSite(p) ? "is-on" : ""} ${busy === p.id ? "is-busy" : ""}`}>
                <div className="db-gp-media">
                  <button type="button" className="db-gp-thumb" onClick={() => setView(p.id)} aria-label={`Open photo from ${p.guest}`}>
                    <img src={img(p)} alt="" loading="lazy" />
                    <span className={`db-gp-badge s-${p.status || "new"} ${onSite(p) ? "is-on" : ""}`} title={badge(p)}><i aria-hidden /><span>{badge(p)}</span></span>
                  </button>
                  {/* below the photo on computers; small round buttons on the photo on phones */}
                  <div className="db-gp-actions">
                    <button type="button" className={`db-btn db-gp-toggle ${onSite(p) ? "" : "db-btn-primary"}`} disabled={!!busy} onClick={() => toggle(p)}
                      aria-label={onSite(p) ? `Hide photo from ${p.guest}` : `Show photo from ${p.guest}`} title={onSite(p) ? "Hide from the site" : "Show on the site"}>
                      <Icon name={onSite(p) ? "close" : "eye"} size={15} /><span>{onSite(p) ? "Hide" : "Show"}</span>
                    </button>
                    <button type="button" className="db-btn db-btn-ghost db-gp-del" disabled={!!busy} onClick={() => setAsk(p)} aria-label={`Delete photo from ${p.guest}`} title="Delete">
                      <Icon name="trash" size={15} />
                    </button>
                  </div>
                </div>
                <div className="db-gp-meta"><b>{p.guest}</b><small>{when(p.created)}</small></div>
              </li>
            ))}
          </ul>
        )}

      {open && createPortal(
        <div className="db-gp-view" role="dialog" aria-modal="true" aria-label={`Photo from ${open.guest}`}>
          <div className="db-gp-view-top">
            <span><b>{open.guest}</b><small>{when(open.created)} · {(open.size / 1024 / 1024).toFixed(1)} MB · {badge(open)}</small></span>
            <button type="button" className="db-gp-view-x" onClick={() => setView(null)} aria-label="Close"><Icon name="close" size={20} /></button>
          </div>
          <div className="db-gp-view-stage" onClick={() => setView(null)}>
            <img src={img(open)} alt="" onClick={(e) => e.stopPropagation()} />
            {list.length > 1 && <>
              <button type="button" className="db-gp-view-nav prev" onClick={(e) => { e.stopPropagation(); step(-1); }} aria-label="Previous photo"><Icon name="left" size={22} /></button>
              <button type="button" className="db-gp-view-nav next" onClick={(e) => { e.stopPropagation(); step(1); }} aria-label="Next photo"><Icon name="right" size={22} /></button>
            </>}
          </div>
          <div className="db-gp-view-bar">
            <button type="button" className={`db-btn ${onSite(open) ? "" : "db-btn-primary"}`} disabled={!!busy} onClick={() => toggle(open)}>
              <Icon name={onSite(open) ? "close" : "eye"} size={16} />{onSite(open) ? "Hide from the site" : "Show on the site"}
            </button>
            <a className="db-btn" href={img(open)} download={open.name}><Icon name="download" size={16} />Download</a>
            <button type="button" className="db-btn db-gp-del" disabled={!!busy} onClick={() => setAsk(open)}><Icon name="trash" size={16} />Delete</button>
          </div>
        </div>,
        document.body,
      )}

      {ask && (
        <ConfirmDialog title="Delete this photo?" confirm="Delete photo" busy={busy === ask.id} err={askErr}
          onConfirm={confirmDelete} onClose={() => { setAsk(null); setAskErr(""); }}
          body={<span className="db-gp-ask"><img src={img(ask)} alt="" /><span>The photo from <b>{ask.guest}</b> ({when(ask.created)}) is removed from the dashboard and the site.</span></span>}
          note="It goes to the trash in your Google Drive, where you can still restore it for 30 days." />
      )}
    </div>
  );
}
