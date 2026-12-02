/**
 * Optimizes every usable scraped image into public/img/ (max 2560 px long edge,
 * progressive mozjpeg; next/image then serves AVIF/WebP at the right size) and
 * writes content/images.json: { [scrapeFile]: { src, width, height, blur, alt } }.
 * Blur placeholders are 16 px previews generated from the image itself.
 * Stock, landscape-context and theme-demo images are skipped (see scrape/assets/manifest.json flags).
 */
import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const SITE = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/(\w:)/, "$1")), "..");
const SCRAPE = path.resolve(SITE, "..", "scrape");
const SKIP = ["stock", "context-stock", "template-demo", "document"];
/* Not project images but used by the site (execution photos, logo study). */
const ALSO = (m) => m.flags.includes("site-photo") || m.file === "_site/LOGO-FIRMA-1.jpg";

const manifest = JSON.parse(await fs.readFile(path.join(SCRAPE, "assets", "manifest.json"), "utf8"));
const projects = JSON.parse(await fs.readFile(path.join(SCRAPE, "projects", "index.json"), "utf8"));
const used = new Set();
for (const p of projects) {
  const full = JSON.parse(await fs.readFile(path.join(SCRAPE, "projects", `${p.slug}.json`), "utf8"));
  full.images.forEach((i) => i.file && used.add(i.file));
}
const out = {};
let n = 0;
const list = manifest.filter((m) => m.file && m.width && !m.flags.some((f) => SKIP.includes(f)) && (used.has(m.file) || ALSO(m)));
const slugify = (s) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9.]+/g, "-").replace(/-+/g, "-").replace(/^-|-$/g, "");
for (const m of list) {
  const dir = m.file.split("/")[0].replace(/^_/, "");
  const base = slugify(path.basename(m.file).replace(/\.\w+$/, "")).slice(0, 60);
  const rel = `/img/${dir}/${base}.jpg`;
  const dest = path.join(SITE, "public", rel);
  await fs.mkdir(path.dirname(dest), { recursive: true });
  const src = path.join(SCRAPE, "assets", m.file);
  const img = sharp(src).rotate();
  const meta = await img.metadata();
  const pipeline = img.resize({ width: 2560, height: 2560, fit: "inside", withoutEnlargement: true }).flatten({ background: "#ffffff" });
  const info = await pipeline.jpeg({ quality: 82, mozjpeg: true, progressive: true }).toFile(dest);
  const blurBuf = await sharp(src).resize(16, 16, { fit: "inside" }).flatten({ background: "#ffffff" }).jpeg({ quality: 50 }).toBuffer();
  out[m.file] = { src: rel, width: info.width, height: info.height, blur: `data:image/jpeg;base64,${blurBuf.toString("base64")}`, alt: m.alt || "", origWidth: meta.width, origHeight: meta.height };
  if (++n % 25 === 0) console.log(n, "/", list.length);
}
await fs.mkdir(path.join(SITE, "content"), { recursive: true });
await fs.writeFile(path.join(SITE, "content", "images.json"), JSON.stringify(out, null, 1));
console.log(`${n} images → public/img`);
