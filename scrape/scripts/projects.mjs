/**
 * ARHON — Phase 1 project extraction.
 * Reads pages/<slug>.json + assets/manifest.json and writes projects/<slug>.json
 * and projects/index.json.
 *
 * Category and location come from the table below. The old category pages
 * (/case/, /rezidentiale/, …) contain template leftovers (e.g. a box titled
 * "Casa Radu Pipera" that links to the Cernica hall), so each project is
 * assigned by what it actually is, cross-checked against those pages.
 * Data (area, floors, structure, units) is parsed from the project's own text;
 * nothing is inferred.
 */
import fs from "node:fs/promises";
import path from "node:path";
import TurndownService from "turndown";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/(\w:)/, "$1")), "..");
const td = new TurndownService({ headingStyle: "atx", bulletListMarker: "-" });

/* old slug → new slug, display title (diacritics fixed), category, location, country */
export const PROJECTS = {
  "proiecte-case-pipera": ["case-pipera", "Case Pipera", "case", "Pipera, Ilfov", "RO"],
  "water-residence-germania": ["water-residence-koln", "Water Residence", "rezidentiale", "Köln, Germania", "DE"],
  "imobil-rezidential-constanta": ["imobil-rezidential-mamaia", "Imobil rezidențial Mamaia", "rezidentiale", "Mamaia, Constanța", "RO"],
  "hala-cu-spatiu-de-birouri-cernica": ["hala-depozitare-birouri-cernica", "Hală depozitare și birouri Cernica", "industriale", "Cernica, Ilfov", "RO"],
  "duplex-ilfov": ["duplex-ilfov", "Duplex Ilfov", "case", "Ilfov", "RO"],
  "hala-metalica-ilfov": ["hala-metalica-otopeni", "Hală metalică Otopeni", "industriale", "Otopeni, Ilfov", "RO"],
  "complex-case-voluntari": ["complex-case-voluntari", "Complex case Voluntari", "case", "Voluntari, Ilfov", "RO"],
  "blocuri-bragadiru": ["ansamblu-rezidential-bragadiru", "Ansamblu rezidențial Bragadiru", "rezidentiale", "Bragadiru, Ilfov", "RO"],
  "ansamblu-de-blocuri-islanda": ["locuinte-colective-islanda", "Locuințe colective Islanda", "rezidentiale", "Islanda", "IS"],
  "locuinta-unifamiliala-valcea": ["casa-de-vacanta-valcea", "Casă de vacanță Vâlcea", "case", "Vâlcea", "RO"],
  "locuinte-unifamiliale-cluj": ["locuinte-unifamiliale-cluj", "Locuințe unifamiliale Cluj", "case", "Cluj", "RO"],
  "scoala-pipera": ["scoala-pipera", "Școala Pipera", "scoli", "Pipera, Ilfov", "RO"],
  "hotel-si-spa-maramures": ["hotel-spa-maramures", "Hotel & Spa Maramureș", "horeca", "Maramureș", "RO"],
  "showroom-si-depozitare-saftica": ["showroom-depozitare-saftica", "Showroom și depozitare Săftica", "industriale", "Săftica, Ilfov", "RO"],
  "bloc-cu-doua-etaje-islanda": ["bloc-p2-reykjavik", "Cartier rezidențial cu blocuri, Islanda", "rezidentiale", "lângă Reykjavík, Islanda", "IS"],
  "casa-parter-ranca": ["casa-parter-ranca", "Casă parter Rânca", "case", "Rânca, Gorj", "RO"],
  "locuinta-unifamiliala-parter-si-mansarda-pantelimon": ["casa-pm-pantelimon", "Locuință unifamilială P+M Pantelimon", "case", "Pantelimon, Ilfov", "RO"],
  "ansamblu-blocuri-cu-doua-etaje-structura-metalica-islanda": ["ansamblu-rezidential-reykjavik", "Ansamblu rezidențial Reykjavík", "rezidentiale", "Reykjavík, Islanda", "IS"],
  "ansamblu-locuinte-colective-islanda": ["blocuri-14-apartamente-islanda", "Blocuri cu 14 apartamente, Islanda", "rezidentiale", "lângă Reykjavík, Islanda", "IS"],
  "ansamblu-rezidential-tunari": ["ansamblu-rezidential-tunari", "Ansamblu rezidențial Tunari", "rezidentiale", "Tunari, Ilfov", "RO"],
  "viitorului-residence": ["viitorului-residence", "Viitorului Residence", "rezidentiale", "București", "RO"],
  "casa-bedburg": ["casa-bedburg", "Casa Bedburg", "case", "Bedburg, Germania", "DE"],
  "casa-parter-cluj": ["casa-parter-cluj", "Casă parter Cluj", "case", "Cluj", "RO"],
  "casa-prejmer": ["casa-prejmer", "Casa Prejmer", "case", "Prejmer, Brașov", "RO"],
  "casa-radu-pipera": ["casa-radu-pipera", "Casa Radu Pipera", "case", "Pipera, Ilfov", "RO"],
  "casa-sibiu": ["casa-sibiu", "Casa Sibiu", "case", "Sibiu", "RO"],
  "casa-unifamiliala-vidra": ["casa-vidra", "Casă unifamilială Vidra", "case", "Vidra, Ilfov", "RO"],
  "duplex-pipera": ["duplex-pipera", "Duplex Pipera", "case", "Pipera, Ilfov", "RO"],
  "duplex-voluntari": ["duplex-voluntari", "Duplex Voluntari", "case", "Voluntari, Ilfov", "RO"],
  "locuinta-individuala-islanda": ["casa-parter-islanda", "Locuință individuală Islanda", "case", "Islanda", "IS"],
  "locuinta-individuala-snagov": ["casa-parter-snagov", "Locuință individuală Snagov", "case", "Snagov, Ilfov", "RO"],
  "locuinta-pipera": ["locuinta-pipera", "Locuință Pipera", "case", "Pipera, Ilfov", "RO"],
  "locuinta-unifamiliala-tancabesti": ["casa-tancabesti", "Locuință unifamilială Tâncăbești", "case", "Tâncăbești, Ilfov", "RO"],
  "hale-depozitare-si-birouri-otopeni": ["parc-logistic-otopeni", "Parc logistic Otopeni", "industriale", "Otopeni, Ilfov", "RO"],
  "hale-metalice-otopeni": ["hale-metalice-otopeni", "Hale metalice de depozitare Otopeni", "industriale", "Otopeni, Ilfov", "RO"],
  "hala-depozitare-si-birouri-cluj": ["hala-depozitare-birouri-cluj", "Hală depozitare și birouri Cluj", "industriale", "Cluj", "RO"],
  "hala-depozitare-si-birouri-danubiana": ["hala-depozitare-birouri-danubiana", "Hală depozitare și birouri Danubiana", "industriale", "Danubiana, Ilfov", "RO"],
  "hala-metalica-magurele": ["hala-metalica-magurele", "Hală metalică Măgurele", "industriale", "Măgurele, Ilfov", "RO"],
  "hala-de-productie-si-birouri-baicoi": ["hala-productie-baicoi", "Hală de producție și birouri Băicoi", "industriale", "Băicoi, Prahova", "RO"],
  "hotel-spa-voineasa": ["hotel-spa-voineasa", "Hotel & Spa Voineasa", "horeca", "Voineasa, Vâlcea", "RO"],
  "loc-de-joaca-otopeni": ["loc-de-joaca-otopeni", "Loc de joacă și evenimente Otopeni", "horeca", "Otopeni, Ilfov", "RO"],
  "hotel-eforie-nord": ["hotel-eforie-nord", "Hotel Eforie Nord", "horeca", "Eforie Nord, Constanța", "RO"],
  "renovare-gradinita-vaslui": ["renovare-gradinita-vaslui", "Renovare grădiniță Vaslui", "scoli", "Vaslui", "RO"],
};

