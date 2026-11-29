// Server-only: photos guests send from "Snap & Share" (a private Drive folder, read through Apps Script).
import { scriptPost } from "./appsScript";

export type GuestPhoto = { id: string; name: string; guest: string; created: string; size: number; mimeType: string; status: "" | "shown" | "hidden" };
export const GUEST_PHOTO_ID = /^[A-Za-z0-9_-]{20,80}$/;
export const GUEST_STATUSES = ["shown", "hidden", "", "delete"] as const;

// the list is cached briefly so the public section doesn't call Apps Script on every visit
let cache: { at: number; photos: GuestPhoto[]; folderUrl?: string } | null = null;
const TTL = 60_000;

export async function listGuestPhotos(fresh = false): Promise<{ ok: boolean; photos: GuestPhoto[]; folderUrl?: string; error?: string }> {
  if (!fresh && cache && Date.now() - cache.at < TTL) return { ok: true, photos: cache.photos, folderUrl: cache.folderUrl };
  const res = await scriptPost("guestPhotos");
  if (!res.ok) return { ok: false, photos: [], error: res.error === "Unknown action" ? "old-script" : String(res.error ?? "Could not load the guest photos.") };
  const photos = (Array.isArray(res.photos) ? res.photos : []) as GuestPhoto[];
  cache = { at: Date.now(), photos, folderUrl: typeof res.folderUrl === "string" ? res.folderUrl : undefined };
  return { ok: true, photos, folderUrl: cache.folderUrl };
}
export const forgetGuestPhotos = () => { cache = null; };

type MomentsSettings = { enabled?: boolean; approval?: boolean } | undefined;
/** Photos the site may show: none when the section is off; with approval only "shown" ones, otherwise all but "hidden". */
export const publicPhotos = (photos: GuestPhoto[], m: MomentsSettings) =>
  m?.enabled === false ? [] : photos.filter((p) => p.status === "shown" || (!m?.approval && p.status === ""));

/** The shown photos for the page (ids + who sent them). Never slows the page down by more than a few seconds. */
export async function momentsForPage(m: MomentsSettings): Promise<{ id: string; guest: string }[]> {
  if (m?.enabled === false || !process.env.APPS_SCRIPT_URL) return [];
  const res = await Promise.race([listGuestPhotos(), new Promise<null>((r) => setTimeout(() => r(null), 3500))]).catch(() => null);
  return res?.ok ? publicPhotos(res.photos, m).map((p) => ({ id: p.id, guest: p.guest })) : [];
}

const SAFE_TYPES = ["image/jpeg", "image/png", "image/webp"];
/** A guest photo's bytes (only image types are ever served). */
export async function guestPhotoBytes(id: string): Promise<{ type: string; buf: Buffer } | null> {
  const res = await scriptPost("guestPhotoData", { id });
  if (!res.ok || typeof res.data !== "string" || !SAFE_TYPES.includes(String(res.mimeType))) return null;
  return { type: String(res.mimeType), buf: Buffer.from(res.data, "base64") };
}
