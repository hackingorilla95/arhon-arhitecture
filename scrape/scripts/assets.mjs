/**
 * ARHON — Phase 1 asset downloader.
 * Reads pages/*.json + the WP media library (raw/media-*.json), downloads every
 * image used on the site at ORIGINAL resolution (WP size suffixes stripped,
 * falling back to the largest available), plus logo, favicon and documents.
 * Writes assets/<slug>/..., assets/manifest.json (deduped by sha1) and
 * contact sheets in assets/_contact/.
 *
 * Usage (from scrape/): node scripts/assets.mjs [--all]   (--all also downloads unused library items)
 */
import crypto from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/(\w:)/, "$1")), "..");
const UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36";
const ALL = process.argv.includes("--all");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const IMG_RE = /\.(jpe?g|png|webp|gif|avif|svg)$/i;
/* "-1024x683", "-scaled", "-e1730049449546" are WordPress derivatives of one upload. */
const stripSize = (u) => u.replace(/-\d+x\d+(?=\.\w+$)/, "").replace(/-scaled(?=[.-])/, "").replace(/-e\d{10,}(?=[.-])/, "");
const baseKey = (u) => decodeURIComponent(stripSize(u).split("/uploads/")[1] ?? u).toLowerCase();

const STOCK = /(faber|stock|shutter|deposit|freepik|pexels|unsplash|istock|adobestock|pixabay|getty|dreamstime|consiliu|numit|portrait|business-?man|woman|people)/i;
function classify(file) {
  const f = file.toLowerCase();
  if (/logo/.test(f)) return "logo";
  if (/(^|[-_/])(plan|pla-|plansa|releveu|parter-plan|plan-)/.test(f) || /-plan[-_.]/.test(f)) return "plan";
  if (/(sectiune|section|sectiuni)/.test(f)) return "section";
  if (/(fatad|facade|elevation)/.test(f)) return "facade";
  if (/(santier|executie|foto|photo|img_\d|dsc|whatsapp|pxl_)/.test(f)) return "photo";
  if (/(icon|pictogram|svg$)/.test(f)) return "icon";
  if (/(randare|render|3d|living|dormitor|bucatarie|interior|exterior|casa|vila|bloc|hala|hotel|duplex|locuint|ansamblu|scoala|gradinit|imobil|showroom|spa)/.test(f)) return "render";
  return "unknown";
}

async function tryFetch(url) {
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const res = await fetch(url, { headers: { "User-Agent": UA } });
      if (res.status === 404) return null;
      if (!res.ok) throw new Error(String(res.status));
      const type = res.headers.get("content-type") || "";
      if (!/image|pdf|officedocument|msword|octet/.test(type)) return null;
      return Buffer.from(await res.arrayBuffer());
    } catch {
      await sleep(800 * (attempt + 1));
    }
  }
  return null;
}

