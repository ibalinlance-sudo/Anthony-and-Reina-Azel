// Resize in the browser, then upload through /api/admin/upload (→ Apps Script → Google Drive).

type Opts = { maxEdge?: number; keepPng?: boolean };

export function blobToBase64(b: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(String(r.result).split(",")[1] ?? "");
    r.onerror = () => reject(r.error);
    r.readAsDataURL(b);
  });
}

type Decoded = { width: number; height: number; source: CanvasImageSource; close: () => void };

// Phones are picky: older iOS Safari rejects createImageBitmap options (or blobs entirely),
// so fall back to a plain <img>, which also applies the photo's EXIF rotation.
async function decode(file: File): Promise<Decoded> {
  if (typeof createImageBitmap === "function") {
    for (const opts of [{ imageOrientation: "from-image" } as ImageBitmapOptions, undefined]) {
      try {
        const bmp = await createImageBitmap(file, opts);
        return { width: bmp.width, height: bmp.height, source: bmp, close: () => bmp.close() };
      } catch { /* try the next way */ }
    }
  }
  const url = URL.createObjectURL(file);
  try {
    const img = new Image();
    img.decoding = "async";
    img.src = url;
    await img.decode();
    return { width: img.naturalWidth, height: img.naturalHeight, source: img, close: () => URL.revokeObjectURL(url) };
  } catch {
    URL.revokeObjectURL(url);
    const heic = /hei[cf]/i.test(file.type) || /\.hei[cf]$/i.test(file.name);
    throw new Error(heic
      ? "This phone saved the photo as HEIC, which the browser can’t read. Choose a JPG/PNG, or set the camera to “Most Compatible”."
      : "Could not read this photo. Try a JPG or PNG.");
  }
}

export async function resizeImage(file: File, { maxEdge = 2200, keepPng = false }: Opts): Promise<Blob> {
  const bmp = await decode(file);
  const scale = Math.min(1, maxEdge / Math.max(bmp.width, bmp.height));
  const w = Math.round(bmp.width * scale), h = Math.round(bmp.height * scale);
  const canvas = document.createElement("canvas");
  canvas.width = w; canvas.height = h;
  const ctx = canvas.getContext("2d")!;
  const png = keepPng && file.type === "image/png";
  if (!png) { ctx.fillStyle = "#fff"; ctx.fillRect(0, 0, w, h); }
  ctx.drawImage(bmp.source, 0, 0, w, h);
  bmp.close();
  return new Promise((resolve, reject) =>
    canvas.toBlob((b) => (b ? resolve(b) : reject(new Error("Could not process image"))), png ? "image/png" : "image/jpeg", 0.84)
  );
}

export async function uploadFile(file: File, opts: Opts = {}): Promise<string> {
  let blob: Blob = file;
  let type = file.type;
  // some Android pickers send an empty type; HEIC may come through as image/heic
  if (file.type.startsWith("image/") || (!file.type && /\.(jpe?g|png|webp|hei[cf])$/i.test(file.name))) {
    blob = await resizeImage(file, opts);
    type = blob.type;
  } else if (!file.type.startsWith("audio/")) {
    throw new Error("Please choose an image or an audio file.");
  }
  if (blob.size > 4 * 1024 * 1024) throw new Error("File is larger than 4 MB after processing.");
  const res = await fetch("/api/admin/upload", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name: file.name, mimeType: type === "audio/mp3" ? "audio/mpeg" : type, data: await blobToBase64(blob) }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data.ok) throw new Error(data.error || `Upload failed (${res.status})`);
  return data.url as string;
}

/** Uploads a .ttf / .otf / .woff / .woff2 font as-is (no processing). */
export async function uploadFont(file: File, mimeType: string): Promise<string> {
  if (file.size > 4 * 1024 * 1024) throw new Error("Font file is larger than 4 MB.");
  const res = await fetch("/api/admin/upload", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name: file.name, mimeType, data: await blobToBase64(file) }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data.ok) {
    const old = /not allowed/i.test(String(data.error));
    throw new Error(old ? "Your Google Apps Script doesn’t accept fonts yet. Paste the new google-apps-script/Code.gs and redeploy it (New version)." : data.error || `Upload failed (${res.status})`);
  }
  return data.url as string;
}
