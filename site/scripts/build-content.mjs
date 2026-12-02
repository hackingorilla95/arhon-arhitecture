/**
 * Generates the site's typed content from the Phase 1 scrape (../scrape).
 * Content comes ONLY from the scrape; this script cleans it (comma-below
 * diacritics, known typos, m²) and never adds facts.
 *
 *   content/projects.json   every project, its data, cleaned body, usable images
 *   content/posts.json      the three articles (old /blog + Legislație)
 *   content/redirects.json  old URL → new URL (served as 301 by next.config)
 *   content/_source/        untouched copies of the scraped JSON, for traceability
 *
 * Run after build-images.mjs (it reads content/images.json for sizes + blur).
 */
import fs from "node:fs/promises";
import path from "node:path";

const SITE = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/(\w:)/, "$1")), "..");
const SCRAPE = path.resolve(SITE, "..", "scrape");
const read = async (p) => JSON.parse(await fs.readFile(p, "utf8"));

/* Cedilla ş ţ are the wrong letters in Romanian; the correct ones have a comma below. */
export const fixRo = (s) =>
  (s ?? "")
    .replace(/ş/g, "ș").replace(/Ş/g, "Ș").replace(/ţ/g, "ț").replace(/Ţ/g, "Ț")
    .replace(/\bDulpex\b/g, "Duplex")
    .replace(/(\d)\s?mp\b/g, "$1 m²")
    .replace(/\bmp\b(?=[\s.,;)])/g, "m²")
    .replace(/Cerificatul/g, "Certificatul")
    .replace(/architect\b/g, "arhitect")
    .replace(/\s+–\s+/g, " – ");

