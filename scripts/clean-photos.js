// Shrinks the photos in src/photos and removes hidden data such as GPS location. Run before committing new photos.
import fs from "node:fs";
import sharp from "sharp";

const dir = "src/photos";
for (const file of fs.readdirSync(dir).filter((f) => /\.(jpe?g|png|webp)$/i.test(f))) {
  const path = `${dir}/${file}`;
  const image = sharp(fs.readFileSync(path));
  const { exif, xmp, iptc, width, height } = await image.metadata();
  if (!exif && !xmp && !iptc && Math.max(width, height) <= 2000) continue;
  const out = await image.rotate().resize({ width: 2000, height: 2000, fit: "inside", withoutEnlargement: true }).toBuffer();
  fs.writeFileSync(path, out);
  console.log(`Cleaned ${path}`);
}
