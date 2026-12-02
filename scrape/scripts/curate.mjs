/**
 * ARHON — manual curation after looking at the contact sheets (assets/_contact).
 * Adds flags to assets/manifest.json:
 *   stock           generic stock / illustration, not the firm's work (never presented as theirs)
 *   context-stock   landscape/location stock used as context on a project page
 *   template-demo   leftover demo logos from the WordPress theme (Thunderbird, logoipsum…)
 *   ai-generated-suspect  filename says generated (…_remix, Image-Generation, AI2…)
 *   ai-size-suspect       exact image-generator output size (1024², 1536×1024…) — ask the client
 *   site-photo      real construction-site photo (keep: proves execution)
 * Each rule was set by eye; the README lists them for the client.
 */
import fs from "node:fs/promises";
import path from "node:path";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/(\w:)/, "$1")), "..");

const RULES = [
  ["stock", [
    "consultanta/consultanta-arhitectura-proiectare", "consultanta/consultanta-clienti-multumit", "servicii/Executie-arhon",
    "servicii/consultanta-arhon", "servicii/construction-blueprint", "etape-proiectare/servicii-proiectare-3", "etape-proiectare/autorizat",
    "etape-proiectare/executie-1", "preturi/pret-proiect-hala", "preturi/calitate-suport", "definire-termeni-de-specialitate/DTAC",
    "definire-termeni-de-specialitate/ce-inse", "definire-termeni-de-specialitate/Constru", "definire-termeni-de-specialitate/demolit",
    "definire-termeni-de-specialitate/casa_mi", "definire-termeni-de-specialitate/Certifica", "blog/", "despre-noi-2/", "loc-de-joaca-otopeni/d3624",
    "loc-de-joaca-otopeni/0051dc", "determinarea-riscului", "categorii-si-clase", "executie/bloc-modern-1", "case/Servicii-proiectare",
    "executie/AI2", "home/222-1.gif", "proiecte-2/propunere-interior",
  ]],
  ["context-stock", ["locuinta-individuala-islanda/vatnajokull", "locuinta-individuala-islanda/vulcanul", "ansamblu-de-blocuri-islanda/amplasament", "ansamblu-locuinte-colective-islanda/11-ta"]],
  ["template-demo", ["_site/Logo-Retina", "_site/Logo-2", "_site/client-logo"]],
  ["site-photo", [
    "executie/statie_epurare", "executie/execturie-arhon-hala", "executie/executie-arhon-hala-metalica", "executie/bloc-structura-metalica-usoara",
    "executie/executie-arhon-proiecte-civile", "executie/casa-structura-metalica-usoara", "hale-metalice-otopeni/1-1", "hale-metalice-otopeni/2-1",
    "ansamblu-blocuri-cu-doua-etaje-structura-metalica-islanda/7-", "ansamblu-blocuri-cu-doua-etaje-structura-metalica-islanda/8-",
    "ansamblu-locuinte-colective-islanda/8-blo", "ansamblu-locuinte-colective-islanda/9-blo",
  ]],
];
/* Drawings whose filenames did not say so (checked on the contact sheets). */
const KIND = {
  "casa-parter-ranca/3-": "plan", "locuinta-unifamiliala-parter-si-mansarda-pantelimon/5-": "plan", "locuinta-unifamiliala-parter-si-mansarda-pantelimon/6-": "plan",
  "casa-unifamiliala-vidra/4-": "plan", "casa-unifamiliala-vidra/5-": "plan", "casa-sibiu/6-": "plan", "casa-bedburg/6-": "section",
  "casa-bedburg/4-": "plan", "casa-bedburg/5-": "plan", "hale-depozitare-si-birouri-otopeni/4-": "plan", "blocuri-bragadiru/sectiune": "section",
  "water-residence-germania/fatade": "facade", "water-residence-germania/9-": "render", "hala-depozitare-si-birouri-cluj/1a": "render",
  "ansamblu-blocuri-cu-doua-etaje-structura-metalica-islanda/4-": "render", "ansamblu-blocuri-cu-doua-etaje-structura-metalica-islanda/5-": "render",
};
const AI_NAME = /(_remix|image-generation|\/ai\d)/i;
const AI_SIZES = new Set(["1024x1024", "1536x1024", "1024x1536", "1792x1024", "1024x1792"]);

const manifest = JSON.parse(await fs.readFile(path.join(ROOT, "assets", "manifest.json"), "utf8"));
const counts = {};
for (const m of manifest) {
  if (!m.file) continue;
  /* Re-runnable: manual flags are recomputed from the rules every time. */
  const flags = new Set(m.flags.filter((f) => !["site-photo", "stock", "context-stock", "template-demo"].includes(f)));
  for (const [flag, pats] of RULES) if (pats.some((p) => m.file.toLowerCase().startsWith(p.toLowerCase()) || m.file.toLowerCase().includes(p.toLowerCase()))) flags.add(flag);
  if (flags.has("site-photo")) {
    flags.delete("render");
    m.kind = "photo";
  }
  for (const [k, kind] of Object.entries(KIND)) if (m.file.startsWith(k)) {
    m.kind = kind;
    flags.delete("render");
    flags.add(kind === "section" || kind === "facade" ? "plan" : kind);
  }
  if (AI_NAME.test(m.file)) flags.add("ai-generated-suspect");
  if (AI_SIZES.has(`${m.width}x${m.height}`)) flags.add("ai-size-suspect");
  m.flags = [...flags];
  for (const f of m.flags) counts[f] = (counts[f] ?? 0) + 1;
}
await fs.writeFile(path.join(ROOT, "assets", "manifest.json"), JSON.stringify(manifest, null, 1));
console.log(counts);