/* Unambiguous words the articles left without diacritics (checked against the corpus). */
const WORDS = { si: "și", Si: "Și", constructiilor: "construcțiilor", constructii: "construcții", cladiri: "clădiri", cladirilor: "clădirilor", reprezinta: "reprezintă", productie: "producție", santier: "șantier", reglementari: "reglementări", lucrari: "lucrări", informatiile: "informațiile", contine: "conține", cantitati: "cantități", arhitecti: "arhitecți", urgenta: "urgență", tamplarie: "tâmplărie" };
const fixWords = (s) => s.replace(/[A-Za-z]+/g, (w) => WORDS[w] ?? w);
const HEADINGS = [
  [/^## Categoria de importanta a constructiilor/m, "## Categoria de importanță a construcțiilor"],
  [/^## Clasa de importanta a constructiilor/m, "## Clasa de importanță a construcțiilor"],
  [/^## RISC DE INCENDIU ȘI NIVEL DE STABILITATE LA FOC/m, "## Risc de incendiu și nivel de stabilitate la foc"],
];

const UNUSABLE = ["stock", "context-stock", "template-demo"];

async function main() {
  const images = await read(path.join(SITE, "content", "images.json"));
  const index = await read(path.join(SCRAPE, "projects", "index.json"));
  await fs.mkdir(path.join(SITE, "content", "_source", "projects"), { recursive: true });

  /*
   * Dropped: the old /hotel-eforie-nord/ page is an unfilled copy of Casa parter Rânca
   * (same text, same images). Publishing it would present a house as a hotel.
   */
  const DROPPED = { "hotel-eforie-nord": "Pagină-șablon nefinalizată: text și imagini copiate de la Casa parter Rânca." };
  /* An image first published on ANOTHER project's page (its scrape folder) is a template leftover here. */
  const projectFolders = new Set(index.map((e) => e.oldSlug));
  const projects = [];
  for (const entry of index) {
    if (DROPPED[entry.oldSlug]) continue;
    const p = await read(path.join(SCRAPE, "projects", `${entry.slug}.json`));
    await fs.writeFile(path.join(SITE, "content", "_source", "projects", `${entry.slug}.json`), JSON.stringify(p, null, 1));
    const imgs = p.images
      .filter((i) => i.file && !i.flags.some((f) => UNUSABLE.includes(f)))
      .filter((i) => {
        const folder = i.file.split("/")[0];
        return !projectFolders.has(folder) || folder === p.oldSlug;
      })
      .map((i) => ({ ...images[i.file], kind: i.kind, flags: i.flags }))
      .filter((i) => i.src);
    /* The first bold line of every old description is an SEO headline: keep it as the subtitle. */
    let body = fixRo(p.descriptionMd).trim();
    let subtitle = null;
    const m = body.match(/^(?:#{1,6}\s+(.+)|\*\*(.+?)\*\*)\s*\n/);
    if (m) {
      subtitle = (m[1] ?? m[2]).replace(/\*\*/g, "").trim();
      body = body.slice(m[0].length).trim();
    }
    /* Old bold "section headlines" and h4–h6 inside the text become h3. */
    body = body.replace(/^\*\*([^*\n]{3,90})\*\*\s*$/gm, "### $1").replace(/^#{2,6}\s+/gm, "### ");
    const renders = imgs.filter((i) => i.kind !== "plan" && i.kind !== "section" && i.kind !== "facade");
    const drawings = imgs.filter((i) => i.kind === "plan" || i.kind === "section" || i.kind === "facade");
    const hasDescription = !p.issue?.includes("copiat");
    projects.push({
      slug: p.slug,
      oldSlug: p.oldSlug,
      oldUrl: p.oldUrl,
      title: p.title,
      category: p.category,
      location: p.location,
      country: p.country,
      featuredRank: p.featuredRank,
      data: p.data,
      issue: p.issue,
      subtitle: hasDescription ? subtitle : null,
      body: hasDescription ? body : null,
      cover: renders.find((i) => !i.flags.includes("low-res")) ?? renders[0] ?? imgs[0] ?? null,
      renders,
      drawings,
    });
  }
  /* Featured first (the firm's own homepage order), then by category. */
  const catOrder = ["case", "rezidentiale", "horeca", "industriale", "scoli"];
  projects.sort((a, b) => {
    const fa = a.featuredRank < 0 ? 99 : a.featuredRank;
    const fb = b.featuredRank < 0 ? 99 : b.featuredRank;
    return fa - fb || catOrder.indexOf(a.category) - catOrder.indexOf(b.category) || a.title.localeCompare(b.title, "ro");
  });
  await fs.writeFile(path.join(SITE, "content", "projects.json"), JSON.stringify(projects, null, 1));

  /* Articles: the old blog listed two pages; the third (fire risk) was published but never linked. */
  const POSTS = [
    ["definire-termeni-de-specialitate", "termeni-de-specialitate", "Termeni de specialitate, explicați", "CU, DTAC, PTh, DDE, POT, CUT și ce înseamnă fiecare suprafață dintr-un proiect."],
    ["categorii-si-clase-de-importanta-ale-cladirilor", "categoria-si-clasa-de-importanta", "Categoria și clasa de importanță a construcțiilor", "Cum se încadrează o clădire și de ce contează pentru proiect și autorizare."],
    ["determinarea-riscului-de-incendiu-la-cladiri-de-productie-si-sau-depozitare", "riscul-de-incendiu-hale", "Riscul de incendiu la clădirile de producție și depozitare", "Cum se determină riscul de incendiu pentru o hală și ce implică pentru proiect."],
  ];
  const posts = [];
  for (const [old, slug, title, excerpt] of POSTS) {
    const page = await read(path.join(SCRAPE, "pages", `${old}.json`));
    const rest = (await read(path.join(SCRAPE, "raw", "rest.json"))).pages.find((x) => x.link?.endsWith(`/${old}/`));
    const md = (await fs.readFile(path.join(SCRAPE, "pages", `${old}.md`), "utf8")).split("\n---\n")[1] ?? "";
    posts.push({
      slug,
      oldSlug: old,
      title,
      oldTitle: page.headings.find((h) => h.level <= 2)?.text ?? page.title,
      excerpt,
      date: rest?.date?.slice(0, 10) ?? null,
      modified: rest?.modified?.slice(0, 10) ?? null,
      body: HEADINGS.reduce(
        (acc, [re, to]) => acc.replace(re, to),
        fixWords(fixRo(md.replace(/!\[[^\]]*\]\([^)]*\)\s*/g, "").replace(/<!--.*?-->/g, "").replace(/^\s*→ https?:\/\/\S+\s*$/gm, "").trim())),
      ),
    });
  }
  await fs.writeFile(path.join(SITE, "content", "posts.json"), JSON.stringify(posts, null, 1));

  /* 301 map: every old URL to its new home. */
  const redirects = [
    ["/acasa-2/", "/"], ["/home/", "/"], ["/despre-noi-2/", "/despre"], ["/servicii/", "/servicii"], ["/consultanta/", "/servicii/consultanta"],
    ["/etape-proiectare/", "/servicii/proiectare"], ["/executie/", "/servicii/executie"], ["/proiecte-2/", "/proiecte"],
    ["/case/", "/proiecte?categorie=case"], ["/rezidentiale/", "/proiecte?categorie=rezidentiale"], ["/turism-si-agrement/", "/proiecte?categorie=horeca"],
    ["/industriale-administrative/", "/proiecte?categorie=industriale"], ["/scoli-si-gradinite/", "/proiecte?categorie=scoli"],
    ["/preturi/", "/preturi"], ["/legislatie/", "/ghid-autorizare"], ["/documentatie-autorizatie-construire/", "/ghid-autorizare"],
    ["/blog/", "/jurnal"], ["/contact/", "/contact"], ["/salut-lume/", "/jurnal"], ["/hello-world/", "/jurnal"], ["/sample-page/", "/"],
    ["/pagina-exemplu/", "/"], ["/proba-meniu/", "/"], ["/category/fara-categorie/", "/jurnal"], ["/category/uncategorized/", "/jurnal"],
    ["/author/contactarhon-ro/", "/despre"],
    ...posts.map((p) => [`/${p.oldSlug}/`, `/jurnal/${p.slug}`]),
    ...projects.map((p) => [`/${p.oldSlug}/`, `/proiecte/${p.slug}`]),
    ...Object.keys(DROPPED).map((old) => [`/${old}/`, "/proiecte"]),
  ];
  await fs.writeFile(path.join(SITE, "content", "redirects.json"), JSON.stringify(redirects.map(([from, to]) => ({ from, to })), null, 1));
  await fs.writeFile(path.join(SCRAPE, "redirects.json"), JSON.stringify(redirects.map(([from, to]) => ({ from: `https://www.arhon.ro${from}`, to })), null, 1));
  console.log(`${projects.length} projects, ${posts.length} posts, ${redirects.length} redirects`);
}

main();
