// Converts the original photos in public/images/portrait (mobile) and
// public/images/landscape (desktop) into small WebP files in public/images.
// Edit MAP and THUMBS to change which photo goes where. Run: pnpm images
import sharp from 'sharp';
import fs from 'fs';
import path from 'path';

// Finds "couples (n)" in the folder with any of these extensions.
const EXTS = ['jpg', 'jpeg', 'png', 'webp'];
const find = (dir, n) => {
  for (const ext of EXTS) {
    const file = `${dir}/couples (${n}).${ext}`;
    if (fs.existsSync(file)) return file;
  }
  console.error(`Missing photo: ${dir}/couples (${n}).{${EXTS.join(',')}}`);
  process.exit(1);
};
const M = (n) => find('public/images/portrait', n);
const D = (n) => find('public/images/landscape', n);

// name -> { m: mobile (portrait) source, d: desktop (landscape) source }
const MAP = {
  loader:    { d: D(4) },
  hero:      { m: M(6), d: D(1) },
  savedate:  { m: M(1), d: D(6) },
  ceremony:  { d: D(7) },
  reception: { d: D(2) },
  dresscode: { m: M(4), d: D(5) },
  entourage: { m: M(5), d: D(7) },
  polaroid:  { m: M(2) },
  rsvp:      { m: M(7), d: D(6) },
  thanks:    { m: M(3), d: D(3) },
  // gallery
  g1: { m: M(6) }, g2: { d: D(1) }, g3: { m: M(2) }, g4: { d: D(6) },
  g5: { m: M(5) }, g6: { d: D(5) }, g7: { m: M(4) }, g8: { d: D(2) },
  g9: { m: M(7) }, g10: { d: D(7) }, g11: { m: M(1) }, g12: { d: D(4) },
};

const out = 'public/images';
fs.mkdirSync(out, { recursive: true });

for (const [name, src] of Object.entries(MAP)) {
  for (const [kind, file] of Object.entries(src)) {
    const width = kind === 'm' ? 1080 : 2000;
    const dest = path.join(out, `${name}-${kind}.webp`);
    await sharp(file).rotate().resize({ width, withoutEnlargement: true }).webp({ quality: 72 }).toFile(dest);
    console.log(dest, Math.round(fs.statSync(dest).size / 1024) + 'K');
  }
}

// Small prints for the opening-screen collage (c1..c12)
const THUMBS = [M(6), D(1), M(1), D(6), M(5), D(7), M(2), M(7), D(2), M(4), D(5), M(3)];
for (const [i, file] of THUMBS.entries()) {
  const dest = path.join(out, `c${i + 1}.webp`);
  await sharp(file).rotate().resize({ width: 520, withoutEnlargement: true }).webp({ quality: 70 }).toFile(dest);
  console.log(dest, Math.round(fs.statSync(dest).size / 1024) + 'K');
}
