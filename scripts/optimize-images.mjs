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
  loader:    { d: D(31) },
  hero:      { m: M(14), d: D(2) },
  savedate:  { m: M(5), d: D(10) },
  ceremony:  { d: D(34) },
  reception: { d: D(13) },
  dresscode: { m: M(9), d: D(15) },
  entourage: { m: M(8), d: D(25) },
  polaroid:  { m: M(7) },
  rsvp:      { m: M(12), d: D(29) },
  thanks:    { m: M(2), d: D(38) },
  // gallery
  g1: { m: M(1) }, g2: { d: D(20) }, g3: { m: M(6) }, g4: { d: D(28) },
  g5: { m: M(15) }, g6: { d: D(11) }, g7: { m: M(4) }, g8: { d: D(35) },
  g9: { m: M(10) }, g10: { d: D(37) }, g11: { m: M(3) }, g12: { d: D(36) },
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
const THUMBS = [M(1), D(20), M(3), D(28), M(15), D(36), M(6), M(13), D(33), M(4), D(35), M(10)];
for (const [i, file] of THUMBS.entries()) {
  const dest = path.join(out, `c${i + 1}.webp`);
  await sharp(file).rotate().resize({ width: 520, withoutEnlargement: true }).webp({ quality: 70 }).toFile(dest);
  console.log(dest, Math.round(fs.statSync(dest).size / 1024) + 'K');
}
