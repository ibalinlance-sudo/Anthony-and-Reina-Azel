import { NextResponse } from "next/server";
import { revalidateTag } from "next/cache";
import { isAuthed } from "@/lib/auth";
import { scriptPost } from "@/lib/appsScript";
import { WISHES_TAG } from "@/lib/wishes";

export async function GET() {
  if (!(await isAuthed())) return NextResponse.json({ ok: false, error: "Please log in again." }, { status: 401 });
  const res = await scriptPost("rsvps");
  return NextResponse.json(res, { status: res.ok ? 200 : 502 });
}

const PHONE = /^\+?[0-9][0-9 ()\-.]{6,19}$/;

// Edit one reply from the dashboard (or add one for a guest who hasn't answered: no row).
export async function POST(req: Request) {
  if (!(await isAuthed())) return NextResponse.json({ ok: false, error: "Please log in again." }, { status: 401 });
  const b = await req.json().catch(() => null);
  const clip = (v: unknown, n: number) => String(v ?? "").trim().slice(0, n);
  const name = clip(b?.name, 120);
  const attending = b?.attending === "yes" ? "yes" : b?.attending === "no" ? "no" : "";
  const phone = clip(b?.phone, 30);
  if (!name || !attending) return NextResponse.json({ ok: false, error: "Name and reply are required." }, { status: 400 });
  if (phone && !PHONE.test(phone)) return NextResponse.json({ ok: false, error: "That phone number doesn’t look right." }, { status: 400 });
  const row = Number(b?.row) || 0;
  const res = await scriptPost("updateRsvp", {
    row: row >= 2 ? row : 0, expectName: clip(b?.expectName, 120), name, attending, phone,
    guests: attending === "yes" ? Math.max(1, Math.min(20, Number(b?.guests) || 1)) : 0,
    message: clip(b?.message, 1000),
  });
  if (!res.ok) {
    const old = /unknown action/i.test(String(res.error));
    return NextResponse.json({ ok: false, error: old ? "Redeploy the updated Google Apps Script (New version) to edit replies here." : res.error || "Could not save." }, { status: 502 });
  }
  revalidateTag(WISHES_TAG); // the wishes wall and the RSVP search see the change
  return NextResponse.json(res);
}

// Delete one reply from the dashboard. `expectName` must still match the row, so a shifted sheet is never hit.
export async function DELETE(req: Request) {
  if (!(await isAuthed())) return NextResponse.json({ ok: false, error: "Please log in again." }, { status: 401 });
  const b = await req.json().catch(() => null);
  const row = Number(b?.row) || 0;
  const expectName = String(b?.expectName ?? "").trim().slice(0, 120);
  if (row < 2 || !expectName) return NextResponse.json({ ok: false, error: "Which reply?" }, { status: 400 });
  const res = await scriptPost("deleteRsvp", { row, expectName });
  if (!res.ok) {
    const old = /unknown action/i.test(String(res.error));
    return NextResponse.json({ ok: false, error: old ? "Redeploy the updated Google Apps Script (New version) to delete replies here." : res.error || "Could not delete." }, { status: 502 });
  }
  revalidateTag(WISHES_TAG);
  return NextResponse.json(res);
}