/* Order of the old homepage "Proiecte recente" (the firm's own featured selection). */
export const FEATURED_ORDER = [
  "proiecte-case-pipera", "water-residence-germania", "imobil-rezidential-constanta", "hala-cu-spatiu-de-birouri-cernica",
  "duplex-ilfov", "hala-metalica-ilfov", "complex-case-voluntari", "blocuri-bragadiru", "ansamblu-de-blocuri-islanda",
  "locuinta-unifamiliala-valcea", "locuinte-unifamiliale-cluj", "scoala-pipera", "hotel-si-spa-maramures",
  "showroom-si-depozitare-saftica", "bloc-cu-doua-etaje-islanda", "casa-parter-ranca", "locuinta-unifamiliala-parter-si-mansarda-pantelimon",
];

/* Known content problems found while reading every project (go to the inventory). */
export const ISSUES = {
  "hotel-eforie-nord": "Textul paginii este copiat de la Casa parter Rânca (descrie o casă de vacanță de 70 mp, nu un hotel). Descriere [DE COMPLETAT].",
  "hala-depozitare-si-birouri-danubiana": "Textul spune „hala metalică din Măgurele”, titlul spune Danubiana. Locația de confirmat.",
  "duplex-ilfov": "Titlul H1 de pe pagină are greșeala „Dulpex”.",
  "ansamblu-locuinte-colective-islanda": "Titlu identic cu /ansamblu-de-blocuri-islanda/ („Locuinte colective Islanda”), proiect diferit (blocuri cu 14 apartamente).",
};

