import { NextResponse } from "next/server";
import { isAuthed } from "@/lib/auth";
import { scriptPost } from "@/lib/appsScript";
import { GUEST_PHOTO_ID, GUEST_STATUSES, forgetGuestPhotos, listGuestPhotos } from "@/lib/guestPhotos";

// Dashboard → Snap & Share → Guest photos: list them, and show / hide / delete one.
export async function GET() {
  if (!(await isAuthed())) return NextResponse.json({ ok: false, error: "Please log in again." }, { status: 401 });
  const res = await listGuestPhotos(true);
  return NextResponse.json(res, { status: res.ok ? 200 : 502 });
}

export async function POST(req: Request) {
  if (!(await isAuthed())) return NextResponse.json({ ok: false, error: "Please log in again." }, { status: 401 });
  const b = await req.json().catch(() => null);
  const id = String(b?.id ?? ""), status = b?.status;
  if (!GUEST_PHOTO_ID.test(id) || !GUEST_STATUSES.includes(status)) return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  const res = await scriptPost("setGuestPhoto", { id, status });
  forgetGuestPhotos();
  return NextResponse.json(res, { status: res.ok ? 200 : 502 });
}
