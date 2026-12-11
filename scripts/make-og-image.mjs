import fs from "fs";
import path from "path";
import sharp from "sharp";

const WIDTH = 1200;
const HEIGHT = 630;

async function main() {
  const bgPath = path.join(process.cwd(), "public", "gallery", "services", "outdoor", "outdoor.webp");
  const logoPath = path.join(process.cwd(), "public", "logo.png");
  const outDir = path.join(process.cwd(), "public", "og");
  const outPath = path.join(outDir, "default.jpg");

  fs.mkdirSync(outDir, { recursive: true });

  // Resize logo to 380px wide preserving aspect ratio
  const logoBuffer = await sharp(logoPath).resize({ width: 380 }).png().toBuffer();
  const logoMeta = await sharp(logoBuffer).metadata();
  const pillW = logoMeta.width + 40; // 20px padding each side
  const pillH = logoMeta.height + 40;

  // Background resized to cover 1200x630, anchored right and slightly toward top
  const bgMeta = await sharp(bgPath).metadata();
  const scaledHeight = Math.round((WIDTH / bgMeta.width) * bgMeta.height);
  const topCrop = Math.max(0, Math.min(scaledHeight - HEIGHT, Math.round((scaledHeight - HEIGHT) * 0.25)));

  const bgBuffer = await sharp(bgPath)
    .resize({ width: WIDTH })
    .extract({ left: 0, top: topCrop, width: WIDTH, height: HEIGHT })
    .toBuffer();

  const overlaySvg = `
<svg xmlns="http://www.w3.org/2000/svg" width="${WIDTH}" height="${HEIGHT}" viewBox="0 0 ${WIDTH} ${HEIGHT}">
  <defs>
    <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="rgb(0,0,0)" stop-opacity="0.88" />
      <stop offset="50%" stop-color="rgb(0,0,0)" stop-opacity="0.70" />
      <stop offset="80%" stop-color="rgb(0,0,0)" stop-opacity="0.15" />
      <stop offset="100%" stop-color="rgb(0,0,0)" stop-opacity="0" />
    </linearGradient>
  </defs>

  <rect x="0" y="0" width="${WIDTH}" height="${HEIGHT}" fill="url(#bgGrad)" />

  <!-- White rounded pill behind logo -->
  <rect x="64" y="70" width="${pillW}" height="${pillH}" rx="14" ry="14" fill="#ffffff" />

  <!-- Red accent bar -->
  <rect x="64" y="250" width="90" height="8" fill="#ED1D26" />

  <!-- Text -->
  <text x="64" y="330" font-family="Arial, Helvetica, sans-serif" font-size="58" font-weight="bold" fill="#ffffff">Custom Signs, Channel</text>
  <text x="64" y="398" font-family="Arial, Helvetica, sans-serif" font-size="58" font-weight="bold" fill="#ffffff">Letters &amp; Vehicle Wraps</text>
  <text x="64" y="460" font-family="Arial, Helvetica, sans-serif" font-size="32" font-weight="normal" fill="#e5e5e5">Design · Permits · Fabrication · Install</text>
  <text x="64" y="550" font-family="Arial, Helvetica, sans-serif" font-size="34" font-weight="bold" fill="#ffffff" xml:space="preserve">Edmonton, AB  ·  (780) 437-7790</text>
</svg>`.trim();

  await sharp(bgBuffer)
    .composite([
      { input: Buffer.from(overlaySvg), top: 0, left: 0 },
      { input: logoBuffer, top: 70 + 20, left: 64 + 20 },
    ])
    .jpeg({ quality: 85, mozjpeg: true })
    .toFile(outPath);

  const stats = fs.statSync(outPath);
  const outMeta = await sharp(outPath).metadata();
  console.log(`Generated ${outPath}: ${outMeta.width}x${outMeta.height}, ${(stats.size / 1024).toFixed(1)} KB (${stats.size} bytes)`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
