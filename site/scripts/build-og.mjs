/**
 * Open Graph images in the brand style, one per project plus a default:
 * render on the left, a drafting-paper title block on the right (symbol,
 * title, location · category, sheet number). 1200×630 JPEG → public/og/.
 */
import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const SITE = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/(\w:)/, "$1")), "..");
const projects = JSON.parse(await fs.readFile(path.join(SITE, "content", "projects.json"), "utf8"));
const CAT = { case: "Case", rezidentiale: "Ansambluri rezidențiale", horeca: "HoReCa și agrement", industriale: "Industriale și hale", scoli: "Școli și grădinițe" };
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const OUT = path.join(SITE, "public", "og");
await fs.mkdir(OUT, { recursive: true });

function wrap(text, max) {
  const words = text.split(" ");
  const lines = [];
  let cur = "";
  for (const w of words) {
    if ((cur + " " + w).trim().length > max) {
      lines.push(cur.trim());
      cur = w;
    } else cur += " " + w;
  }
  lines.push(cur.trim());
  return lines.slice(0, 3);
}

async function card(imgPath, title, meta, sheet, file) {
  const W = 1200;
  const H = 630;
  const left = 700;
  const photo = await sharp(imgPath).resize(left, H, { fit: "cover" }).toBuffer();
  const lines = wrap(title, 17);
  const grid = Array.from({ length: 21 }, (_, i) => `<path d="M${left + i * 24} 0V${H}" stroke="#111213" stroke-opacity="0.06"/>`).join("") + Array.from({ length: 27 }, (_, i) => `<path d="M${left} ${i * 24}H${W}" stroke="#111213" stroke-opacity="0.06"/>`).join("");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
    <rect x="${left}" y="0" width="${W - left}" height="${H}" fill="#f2efe8"/>
    ${grid}
    <g transform="translate(${left + 48} 52) scale(1.5)" fill="none" stroke-width="2.6" stroke-linecap="square">
      <path d="M7 41 L24 7 L41 41" stroke="#111213"/><path d="M24 7 V26" stroke="#111213"/><path d="M14.5 26 H33.5" stroke="#b80a62"/>
    </g>
    <text x="${left + 130}" y="102" font-family="Arial, Helvetica, sans-serif" font-size="34" font-weight="700" letter-spacing="5" fill="#111213">ARHON</text>
    <text x="${left + 132}" y="124" font-family="Consolas, 'Courier New', monospace" font-size="11" letter-spacing="5" fill="#55565a">ARHITECTURĂ</text>
    ${lines.map((l, i) => `<text x="${left + 48}" y="${300 + i * 56}" font-family="Arial, Helvetica, sans-serif" font-size="50" font-weight="700" fill="#111213" letter-spacing="-1">${esc(l)}</text>`).join("")}
    <rect x="${left + 48}" y="${H - 132}" width="${W - left - 96}" height="84" fill="none" stroke="#111213"/>
    <path d="M${left + 48} ${H - 90}H${W - 48}" stroke="#111213"/>
    <text x="${left + 62}" y="${H - 104}" font-family="Consolas, 'Courier New', monospace" font-size="15" letter-spacing="2" fill="#111213">${esc(meta.toUpperCase())}</text>
    <text x="${left + 62}" y="${H - 62}" font-family="Consolas, 'Courier New', monospace" font-size="15" letter-spacing="2" fill="#55565a">PLANȘA ${esc(sheet)} · ARHON.RO</text>
    <rect x="0" y="${H - 6}" width="${left}" height="6" fill="#b80a62"/>
  </svg>`;
  await sharp({ create: { width: W, height: H, channels: 3, background: "#f2efe8" } })
    .composite([{ input: photo, left: 0, top: 0 }, { input: Buffer.from(svg), left: 0, top: 0 }])
    .jpeg({ quality: 84, mozjpeg: true })
    .toFile(path.join(OUT, file));
}

let n = 0;
for (const [i, p] of projects.entries()) {
  if (!p.cover) continue;
  await card(path.join(SITE, "public", p.cover.src), p.title, `${p.location} · ${CAT[p.category]}`, `${String(i + 1).padStart(2, "0")}/${projects.length}`, `${p.slug}.jpg`);
  n++;
}
const ranca = projects.find((p) => p.slug === "casa-parter-ranca");
await card(path.join(SITE, "public", ranca.cover.src), "Vii cu un vis. Noi îl construim.", "Proiectare case, blocuri și hale · București", "00", "default.jpg");
console.log(`${n + 1} OG images → public/og`);
