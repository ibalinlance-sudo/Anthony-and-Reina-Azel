// Lists the optimized photos in public/images/portrait and public/images/landscape
// so the dashboard can pick from them. Only .webp files are listed (run `pnpm images:webp <folder>`
// to make them from new .jpg/.png originals).
import fs from "fs";
import path from "path";

export type Library = { portrait: string[]; landscape: string[] };

const natural = new Intl.Collator(undefined, { numeric: true, sensitivity: "base" });

function list(folder: "portrait" | "landscape"): string[] {
  const dir = path.join(process.cwd(), "public", "images", folder);
  try {
    return fs.readdirSync(dir)
      .filter((f) => f.toLowerCase().endsWith(".webp"))
      .sort(natural.compare)
      .map((f) => encodeURI(`/images/${folder}/${f}`)); // spaces would break <img srcset>
  } catch {
    return [];
  }
}

export function getLibrary(): Library {
  return { portrait: list("portrait"), landscape: list("landscape") };
}
