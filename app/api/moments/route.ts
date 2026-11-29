import { NextResponse } from "next/server";
import { getContent } from "@/lib/content";
import { listGuestPhotos, publicPhotos } from "@/lib/guestPhotos";

// Public: the guest photos the couple chose to show in "Shared Moments" (ids + who sent them, nothing else).
export async function GET(req: Request) {
  const fresh = new URL(req.url).searchParams.has("fresh"); // right after an upload: skip the caches
  const content = await getContent();
  const res = await listGuestPhotos(fresh);
  if (!res.ok) return NextResponse.json({ ok: false, photos: [] }, { status: 502 });
  const photos = publicPhotos(res.photos, content.moments).map((p) => ({ id: p.id, guest: p.guest }));
  return NextResponse.json({ ok: true, photos }, { headers: { "Cache-Control": fresh ? "no-store" : "public, max-age=30, s-maxage=60" } });
}
