import { appsScriptConfigured } from "./appsScript";
import { getContent } from "./content";
import { fuzzyScore, nameWords, prefixMatch } from "./guestList";
import { statusOf } from "./entourage";
import { slugify } from "./wedding";
import { loadRows } from "./wishes";

export type TableMatch = { name: string; table: string; guests: number };
export type TableInfo = TableMatch & { mates: string[] };

const isYes = (v: unknown) => /^(y|yes|attending|accept)/i.test(String(v ?? ""));
const short = (full: string) => {
  const p = full.trim().split(/\s+/).filter(Boolean);
  return p.length > 1 ? `${p[0]} ${p[p.length - 1][0].toUpperCase()}.` : p[0] ?? "";
};

/** Attending guests (newest reply per name) with their table. */
async function seated(): Promise<TableMatch[]> {
  if (!appsScriptConfigured()) return [];
  const [content, rows] = await Promise.all([getContent(), loadRows()]);
  const tables = content.seating?.tables ?? {};
  const latest = new Map<string, { name: string; attending?: unknown; guests?: unknown }>();
  for (const r of rows) { const k = slugify(String(r.name || "")); if (k) latest.set(k, r); }
  // approved personal invites count as attending even before the sheet has their RSVP row
  for (const i of content.invites ?? []) {
    const k = slugify(i.name);
    if (k && !latest.has(k) && statusOf(i) === "approved") latest.set(k, { name: i.name, attending: "yes", guests: 1 });
  }
  const out: TableMatch[] = [];
  for (const [k, r] of latest) {
    if (!isYes(r.attending)) continue;
    out.push({ name: String(r.name).trim(), table: String(tables[k] ?? "").trim(), guests: Math.max(1, Number(r.guests) || 1) });
  }
  return out;
}

/**
 * Public table lookup for /table: name suggestions from the first letter (every typed word starts one of the
 * name's words), at most 6, or up to 3 close spellings ("Did you mean…?"). Name, table and party size only.
 */
export async function findTables(query: string): Promise<{ matches: TableMatch[]; suggestions: TableMatch[] }> {
  const q = nameWords(query.slice(0, 80));
  if (!q.length) return { matches: [], suggestions: [] };
  const all = await seated();
  const matches = all.filter((g) => prefixMatch(q, g.name)).sort((a, b) => a.name.localeCompare(b.name)).slice(0, 6);
  if (matches.length) return { matches, suggestions: [] };
  const suggestions = all
    .map((g) => ({ g, s: fuzzyScore(q, g.name) }))
    .filter((x): x is { g: TableMatch; s: number } => x.s !== null)
    .sort((a, b) => a.s - b.s).slice(0, 3).map((x) => x.g);
  return { matches: [], suggestions };
}

/** One guest's table and who shares it (first name + initial). */
export async function tableFor(name: string): Promise<TableInfo | null> {
  const key = slugify(name.slice(0, 120));
  if (!key) return null;
  const all = await seated();
  const me = all.find((g) => slugify(g.name) === key);
  if (!me) return null;
  const mates = me.table ? all.filter((g) => g !== me && g.table.toLowerCase() === me.table.toLowerCase()).map((g) => short(g.name)).sort() : [];
  return { ...me, mates: mates.slice(0, 16) };
}
