import { isAuthed } from "@/lib/auth";
import { GUEST_PHOTO_ID, guestPhotoBytes } from "@/lib/guestPhotos";

// A guest photo for the dashboard (any status). Private: needs the dashboard login.
export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!(await isAuthed())) return new Response("Unauthorized", { status: 401 });
  const { id } = await params;
  if (!GUEST_PHOTO_ID.test(id)) return new Response("Not found", { status: 404 });
  const f = await guestPhotoBytes(id);
  if (!f) return new Response("Not found", { status: 404 });
  return new Response(new Uint8Array(f.buf), {
    headers: { "Content-Type": f.type, "Cache-Control": "private, max-age=86400", "X-Content-Type-Options": "nosniff" },
  });
}
