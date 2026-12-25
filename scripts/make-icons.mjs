// One-off: resize the brand logo into app icons. Run: node scripts/make-icons.mjs <path-to-Logo.png>
import sharp from "sharp";

const src = process.argv[2];
if (!src) throw new Error("Pass the source logo path as the first argument.");

const jobs = [
  ["app/icon.png", 512],
  ["app/apple-icon.png", 180],
  ["public/icon-192.png", 192],
  ["public/icon-512.png", 512],
  ["public/logo.png", 256],
];
for (const [out, size] of jobs) {
  await sharp(src).resize(size, size).png({ compressionLevel: 9 }).toFile(out);
  console.log("wrote", out);
}
