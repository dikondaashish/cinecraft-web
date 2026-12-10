// Turns the source photographs in .photo-src/ into sized WebP files in public/assets/img/
// and writes src/lib/photos.generated.json (width, height, sizes and credits for each).
// Run: node scripts/build-photos.mjs   (re-run after adding or replacing a photograph)
//
// To use your own photograph instead of a stand-in: drop a JPEG at .photo-src/<id>.jpg
// (keep the id, or add a new one to src/lib/photos.ts) and set its credit to "client" in
// .photo-src/credits.json. Then run this script again.
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import crypto from "node:crypto";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const srcDir = path.join(root, ".photo-src");
const outDir = path.join(root, "public/assets/img");
const widths = [640, 960, 1280, 1920];
fs.mkdirSync(outDir, { recursive: true });

// credits from the stand-in search (Wikimedia Commons), keyed by id
let found = {};
try {
  const f = JSON.parse(fs.readFileSync(path.join(root, ".taste-skill/found.json"), "utf8"));
  found = Object.fromEntries(f.photos.map((p) => [p.id, p]));
} catch {}
let own = {};
try { own = JSON.parse(fs.readFileSync(path.join(srcDir, "credits.json"), "utf8")); } catch {}

const out = {};
for (const file of fs.readdirSync(srcDir).filter((f) => /\.(jpe?g|png|webp)$/i.test(f)).sort()) {
  const id = file.replace(/\.[^.]+$/, "");
  const img = sharp(path.join(srcDir, file)).rotate();
  const meta = await img.metadata();
  const w0 = meta.width, h0 = meta.height;
  // a short hash of the source in every file name: a replaced photograph gets new names, so the
  // year-long browser cache on /assets/img (next.config.ts) never serves the old one
  const hash = crypto.createHash("sha1").update(fs.readFileSync(path.join(srcDir, file))).digest("hex").slice(0, 8);
  for (const old of fs.readdirSync(outDir).filter((f) => f.startsWith(`photo-${id}-`) && !f.startsWith(`photo-${id}-${hash}-`))) {
    fs.unlinkSync(path.join(outDir, old));
  }
  const sizes = [];
  for (const w of widths) {
    // a source between two widths also gets a file at its own full width
    if (w > w0 && sizes.length && sizes[sizes.length - 1].w >= w0) break;
    const width = Math.min(w, w0);
    const name = `photo-${id}-${hash}-${width}.webp`;
    await sharp(path.join(srcDir, file)).rotate().resize({ width }).webp({ quality: width >= 1280 ? 70 : 74 }).toFile(path.join(outDir, name));
    sizes.push({ w: width, src: `/assets/img/${name}`, kb: Math.round(fs.statSync(path.join(outDir, name)).size / 1024) });
    if (width === w0) break;
  }
  // a tiny average colour behind the photograph while it loads
  const { dominant } = await sharp(path.join(srcDir, file)).stats();
  const c = found[id];
  out[id] = {
    width: w0,
    height: h0,
    sizes,
    color: `rgb(${dominant.r} ${dominant.g} ${dominant.b})`,
    credit: own[id] || (c ? { by: c.by, licence: c.licence, licenceUrl: c.licenceUrl, page: c.page, source: "Wikimedia Commons", title: c.alt } : null),
    standIn: !own[id],
  };
  console.log(id, w0 + "x" + h0, sizes.map((s) => `${s.w}:${s.kb}KB`).join(" "));
}
fs.writeFileSync(path.join(root, "src/lib/photos.generated.json"), JSON.stringify(out, null, 1));
console.log("wrote", Object.keys(out).length, "photographs");
