// Shrink oversized originals in public/images so every deployment stays small.
// next/image serves resized AVIF/WebP to visitors, so originals only need to be
// large enough for the biggest rendered size. Run: node scripts/optimize-images.mjs
import { readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const ROOT = path.resolve(import.meta.dirname, "..");
const PUBLIC = path.join(ROOT, "public");
const MANIFEST = path.join(ROOT, "src/content/images.json");
const MAX_EDGE = 2400;

async function* walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) yield* walk(full);
    else if (/\.(jpe?g|png)$/i.test(entry.name)) yield full;
  }
}

const manifest = JSON.parse(await readFile(MANIFEST, "utf8"));
let before = 0;
let after = 0;

for await (const file of walk(path.join(PUBLIC, "images"))) {
  const input = await readFile(file);
  const { width, height } = await sharp(input).metadata();
  let pipeline = sharp(input).rotate();
  if (Math.max(width, height) > MAX_EDGE) {
    pipeline = pipeline.resize(MAX_EDGE, MAX_EDGE, { fit: "inside" });
  }
  pipeline = /\.png$/i.test(file)
    ? pipeline.png({ compressionLevel: 9, palette: true, quality: 90 })
    : pipeline.jpeg({ quality: 82, mozjpeg: true });
  const { data, info } = await pipeline.toBuffer({ resolveWithObject: true });

  before += input.length;
  // Keep the original when re-encoding would not make it meaningfully smaller.
  if (data.length > input.length * 0.9) {
    after += input.length;
    continue;
  }
  await writeFile(file, data);
  after += data.length;

  const key = "/" + path.relative(PUBLIC, file).split(path.sep).join("/");
  if (manifest[key]) manifest[key] = { w: info.width, h: info.height };
  console.log(`${key}  ${(input.length / 1024) | 0}KB -> ${(data.length / 1024) | 0}KB`);
}

await writeFile(MANIFEST, JSON.stringify(manifest, null, 1) + "\n");
console.log(`\nTotal ${(before / 1048576).toFixed(1)}MB -> ${(after / 1048576).toFixed(1)}MB`);
