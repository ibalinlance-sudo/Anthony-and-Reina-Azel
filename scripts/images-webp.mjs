// Compress images and convert them to WebP.
//
// Usage:
//   pnpm images:webp                      # converts images in public/images
//   pnpm images:webp public/photos        # converts images in another folder
//   pnpm images:webp public/photos --out public/images --quality 80 --width 1600
//   pnpm images:webp --force              # re-convert even if the .webp is up to date
//   pnpm images:webp --delete             # remove the original after converting
//
// Options:
//   --out <dir>       where to write .webp files (default: next to each original)
//   --quality <1-100> WebP quality (default: 75)
//   --width <px>      max width; larger images are scaled down (default: 2000, 0 = no resize)
//   --force           overwrite existing .webp files
//   --delete          delete originals after a successful conversion
//
// Folders are scanned recursively. Supported: jpg, jpeg, png, gif, tif, tiff, avif, heic, heif.
import sharp from 'sharp';
import fs from 'fs';
import path from 'path';

const EXTS = new Set(['.jpg', '.jpeg', '.png', '.gif', '.tif', '.tiff', '.avif', '.heic', '.heif']);

function parseArgs(argv) {
  const opts = { input: 'public/images', out: null, quality: 75, width: 2000, force: false, delete: false };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--out') opts.out = argv[++i];
    else if (a === '--quality') opts.quality = Number(argv[++i]);
    else if (a === '--width') opts.width = Number(argv[++i]);
    else if (a === '--force') opts.force = true;
    else if (a === '--delete') opts.delete = true;
    else if (a.startsWith('--')) throw new Error(`Unknown option: ${a}`);
    else opts.input = a;
  }
  if (!Number.isInteger(opts.quality) || opts.quality < 1 || opts.quality > 100) {
    throw new Error('--quality must be a whole number from 1 to 100');
  }
  if (!Number.isInteger(opts.width) || opts.width < 0) {
    throw new Error('--width must be a whole number (0 = no resize)');
  }
  return opts;
}

function* walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) yield* walk(full);
    else if (EXTS.has(path.extname(entry.name).toLowerCase())) yield full;
  }
}

const kb = (bytes) => `${Math.round(bytes / 1024)}K`;

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  const inputRoot = path.resolve(opts.input);
  if (!fs.existsSync(inputRoot) || !fs.statSync(inputRoot).isDirectory()) {
    throw new Error(`Input folder not found: ${opts.input}`);
  }

  let converted = 0, skipped = 0, failed = 0, before = 0, after = 0;

  for (const file of walk(inputRoot)) {
    const rel = path.relative(inputRoot, file);
    const destDir = opts.out ? path.join(path.resolve(opts.out), path.dirname(rel)) : path.dirname(file);
    const dest = path.join(destDir, path.basename(file, path.extname(file)) + '.webp');

    const srcStat = fs.statSync(file);
    if (!opts.force && fs.existsSync(dest) && fs.statSync(dest).mtimeMs >= srcStat.mtimeMs) {
      skipped++;
      continue;
    }

    try {
      fs.mkdirSync(destDir, { recursive: true });
      let img = sharp(file, { animated: path.extname(file).toLowerCase() === '.gif' }).rotate();
      if (opts.width > 0) img = img.resize({ width: opts.width, withoutEnlargement: true });
      await img.webp({ quality: opts.quality, effort: 6 }).toFile(dest);

      const outSize = fs.statSync(dest).size;
      before += srcStat.size;
      after += outSize;
      converted++;
      const saved = Math.round((1 - outSize / srcStat.size) * 100);
      console.log(`✔ ${path.relative(process.cwd(), dest)}  ${kb(srcStat.size)} → ${kb(outSize)} (${saved}% smaller)`);

      if (opts.delete) fs.unlinkSync(file);
    } catch (err) {
      failed++;
      console.error(`✖ ${path.relative(process.cwd(), file)}: ${err.message}`);
    }
  }

  console.log(`\nDone: ${converted} converted, ${skipped} skipped (already up to date), ${failed} failed.`);
  if (converted) console.log(`Total: ${kb(before)} → ${kb(after)} (${Math.round((1 - after / before) * 100)}% smaller)`);
  if (failed) process.exitCode = 1;
}

main().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
