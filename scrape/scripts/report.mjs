/**
 * ARHON — Phase 1 reports: seo.json (per-URL SEO baseline), pricing.json
 * (the /preturi/ table as structured data) and counts printed for the inventory.
 */
import fs from "node:fs/promises";
import path from "node:path";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/(\w:)/, "$1")), "..");
const read = async (p) => JSON.parse(await fs.readFile(path.join(ROOT, p), "utf8"));

const urls = await read("urls.json");
const graph = await read("raw/link-graph.json");
const seo = [];
for (const u of urls) {
  let page;
  try {
    page = await read(`pages/${u.slug}.json`);
  } catch {
    continue;
  }
  const out = (graph[u.url] ?? []).filter((v, i, a) => a.indexOf(v) === i);
  const inbound = Object.entries(graph).filter(([from, ls]) => from !== u.url && ls.includes(u.url)).length;
  seo.push({
    url: u.url,
    status: page.status,
    title: page.title,
    description: page.metaDescription,
    canonical: page.canonical,
    robots: page.robots,
    h1: page.headings.filter((h) => h.level === 1).map((h) => h.text),
    h2: page.headings.filter((h) => h.level === 2).length,
    wordCount: page.wordCount,
    internalLinksOut: out.length,
    internalLinksIn: inbound,
    imagesWithoutAlt: page.images.filter((i) => i.region === "content" && !i.alt && i.context !== "background").length,
    imagesTotal: page.images.filter((i) => i.region === "content").length,
  });
}
await fs.writeFile(path.join(ROOT, "seo.json"), JSON.stringify(seo, null, 1));

/* Pricing, rebuilt from /preturi/ (desktop layout: three columns, each with the same three check-lists
 * where the cumulative packages light up more rows). Mapping read from the visible column order and the
 * per-column subtitles ("Include proiect structura faza PTh" / "Include imagini fotorealiste" / "Include o vizita pe santier gratuita"). */
const pricing = {
  source: "https://www.arhon.ro/preturi/",
  currency: "EUR",
  vat: "[DE COMPLETAT] — pagina nu spune dacă prețurile includ TVA",
  houses: {
    unit: "EUR/m² (suprafață construită desfășurată — [DE COMPLETAT]: pagina spune doar „Euro/mp”)",
    minimumProject: { amount: 1900, note: "Prețul minim al unui proiect de casă, faza DTAC, care include toate specialitățile" },
    packages: [
      {
        id: "DTAC", name: "Pachet proiect DTAC", from: 19, highlight: "Include proiect structură faza PTh",
        includes: [
          "Documentația tehnică pentru obținerea Autorizației de Construire – D.T.A.C.", "Documentație scrisă și desenată",
          "Proiect arhitectură, instalații – faza DTAC", "Proiect structură – faza PTh", "Proiectare 2D – planuri, fațade, secțiuni",
          "Mobilare 2D minimală", "Amenajare exterioară 2D minimală", "Proiectare 3D de bază – volumetrii",
        ],
      },
      {
        id: "PTh", name: "Pachet proiect PTh", from: 24, highlight: "Include imagini fotorealiste", label: "Alegerea clientului",
        includesPrevious: "DTAC",
        includes: ["Proiect tehnic PTh", "Liste de cantități", "Tablouri de tâmplărie", "Stereotomie fațade", "Proiectare 3D cu texturi și culori – imagini fotorealiste (randări)", "Amenajare exterioară 3D – randări caracteristice"],
      },
      { id: "DDE", name: "Pachet proiect DDE", from: 26, highlight: "Include o vizită pe șantier gratuită", includesPrevious: "PTh", includes: ["Detalii de execuție – DDE"] },
    ],
    includedInEveryProject: [
      "Consultanță inițială", "Două modificări în faza de concept", "Proiect complet DTAC: arhitectură, structură, instalații (structura predată este întotdeauna PTh, indiferent de pachet)",
      "Verificare conform legii", "Deviz general lucrări", "Înregistrarea proiectului la OAR", "Suport clienți", "Analiză legislativă",
      "Vizualizare proiect 3D", "Coordonarea specialităților", "Cerere autorizație de construire",
    ],
  },
  halls: { id: "HALA-DTAC", name: "Proiect hală, faza DTAC", from: 15, unit: "EUR/m²", includes: "Arhitectură, instalații (DTAC), structură detaliată PT, verificarea pe specialități", note: "Variază în funcție de suprafață, complexitate și cerințe" },
  documents: [
    { id: "CU", name: "Certificat de urbanism", price: 100, type: "fix" },
    { id: "DTAD", name: "Documentație tehnică pentru autorizarea desființării", price: 600, type: "minim", note: "Diferă în funcție de temă, suprafață, localizare și funcțiunea clădirii" },
    { id: "DTOE", name: "Documentație tehnică pentru organizarea execuției", price: 100, type: "minim" },
    { id: "IMPREJMUIRE", name: "Documentație pentru împrejmuirea terenului", price: 100, type: "de la", note: "În funcție de complexitate" },
    { id: "INSORIRE", name: "Studiu de însorire", price: 200, priceMax: 600, type: "interval", note: "În funcție de complexitate" },
  ],
  ambiguities: [
    "TVA inclus sau nu: nespecificat.",
    "Baza de calcul „Euro/mp”: suprafață construită sau desfășurată — nespecificat.",
    "Pachetele sunt cumulative (PTh conține DTAC, DDE conține PTh) — dedus din listele bifate pe coloane; de confirmat.",
    "„Vizita pe șantier gratuită” din DDE vs. „Consultații în timpul construirii… presupun un cost suplimentar” din /etape-proiectare/ — de clarificat câte vizite sunt incluse.",
    "Hale: „structură detaliată PT” — probabil PTh; de confirmat.",
  ],
};
await fs.writeFile(path.join(ROOT, "pricing.json"), JSON.stringify(pricing, null, 1));

const manifest = await read("assets/manifest.json");
const count = (f) => manifest.filter((m) => m.flags?.includes(f)).length;
console.log({
  urls: urls.length,
  pages200: seo.filter((s) => s.status === 200).length,
  noDescription: seo.filter((s) => !s.description).length,
  noH1: seo.filter((s) => !s.h1.length).length,
  imagesNoAlt: seo.reduce((a, s) => a + s.imagesWithoutAlt, 0),
  imagesTotalContent: seo.reduce((a, s) => a + s.imagesTotal, 0),
  downloaded: manifest.filter((m) => m.file && m.kind !== "document").length,
  bytes: manifest.reduce((a, m) => a + (m.file ? m.bytes ?? 0 : 0), 0),
  unusedLibrary: manifest.filter((m) => m.flags?.includes("not-downloaded")).length,
  lowRes: count("low-res"), stock: count("stock"), context: count("context-stock"), demo: count("template-demo"),
  aiName: count("ai-generated-suspect"), aiSize: count("ai-size-suspect"), plans: manifest.filter((m) => ["plan", "section", "facade"].includes(m.kind)).length, sitePhotos: count("site-photo"),
  dupSources: manifest.reduce((a, m) => a + (m.duplicateSources?.length ?? 0), 0),
});
