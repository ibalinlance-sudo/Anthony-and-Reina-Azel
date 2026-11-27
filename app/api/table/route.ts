import { NextResponse } from "next/server";
import { findTables, tableFor } from "@/lib/seating";

// Public:
//   GET /api/table?q=<letters>   →  { ok, matches: [{ name, table, guests }], suggestions: [...] }
//   GET /api/table?name=<name>   →  { ok, guest: { name, table, guests, mates } | null }
export async function GET(req: Request) {
  const p = new URL(req.url).searchParams;
  const headers = { "Cache-Control": "no-store" };
  try {
    const name = p.get("name");
    if (name !== null) return NextResponse.json({ ok: true, guest: await tableFor(name) }, { headers });
    return NextResponse.json({ ok: true, ...(await findTables(p.get("q") ?? "")) }, { headers });
  } catch (e) {
    console.error("Table lookup failed", e);
    return NextResponse.json({ ok: false, error: "We couldn’t look that up. Please ask an usher." }, { status: 502 });
  }
}