async function main() {
  const pagesDir = path.join(ROOT, "pages");
  const pageFiles = (await fs.readdir(pagesDir)).filter((f) => f.endsWith(".json"));
  const pages = await Promise.all(pageFiles.map(async (f) => JSON.parse(await fs.readFile(path.join(pagesDir, f), "utf8"))));

  /* WP media library: original_image gives the true upload when WP made a -scaled copy. */
  const library = [];
  for (const f of (await fs.readdir(path.join(ROOT, "raw"))).filter((f) => /^media-\d+\.json$/.test(f))) library.push(...JSON.parse(await fs.readFile(path.join(ROOT, "raw", f), "utf8")));
  const libByKey = new Map();
  for (const m of library) {
    const src = m.source_url;
    const orig = m.media_details?.original_image ? src.replace(/[^/]+$/, m.media_details.original_image) : null;
    libByKey.set(baseKey(src), { id: m.id, src, orig, alt: m.alt_text, title: m.title?.rendered, mime: m.mime_type, w: m.media_details?.width, h: m.media_details?.height });
  }

  /* Gather every used image. Region "content" wins for the folder; chrome goes to _site. */
  const wanted = new Map();
  for (const p of pages) {
    if (p.status !== 200 || !p.images) continue;
    for (const im of p.images) {
      const urls = [im.original, im.largest, im.src].filter((u) => u && IMG_RE.test(u.split("?")[0]) && u.includes("arhon.ro"));
      if (!urls.length) continue;
      const key = baseKey(urls[0]);
      const w = wanted.get(key) ?? { key, candidates: new Set(), usedOn: new Set(), alts: new Set(), contexts: new Set(), regions: new Set() };
      urls.forEach((u) => w.candidates.add(u));
      w.usedOn.add(p.slug);
      if (im.alt) w.alts.add(im.alt);
      w.contexts.add(im.context);
      w.regions.add(im.region);
      wanted.set(key, w);
    }
  }
  /* Logo variants and favicon/site icons. */
  for (const m of library) if (/logo/i.test(m.source_url)) {
    const key = baseKey(m.source_url);
    if (!wanted.has(key)) wanted.set(key, { key, candidates: new Set([m.source_url]), usedOn: new Set(["_brand"]), alts: new Set(), contexts: new Set(["library-logo"]), regions: new Set(["header"]) });
  }
  const homeHtml = await (await fetch("https://www.arhon.ro/", { headers: { "User-Agent": UA } })).text();
  for (const m of homeHtml.matchAll(/<link[^>]+rel="(?:icon|apple-touch-icon|shortcut icon)"[^>]+href="([^"]+)"/g)) {
    const key = baseKey(m[1]);
    if (!wanted.has(key)) wanted.set(key, { key, candidates: new Set([m[1]]), usedOn: new Set(["_brand"]), alts: new Set(), contexts: new Set(["favicon"]), regions: new Set(["head"]) });
  }
  /* Documents (PDF/DOCX) from the library + any linked from pages. */
  const docs = library.filter((m) => !m.mime_type.startsWith("image/") && !m.mime_type.startsWith("video/"));
  for (const p of pages) for (const l of p.links ?? []) if (/\.(pdf|docx?|xlsx?)$/i.test(l.href) && !docs.some((d) => d.source_url === l.href)) docs.push({ source_url: l.href, mime_type: "document", title: { rendered: l.label } });

  const unused = library.filter((m) => m.mime_type.startsWith("image/") && !wanted.has(baseKey(m.source_url)));
  if (ALL) for (const m of unused) wanted.set(baseKey(m.source_url), { key: baseKey(m.source_url), candidates: new Set([m.source_url]), usedOn: new Set(["_library-unused"]), alts: new Set(), contexts: new Set(["library"]), regions: new Set(["none"]) });

  console.log(`${wanted.size} images to fetch, ${docs.length} documents, ${unused.length} unused library images${ALL ? " (downloading)" : " (listed only)"}`);

  const manifest = [];
  const bySha = new Map();
  const items = [...wanted.values()];
  let i = 0;
  const worker = async () => {
    while (i < items.length) {
      const w = items[i++];
      const lib = libByKey.get(w.key);
      const cands = [...w.candidates];
      const order = [...new Set([lib?.orig, ...cands.map(stripSize), lib?.src, ...cands].filter(Boolean))];
      let buf = null;
      let used = null;
      for (const u of order) {
        await sleep(300 + Math.random() * 200);
        buf = await tryFetch(u);
        if (buf) {
          used = u;
          break;
        }
      }
      if (!buf) {
        manifest.push({ file: null, sourceUrl: cands[0], usedOn: [...w.usedOn], flags: ["broken"], kind: classify(cands[0]) });
        console.log("BROKEN", cands[0]);
        continue;
      }
      const sha1 = crypto.createHash("sha1").update(buf).digest("hex");
      if (bySha.has(sha1)) {
        const prev = bySha.get(sha1);
        w.usedOn.forEach((s) => prev.usedOn.includes(s) || prev.usedOn.push(s));
        prev.duplicateSources.push(used);
        continue;
      }
      const content = [...w.usedOn].filter((s) => !s.startsWith("_"));
      const folder = w.regions.has("content") ? content[0] ?? [...w.usedOn][0] : w.usedOn.has("_brand") || w.regions.has("header") ? "_site" : content[0] ?? "_site";
      const name = decodeURIComponent(used.split("/").pop().split("?")[0]).replace(/[^\w.-]+/g, "-");
      const rel = path.posix.join(folder, name);
      await fs.mkdir(path.join(ROOT, "assets", folder), { recursive: true });
      await fs.writeFile(path.join(ROOT, "assets", rel), buf);
      let width = null;
      let height = null;
      try {
        const meta = await sharp(buf).metadata();
        width = meta.width;
        height = meta.height;
      } catch {}
      const kind = classify(name);
      const flags = [];
      if (width && Math.max(width, height) < 1600) flags.push("low-res");
      if (STOCK.test(name)) flags.push("stock-suspect");
      if (kind === "logo") flags.push("logo");
      if (["render", "photo", "plan"].includes(kind)) flags.push(kind);
      if (!w.usedOn.size || w.usedOn.has("_library-unused")) flags.push("unused");
      const entry = { file: rel, sourceUrl: used, width, height, bytes: buf.length, sha1, usedOn: [...w.usedOn], alt: [...w.alts][0] ?? lib?.alt ?? "", kind, flags, contexts: [...w.contexts], duplicateSources: [] };
      bySha.set(sha1, entry);
      manifest.push(entry);
      console.log(`${String(manifest.length).padStart(4)} ${width}x${height} ${rel}`);
    }
  };
  await Promise.all([worker(), worker()]);

  /* Documents. */
  for (const d of docs) {
    await sleep(350);
    const buf = await tryFetch(d.source_url);
    const name = decodeURIComponent(d.source_url.split("/").pop());
    if (buf) {
      await fs.mkdir(path.join(ROOT, "assets", "_docs"), { recursive: true });
      await fs.writeFile(path.join(ROOT, "assets", "_docs", name), buf);
    }
    manifest.push({ file: buf ? `_docs/${name}` : null, sourceUrl: d.source_url, bytes: buf?.length ?? 0, sha1: buf ? crypto.createHash("sha1").update(buf).digest("hex") : null, usedOn: [], alt: "", kind: "document", flags: buf ? ["document"] : ["broken"], title: d.title?.rendered });
  }
  for (const m of ALL ? [] : unused) manifest.push({ file: null, sourceUrl: m.source_url, width: m.media_details?.width, height: m.media_details?.height, bytes: m.media_details?.filesize ?? null, sha1: null, usedOn: [], alt: m.alt_text, kind: classify(m.source_url), flags: ["unused", "not-downloaded", ...(STOCK.test(m.source_url) ? ["stock-suspect"] : [])] });

  await fs.writeFile(path.join(ROOT, "assets", "manifest.json"), JSON.stringify(manifest, null, 1));
  await contactSheets(manifest.filter((m) => m.file && m.width));
  console.log(`manifest: ${manifest.length} entries`);
}

