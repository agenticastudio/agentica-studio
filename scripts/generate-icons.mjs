import sharp from "sharp";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { writeFileSync } from "node:fs";

const __dirname = dirname(fileURLToPath(import.meta.url));
const pub = join(__dirname, "..", "public");
const src = join(pub, "logo-icon.png");
const bg = "#0a0b0e";

async function generate(size, outName) {
  await sharp(src)
    .resize(size, size, { fit: "contain", background: bg })
    .flatten({ background: bg })
    .png()
    .toFile(join(pub, outName));
  console.log(`wrote ${outName}`);
}

await generate(192, "icon-192.png");
await generate(512, "icon-512.png");

const favBuf = await sharp(src)
  .resize(32, 32, { fit: "contain", background: bg })
  .flatten({ background: bg })
  .png()
  .toBuffer();
writeFileSync(join(pub, "favicon.ico"), favBuf);
console.log("wrote favicon.ico (32x32 PNG)");
