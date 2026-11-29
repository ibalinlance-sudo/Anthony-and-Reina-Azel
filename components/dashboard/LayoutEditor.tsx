"use client";
import { useState } from "react";
import { DEFAULT_ORDER, SECTIONS, normalizeOrder, type SectionKey } from "@/lib/sections";
import { Card, Section } from "./fields";
import { Icon } from "./icons";

type Props = {
  order: string[]; hidden: string[]; inviteHidden: string[]; auto?: Record<string, string>;
  onChange: (order: SectionKey[], hidden: string[], inviteHidden: string[]) => void;
  /** open the dashboard tab that edits a section */
  onEdit: (tab: string) => void;
  /** a saved personal invite link (?to=…), to view the letter */
  letterUrl?: string;
};

/** Opens the live site straight at a section (`?view` skips the envelope — see components/Opening.tsx). */
const viewUrl = (anchor: string, to?: string) => `/?${to ? `to=${encodeURIComponent(to)}&` : ""}view=1#${anchor}`;

function RowLinks({ href, edit, onEdit, canView, viewTitle }: { href: string; edit?: string; onEdit: (t: string) => void; canView: boolean; viewTitle?: string }) {
  return (
    <span className="db-layout-links">
      {canView
        ? <a className="db-btn db-btn-ghost db-layout-link" href={href} target="_blank" rel="noopener noreferrer" title={viewTitle ?? "See this section on the live site"}><Icon name="eye" size={15} /><span>View</span></a>
        : <span className="db-btn db-btn-ghost db-layout-link is-disabled" title={viewTitle} aria-disabled><Icon name="eye" size={15} /><span>View</span></span>}
      {edit && <button type="button" className="db-btn db-btn-ghost db-layout-link" onClick={() => onEdit(edit)} title="Edit this section’s content"><Icon name="edit" size={15} /><span>Edit</span></button>}
    </span>
  );
}