/* Hand-checked corrections where the regex reads the text too literally (each verified against the source text). */
const OVERRIDES = {
  "ansamblu-blocuri-cu-doua-etaje-structura-metalica-islanda": { floors: "P+1 și P+2", units: "15 și 23 / corp", structure: "Structură metalică", status: "Finalizat" },
  "hotel-si-spa-maramures": { areaGross: "≈ 5.500" },
  "hale-metalice-otopeni": { areaGross: "452 / hală (3 hale)" },
  "bloc-cu-doua-etaje-islanda": { structure: "Structură metalică ușoară" },
  "blocuri-bragadiru": { units: 410 },
  "locuinta-individuala-snagov": { structure: "Beton armat (cadre)" },
  "locuinta-pipera": { structure: "Beton armat (cadre)" },
  /* The page text is a copy of Casa parter Rânca: none of its numbers belong to this hotel. */
  "hotel-eforie-nord": null,
};

const num = (s) => Number(String(s).replace(/\./g, "").replace(",", "."));

function parseData(text) {
  const d = {};
  const t = text.replace(/\s+/g, " ");
  let m;
  if ((m = t.match(/suprafa[țt][ăa] construit[ăa] desf[ăa][șs]urat[ăa] (?:de |totală de |de aproximativ )?(?:aproximativ )?([\d.,]+)\s*mp/i))) d.areaGross = num(m[1]);
  if ((m = t.match(/suprafa[țt][ăa] desf[ăa][șs]urat[ăa] (?:de |totală de )?(?:aproximativ )?([\d.,]+)\s*mp/i))) d.areaGross ??= num(m[1]);
  if ((m = t.match(/([\d.,]+)\s*mp suprafa[țt][ăa] desf[ăa][șs]urat[ăa]/i))) d.areaGross ??= num(m[1]);
  if ((m = t.match(/suprafa[țt][ăa] construit[ăa](?! desf)(?: de| totală de)? (?:aproximativ )?([\d.,]+)\s*mp/i))) d.areaBuilt = num(m[1]);
  if ((m = t.match(/(?:lot|teren)(?: de| cu suprafața de)? (?:câte )?([\d.,]+)\s*mp/i))) d.plot = num(m[1]);
  if ((m = t.match(/Regim de [îi]n[ăa]l[țt]ime:?\s*([^.;|]{2,40}?)(?=\s+[A-ZȘȚĂÎÂ][a-zșțăîâ]+:|[.;|]|$)/))) d.floors = m[1].trim();
  else if ((m = t.match(/\b(S\s?\+\s?P\s?\+\s?\d+[EM]?|P\s?\+\s?\d+(?:\s?[EM])?(?:\s?\+\s?M)?|P\s?\+\s?M)\b/))) d.floors = m[1].replace(/\s/g, "");
  else if (/parter (și|si) (un )?etaj/i.test(t)) d.floors = "P+1";
  else if (/parter (și|si) mansard/i.test(t)) d.floors = "P+M";
  else if (/(un singur nivel|pe parter|casă parter)/i.test(t)) d.floors = "P";
  if ((m = t.match(/Structur[ăa]:\s*([^.;|]{3,60}?)(?=\s+[A-ZȘȚĂÎÂ][a-zșțăîâ]+(?: [a-zșțăîâ]+)?:|[.;|]|$)/))) d.structure = m[1].trim();
  else if (/structur[ăa] metalic[ăa] u[șs]oar[ăa]/i.test(t)) d.structure = "Structură metalică ușoară";
  else if (/structur[ăa] metalic[ăa]|hal[ăa] metalic[ăa]/i.test(t)) d.structure = "Structură metalică";
  else if (/beton armat/i.test(t)) d.structure = "Beton armat";
  if ((m = t.match(/(\d+)\s*(?:de\s*)?(?:apartamente|unit[ăa][țt]i)/i))) d.units = Number(m[1]);
  const systems = [];
  if (/geoterm/i.test(t)) systems.push("geotermal");
  if (/pomp[ăae] de c[ăa]ldur/i.test(t)) systems.push("pompă de căldură");
  if (/\bHRV\b|recuperare de c[ăa]ldur/i.test(t)) systems.push("HRV");
  if (/panouri (solare|fotovoltaice)|fotovoltaic/i.test(t)) systems.push("panouri solare");
  if (/ape(lor)? (pluviale|meteorice)/i.test(t)) systems.push("ape pluviale");
  if (systems.length) d.systems = systems;
  return d;
}