/* Contact sheets: 6 x 8 thumbnails per sheet, filename under each. */
async function contactSheets(list) {
  const dir = path.join(ROOT, "assets", "_contact");
  await fs.mkdir(dir, { recursive: true });
  const T = 260;
  const COLS = 6;
  const PER = 48;
  for (let s = 0; s * PER < list.length; s++) {
    const chunk = list.slice(s * PER, s * PER + PER);
    const rows = Math.ceil(chunk.length / COLS);
    const comps = [];
    for (const [n, m] of chunk.entries()) {
      const x = (n % COLS) * T;
      const y = Math.floor(n / COLS) * (T + 34);
      try {
        const thumb = await sharp(path.join(ROOT, "assets", m.file)).resize(T - 8, T - 8, { fit: "contain", background: "#222" }).png().toBuffer();
        comps.push({ input: thumb, left: x + 4, top: y + 4 });
      } catch {}
      const label = `${s * PER + n + 1} ${m.file}`.slice(0, 44).replace(/&/g, "&amp;").replace(/</g, "&lt;");
      const flag = m.flags.filter((f) => f !== "render").join(",");
      comps.push({ input: Buffer.from(`<svg width="${T}" height="34" xmlns="http://www.w3.org/2000/svg"><text x="4" y="13" font-size="10" fill="#eee" font-family="monospace">${label}</text><text x="4" y="28" font-size="10" fill="#f90" font-family="monospace">${m.width}x${m.height} ${m.kind} ${flag}</text></svg>`), left: x, top: y + T });
    }
    await sharp({ create: { width: COLS * T, height: rows * (T + 34), channels: 3, background: "#111" } }).composite(comps).jpeg({ quality: 70 }).toFile(path.join(dir, `sheet-${String(s + 1).padStart(2, "0")}.jpg`));
  }
}

main();
