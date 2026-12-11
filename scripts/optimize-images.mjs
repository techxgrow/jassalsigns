import fs from "fs";
import path from "path";
import sharp from "sharp";

const PUBLIC_DIR = path.join(process.cwd(), "public");
const SIZE_THRESHOLD = 150 * 1024; // 150 KB
const MAX_WIDTH = 1600;
const QUALITY = 78;

function walk(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...walk(fullPath));
    } else if (entry.isFile()) {
      files.push(fullPath);
    }
  }
  return files;
}

async function main() {
  const allFiles = walk(PUBLIC_DIR);
  const targets = allFiles.filter((f) => {
    const ext = path.extname(f).toLowerCase();
    if (![".png", ".jpg", ".jpeg"].includes(ext)) return false;
    return fs.statSync(f).size > SIZE_THRESHOLD;
  });

  let totalBefore = 0;
  let totalAfter = 0;
  let converted = 0;
  const failed = [];

  for (const filePath of targets) {
    const beforeSize = fs.statSync(filePath).size;
    const parsed = path.parse(filePath);
    const webpPath = path.join(parsed.dir, `${parsed.name}.webp`);

    try {
      await sharp(filePath, { failOn: "none" })
        .rotate()
        .resize({ width: MAX_WIDTH, withoutEnlargement: true })
        .webp({ quality: QUALITY })
        .toFile(webpPath);

      const afterSize = fs.statSync(webpPath).size;
      totalBefore += beforeSize;
      totalAfter += afterSize;
      converted++;
    } catch (err) {
      failed.push({ file: path.relative(PUBLIC_DIR, filePath), error: err.message });
    }
  }

  const toMB = (bytes) => (bytes / (1024 * 1024)).toFixed(2);
  console.log(`Converted ${converted} images (>150 KB) to WebP.`);
  if (failed.length > 0) {
    console.log(`Failed (${failed.length}):`);
    failed.forEach((f) => console.log(`  - ${f.file}: ${f.error}`));
  }
  console.log(`Total before (originals >150 KB): ${toMB(totalBefore)} MB (${totalBefore} bytes)`);
  console.log(`Total after (generated .webp):    ${toMB(totalAfter)} MB (${totalAfter} bytes)`);
  console.log(`Savings: ${toMB(totalBefore - totalAfter)} MB (${(((totalBefore - totalAfter) / totalBefore) * 100).toFixed(1)}%)`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
