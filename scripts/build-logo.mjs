import sharp from 'sharp';
// Builds the logo files from brand-src/logo-original.webp (the logo on black): node scripts/build-logo.mjs
const SRC = process.argv[2] || "brand-src/logo-original.webp", OUT = process.argv[3] || "public/brand";
const { data, info } = await sharp(SRC).removeAlpha().raw().toBuffer({ resolveWithObject: true });
const { width: W, height: H } = info;
// black ground -> transparent: alpha is the brightest channel, colour un-premultiplied
const rgba = Buffer.alloc(W * H * 4);
const red = [0, 0, 0, 0];
for (let i = 0, j = 0; i < data.length; i += 3, j += 4) {
  const r = data[i], g = data[i + 1], b = data[i + 2];
  const a = Math.max(r, g, b);
  rgba[j + 3] = a < 18 ? 0 : a;
  const k = a ? 255 / a : 0;
  rgba[j] = Math.min(255, r * k); rgba[j + 1] = Math.min(255, g * k); rgba[j + 2] = Math.min(255, b * k);
  if (r > 180 && g < 40 && b < 40) { red[0] += r; red[1] += g; red[2] += b; red[3]++; }
}
console.log('logo red', red.slice(0, 3).map(v => Math.round(v / red[3]).toString(16).padStart(2, '0')).join(''));
const img = () => sharp(rgba, { raw: { width: W, height: H, channels: 4 } });
// bounds of the parts: whole lockup, lockup without the tagline, camera mark only
const bbox = async (x0, y0, x1, y1) => {
  let minx = W, miny = H, maxx = 0, maxy = 0;
  for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) if (rgba[(y * W + x) * 4 + 3] > 40) {
    if (x < minx) minx = x; if (x > maxx) maxx = x; if (y < miny) miny = y; if (y > maxy) maxy = y; }
  return { left: minx, top: miny, width: maxx - minx + 1, height: maxy - miny + 1 };
};
const full = await bbox(0, 0, W, H);
const lock = await bbox(0, 0, W, 735);
const mark = await bbox(0, 0, 930, 735);
console.log({ full, lock, mark });
await img().extract(full).resize({ width: 1200 }).webp({ quality: 92, alphaQuality: 100 }).toFile(`${OUT}/logo-full.webp`);
// the bar's logo at 1x and 2x of its 46px height (38px on a phone)
for (const h of [50, 100]) await img().extract(lock).resize({ height: h }).webp({ quality: 92, alphaQuality: 100 }).toFile(`${OUT}/logo-${h}.webp`);
await img().extract(lock).resize({ height: 168 }).png({ compressionLevel: 9 }).toFile(`${OUT}/logo.png`);
// app icons: the lockup (no tagline) on the logo's black; the tab icon stays public/icon.svg, the camera
// mark redrawn as a vector, because the lockup's words cannot be read at 16-48px
const markBuf = await img().extract(lock).png().toBuffer();
for (const [size, file, round] of [[512, 'icon-512.png', 0], [192, 'icon-192.png', 0], [180, 'apple-icon.png', 0]]) {
  const inner = Math.round(size * 0.84);
  const m = await sharp(markBuf).resize({ width: inner, height: inner, fit: 'inside' }).png().toBuffer();
  const meta = await sharp(m).metadata();
  const bg = round
    ? Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}"><rect width="${size}" height="${size}" rx="${size * 0.22}" fill="#0b0b0b"/></svg>`)
    : { create: { width: size, height: size, channels: 4, background: '#0b0b0b' } };
  const base = round ? sharp(bg) : sharp(bg);
  await base.composite([{ input: m, left: Math.round((size - meta.width) / 2), top: Math.round((size - meta.height) / 2) }]).png().toFile(`public/${file}`);
}
