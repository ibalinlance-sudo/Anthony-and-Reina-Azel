import { NextResponse } from "next/server";
import { appsScriptConfigured, scriptPost } from "@/lib/appsScript";
import { getContent } from "@/lib/content";
import { forgetGuestPhotos } from "@/lib/guestPhotos";

// Public: guests send photos from the "Snap & Share" section. They land privately in a "Guest Photos"
// Drive folder (never shown on the site), so the couple can review them.
const ALLOWED = ["image/jpeg", "image/png", "image/webp"];
const MAX_BYTES = 4 * 1024 * 1024; // the browser resizes first; keep under hosting request limits (Vercel: 4.5 MB)
const LIMIT = 20;                  // uploads per visitor…
const WINDOW_MS = 60 * 60 * 1000;  // …per hour (best effort: per server instance)

const hits = new Map<string, number[]>();
function allow(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= LIMIT) { hits.set(ip, recent); return false; }
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return true;
}

// the bytes must really be an image of the declared type
function looksLike(type: string, b64: string) {
  const head = Buffer.from(b64.slice(0, 24), "base64");
  if (type === "image/jpeg") return head[0] === 0xff && head[1] === 0xd8;
  if (type === "image/png") return head[0] === 0x89 && head[1] === 0x50 && head[2] === 0x4e && head[3] === 0x47;
  if (type === "image/webp") return head.toString("ascii", 0, 4) === "RIFF" && head.toString("ascii", 8, 12) === "WEBP";
  return false;
}

const clean = (s: unknown, n: number) => String(s ?? "").replace(/[^\p{L}\p{N} ._'-]/gu, "").trim().slice(0, n);

export async function POST(req: Request) {
  if (!appsScriptConfigured()) return NextResponse.json({ ok: false, error: "Uploads are not set up yet." }, { status: 503 });
  const content = await getContent();
  if (content.snap?.uploads === false) return NextResponse.json({ ok: false, error: "Uploads are closed." }, { status: 403 });

  const ip = (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || "local";
  if (!allow(ip)) return NextResponse.json({ ok: false, error: "That's a lot of photos! Please try again in a little while." }, { status: 429 });

  const body = await req.json().catch(() => null);
  const { name, mimeType, data, guest } = (body ?? {}) as { name?: string; mimeType?: string; data?: string; guest?: string };
  if (!mimeType || typeof data !== "string" || !data) return NextResponse.json({ ok: false, error: "Missing photo." }, { status: 400 });
  if (!ALLOWED.includes(mimeType) || !looksLike(mimeType, data)) return NextResponse.json({ ok: false, error: "Please choose a photo (JPG, PNG or WebP)." }, { status: 400 });
  if ((data.length * 3) / 4 > MAX_BYTES) return NextResponse.json({ ok: false, error: "Photo is larger than 4 MB." }, { status: 413 });

  const who = clean(guest, 60) || "Guest";
  const file = `${who} — ${clean(name, 80) || "photo"}`;
  const res = await scriptPost("guestUpload", { name: file, mimeType, data });
  if (!res.ok) {
    console.error("guestUpload failed:", res.error);
    const old = res.error === "Unknown action";
    return NextResponse.json({ ok: false, error: old ? "Uploads are not set up yet." : "Upload failed. Please try again." }, { status: 502 });
  }
  forgetGuestPhotos(); // the Shared Moments wall picks the new photo up straight away
  return NextResponse.json({ ok: true });
}