const stripSize = (u) => u.replace(/-\d+x\d+(?=\.\w+$)/, "").replace(/-scaled(?=[.-])/, "").replace(/-e\d{10,}(?=[.-])/, "");
const baseKey = (u) => decodeURIComponent(stripSize(u).split("/uploads/")[1] ?? u).toLowerCase();

async function main() {
  const manifest = JSON.parse(await fs.readFile(path.join(ROOT, "assets", "manifest.json"), "utf8"));
  const byKey = new Map();
  for (const m of manifest) {
    if (!m.file) continue;
    byKey.set(baseKey(m.sourceUrl), m);
    for (const d of m.duplicateSources ?? []) byKey.set(baseKey(d), m);
  }
  await fs.mkdir(path.join(ROOT, "projects"), { recursive: true });
  const index = [];
  for (const [old, [slug, title, category, location, country]] of Object.entries(PROJECTS)) {
    const page = JSON.parse(await fs.readFile(path.join(ROOT, "pages", `${old}.json`), "utf8"));
    const content = page.blocks.filter((b) => b.region === "content");
    /* Desktop + mobile duplicates: keep a text block only the first time its text appears. */
    const seen = new Set();
    const texts = content.filter((b) => b.type === "text" || (b.html && b.type !== "heading"));
    const unique = texts.filter((b) => {
      const k = (b.text || "").slice(0, 120);
      if (!k || seen.has(k)) return false;
      seen.add(k);
      return true;
    });
    const descriptionMd = unique.map((b) => td.turndown(b.html || b.text).trim()).join("\n\n");
    const descriptionText = unique.map((b) => b.text).join("\n\n");
    const seenImg = new Set();
    const images = [];
    for (const im of page.images.filter((i) => i.region === "content")) {
      const url = im.original || im.largest || im.src;
      const k = baseKey(url);
      if (seenImg.has(k)) continue;
      seenImg.add(k);
      const m = byKey.get(k);
      images.push({ sourceUrl: url, file: m?.file ?? null, width: m?.width ?? null, height: m?.height ?? null, kind: m?.kind ?? "unknown", flags: m?.flags ?? [], alt: im.alt || "" });
    }
    const data = OVERRIDES[old] === null ? {} : { ...parseData(descriptionText), ...(OVERRIDES[old] ?? {}) };
    /* Images whose filenames say they were generated (…_remix, Image-Generation, AI…): flag, never present as built work. */
    for (const im of images) if (/(_remix|image-generation|\/ai\d|chatgpt|dall|midjourney|sora)/i.test(im.sourceUrl)) im.flags = [...new Set([...im.flags, "ai-generated-suspect"])];
    const project = {
      slug,
      oldSlug: old,
      oldUrl: page.url,
      title,
      oldTitle: content.find((b) => b.type === "heading")?.text ?? page.title,
      category,
      location,
      country,
      featuredRank: FEATURED_ORDER.indexOf(old),
      data,
      issue: ISSUES[old] ?? null,
      descriptionMd,
      descriptionText,
      images,
      cover: images.find((i) => i.file && !i.flags.includes("low-res"))?.file ?? images.find((i) => i.file)?.file ?? null,
    };
    await fs.writeFile(path.join(ROOT, "projects", `${slug}.json`), JSON.stringify(project, null, 1));
    index.push({ slug, oldSlug: old, title, category, location, country, featuredRank: project.featuredRank, cover: project.cover, images: images.length, data, issue: project.issue });
    console.log(slug.padEnd(38), category.padEnd(13), String(images.length).padStart(3), JSON.stringify(data));
  }
  await fs.writeFile(path.join(ROOT, "projects", "index.json"), JSON.stringify(index, null, 1));
}

main();