/** Reorder the page sections (drag on desktop, arrows everywhere) and switch each one on or off. */
export default function LayoutEditor({ order, hidden, inviteHidden, auto = {}, onChange, onEdit, letterUrl }: Props) {
  const list = normalizeOrder(order);
  const off = new Set(hidden);
  const offInvite = new Set(inviteHidden);
  const [drag, setDrag] = useState<number | null>(null);
  const [over, setOver] = useState<number | null>(null);

  const move = (from: number, to: number) => {
    if (to < 0 || to >= list.length || from === to) return;
    const next = [...list];
    const [k] = next.splice(from, 1);
    next.splice(to, 0, k);
    onChange(next, hidden, inviteHidden);
  };
  const toggle = (k: SectionKey) => onChange(list, off.has(k) ? hidden.filter((h) => h !== k) : [...hidden, k], inviteHidden);
  const toggleInvite = (k: SectionKey) => onChange(list, hidden, offInvite.has(k) ? inviteHidden.filter((h) => h !== k) : [...inviteHidden, k]);
  const isDefault = list.join() === DEFAULT_ORDER.join() && !hidden.length && inviteHidden.join() === "rsvp";
  const shownInvite = list.filter((k) => !off.has(k) && !auto[k] && (k === "letter" || !offInvite.has(k))).length;
  const shown = list.filter((k) => !off.has(k) && !auto[k]).length;

  return (
    <Section id="layout" title="Page Layout" desc="Choose the order of the sections on the website and which ones to show. Save to update the live site.">
      <Card title="Sections" aside={
        <button className="db-btn db-btn-ghost" disabled={isDefault} onClick={() => window.confirm("Reset to the original order and show every section?") && onChange([...DEFAULT_ORDER], [], ["rsvp"])}>
          Reset
        </button>
      }>
        <p className="db-hint db-layout-sum">{shown} of {list.length} sections on the site · drag to reorder on a computer, or use the arrows. Press <b>Save</b> to update the live site.</p>
        <p className="db-hint db-layout-sum"><b>View</b> opens that section on the live site (saved changes only). <b>Edit</b> takes you to where its content is changed.</p>
        <p className="db-hint db-layout-sum">
          <b>Site</b> switches a section on or off everywhere. <b>Personal links</b> chooses what guests see when they open their personal invitation (“Will you be our Ninong?”) — {shownInvite} section{shownInvite === 1 ? "" : "s"} on those pages.
        </p>
        <div className="db-layout-cols" aria-hidden><span>Site</span><span>Personal links</span></div>

        <ol className="db-layout">
          <li className="db-layout-fixed"><span className="db-layout-pin">Top</span><div><strong>Opening envelope &amp; Hero</strong><small>Always first</small></div>
            <RowLinks href={viewUrl("home")} edit="couple" onEdit={onEdit} canView /></li>

          {list.map((k, i) => {
            const s = SECTIONS.find((x) => x.key === k)!;
            const hiddenNow = off.has(k);
            const why = !hiddenNow ? auto[k] : undefined;
            return (
              <li key={k} draggable
                className={`db-layout-row ${hiddenNow ? "is-off" : ""} ${why ? "is-auto" : ""} ${drag === i ? "is-drag" : ""} ${over === i && drag !== null && drag !== i ? (drag < i ? "is-over-after" : "is-over-before") : ""}`}
                onDragStart={(e) => { setDrag(i); e.dataTransfer.effectAllowed = "move"; }}
                onDragOver={(e) => { e.preventDefault(); setOver(i); }}
                onDragLeave={() => setOver((o) => (o === i ? null : o))}
                onDrop={(e) => { e.preventDefault(); if (drag !== null) move(drag, i); setDrag(null); setOver(null); }}
                onDragEnd={() => { setDrag(null); setOver(null); }}>
                <span className="db-layout-grip" aria-hidden>⋮⋮</span>
                <span className="db-layout-num">{i + 1}</span>
                <div className="db-layout-text">
                  <strong>{s.label}</strong>
                  {"note" in s && <small>{s.note}</small>}
                  {hiddenNow && <em>Hidden</em>}
                  {why && <em className="db-layout-auto">{why}</em>}
                  {!hiddenNow && !why && k !== "letter" && offInvite.has(k) && <em className="db-layout-inv">Not on personal links</em>}
                </div>
                <div className="db-layout-switches">
                  <label className="db-switch" title={hiddenNow ? "Show this section on the site" : "Hide this section everywhere"}>
                    <input type="checkbox" checked={!hiddenNow} onChange={() => toggle(k)} aria-label={`Show ${s.label} on the site`} />
                    <span />
                  </label>
                  {/* the letter IS the personal page, and a section that is off site-wide is off there too */}
                  <label className={`db-switch db-switch-invite ${k === "letter" || hiddenNow ? "is-locked" : ""}`}
                    title={k === "letter" ? "Always shown on personal links" : hiddenNow ? "Switched off on the whole site" : offInvite.has(k) ? "Show on personal links" : "Hide on personal links"}>
                    <input type="checkbox" checked={k === "letter" || (!hiddenNow && !offInvite.has(k))} disabled={k === "letter" || hiddenNow}
                      onChange={() => toggleInvite(k)} aria-label={`Show ${s.label} on personal invite links`} />
                    <span />
                  </label>
                </div>
                <RowLinks href={viewUrl(s.anchor, k === "letter" ? letterUrl : undefined)} edit={"edit" in s ? s.edit : undefined} onEdit={onEdit}
                  canView={!hiddenNow && !why && (k !== "letter" || !!letterUrl)}
                  viewTitle={hiddenNow ? "Switched off — not on the site" : why ? `Not on the site yet: ${why}` : k === "letter" && !letterUrl ? "Add and save a personal invite to view the letter" : undefined} />
                <span className="db-rowtools">
                  <button type="button" onClick={() => move(i, i - 1)} disabled={i === 0} aria-label="Move up" title="Move up"><Icon name="up" size={16} /></button>
                  <button type="button" onClick={() => move(i, i + 1)} disabled={i === list.length - 1} aria-label="Move down" title="Move down"><Icon name="down" size={16} /></button>
                </span>
              </li>
            );
          })}

          <li className="db-layout-fixed"><span className="db-layout-pin">End</span><div><strong>Footer</strong><small>Always last</small></div>
            <RowLinks href={viewUrl("footer")} edit="couple" onEdit={onEdit} canView /></li>
        </ol>
      </Card>
    </Section>
  );
}
