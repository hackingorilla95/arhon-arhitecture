/**
 * ARHON — Phase 1 crawler.
 * Discovers every URL (wp-sitemap + WP REST API + BFS crawl), then renders each
 * page with Playwright and saves: pages/<slug>.json, pages/<slug>.md,
 * screens/<slug>-mobile.png / -desktop.png, urls.json, external-links.json.
 *
 * Polite: max 2 concurrent pages, 300–500 ms delay between requests, real UA.
 * Usage (from scrape/): node scripts/scrape.mjs [--no-screens] [--only=slug,slug]
 */
import { chromium } from "playwright";
import fs from "node:fs/promises";
import path from "node:path";
import TurndownService from "turndown";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/(\w:)/, "$1")), "..");
const ORIGIN = "https://www.arhon.ro";
const UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36";
const args = process.argv.slice(2);
const SCREENS = !args.includes("--no-screens");
const ONLY = (args.find((a) => a.startsWith("--only="))?.slice(7) ?? "").split(",").filter(Boolean);

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const politeDelay = () => sleep(300 + Math.random() * 200);
const td = new TurndownService({ headingStyle: "atx", bulletListMarker: "-" });

async function getText(url) {
  await politeDelay();
  const res = await fetch(url, { headers: { "User-Agent": UA } });
  return { status: res.status, headers: res.headers, text: await res.text() };
}

function normalize(u) {
  try {
    const url = new URL(u, ORIGIN);
    if (url.hostname !== "www.arhon.ro" && url.hostname !== "arhon.ro") return null;
    url.hostname = "www.arhon.ro";
    url.protocol = "https:";
    url.hash = "";
    url.search = "";
    let p = decodeURI(url.pathname);
    if (/\.(jpe?g|png|gif|webp|svg|pdf|docx?|xlsx?|zip|mp4)$/i.test(p)) return null;
    if (p.startsWith("/wp-") || p.startsWith("/feed") || p.includes("/feed/") || p.startsWith("/xmlrpc")) return null;
    if (!p.endsWith("/")) p += "/";
    return ORIGIN + p;
  } catch {
    return null;
  }
}

export function slugOf(url) {
  const p = decodeURI(new URL(url).pathname).replace(/^\/|\/$/g, "");
  return p === "" ? "home-root" : p.replace(/\//g, "__");
}

async function discover() {
  const found = new Map(); // url -> {sources:Set, type, title}
  const add = (u, source, type, title) => {
    const n = normalize(u);
    if (!n) return;
    const cur = found.get(n) ?? { sources: new Set(), type: type ?? "page", title: title ?? "" };
    cur.sources.add(source);
    if (title && !cur.title) cur.title = title;
    if (type && cur.type === "page") cur.type = type;
    found.set(n, cur);
  };

  /* 1. Sitemaps (robots.txt points at wp-sitemap.xml). */
  const candidates = ["/sitemap.xml", "/sitemap_index.xml", "/wp-sitemap.xml", "/page-sitemap.xml", "/post-sitemap.xml", "/project-sitemap.xml"];
  const robots = await getText(ORIGIN + "/robots.txt");
  for (const m of robots.text.matchAll(/Sitemap:\s*(\S+)/gi)) candidates.push(new URL(m[1]).pathname);
  const seenMaps = new Set();
  const sitemapLog = [];
  const queue = [...new Set(candidates)];
  while (queue.length) {
    const p = queue.shift();
    if (seenMaps.has(p)) continue;
    seenMaps.add(p);
    const r = await getText(ORIGIN + p);
    sitemapLog.push({ path: p, status: r.status });
    if (r.status !== 200 || !r.text.includes("<loc>")) continue;
    for (const m of r.text.matchAll(/<loc>([^<]+)<\/loc>/g)) {
      const loc = m[1].trim();
      if (loc.endsWith(".xml")) queue.push(new URL(loc).pathname);
      else add(loc, "sitemap", p.includes("post-post") ? "post" : p.includes("category") ? "category" : undefined);
    }
  }

  /* 2. WP REST API. */
  const rest = {};
  for (const type of ["pages", "posts", "categories", "tags"]) {
    rest[type] = [];
    for (let page = 1; ; page++) {
      const r = await getText(`${ORIGIN}/wp-json/wp/v2/${type}?per_page=100&page=${page}`);
      if (r.status !== 200) break;
      const items = JSON.parse(r.text);
      rest[type].push(...items);
      const total = Number(r.headers.get("x-wp-totalpages") ?? 1);
      if (page >= total) break;
    }
    for (const it of rest[type]) {
      if (!it.link) continue;
      const title = it.title?.rendered ?? it.name ?? "";
      add(it.link, "rest", type === "posts" ? "post" : type === "categories" ? "category" : type === "tags" ? "tag" : "page", title);
    }
  }
  await fs.writeFile(path.join(ROOT, "raw", "rest.json"), JSON.stringify(rest, null, 1));
  return { found, sitemapLog };
}

/* ---------- in-page extraction (runs in the browser) ---------- */
function extractInPage() {
  const abs = (u) => {
    try {
      return u ? new URL(u, location.href).href : null;
    } catch {
      return null;
    }
  };
  const largestSrcset = (s) => {
    if (!s) return null;
    let best = null;
    let bw = -1;
    for (const part of s.split(",")) {
      const [u, w] = part.trim().split(/\s+/);
      const n = parseInt(w || "0", 10);
      if (n > bw) {
        bw = n;
        best = u;
      }
    }
    return abs(best);
  };
  const clean = (t) => (t || "").replace(/\s+/g, " ").trim();
  const meta = (sel) => document.querySelector(sel)?.getAttribute("content") ?? null;
  const og = {};
  document.querySelectorAll('meta[property^="og:"], meta[name^="twitter:"]').forEach((m) => {
    og[m.getAttribute("property") || m.getAttribute("name")] = m.getAttribute("content");
  });

  const rootEl = document.querySelector('[data-elementor-type="wp-page"], [data-elementor-type="wp-post"]') || document.querySelector("main") || document.body;
  const headings = [...document.querySelectorAll("h1,h2,h3,h4")].map((h) => ({ level: +h.tagName[1], text: clean(h.textContent) })).filter((h) => h.text);

  /* Region detection: header = top section containing the nav; footer = from the "Vrei sa lucram" CTA. */
  const topSections = [...rootEl.querySelectorAll(":scope > .elementor-section, :scope > .e-con, :scope > section, :scope > div > .elementor-section")];
  const headerSection = topSections.find((s) => s.querySelector("nav"));
  const ctaHeading = [...rootEl.querySelectorAll(".elementor-heading-title")].find((h) => /Vrei sa lucr/i.test(h.textContent));
  const footerSection = ctaHeading ? ctaHeading.closest(".elementor-top-section, .e-con.e-parent, section") : null;
  const regionOf = (el) => {
    if (headerSection && headerSection.contains(el)) return "header";
    if (footerSection && (footerSection.contains(el) || (footerSection.compareDocumentPosition(el) & Node.DOCUMENT_POSITION_FOLLOWING))) return "footer";
    return "content";
  };

  const images = [];
  const pushImg = (img, ctx, extra = {}) => {
    const src = abs(img.getAttribute("data-src") || img.getAttribute("data-lazy-src") || img.getAttribute("src"));
    if (!src || src.startsWith("data:")) return;
    const link = img.closest("a")?.getAttribute("href");
    const fig = img.closest("figure");
    const r = img.getBoundingClientRect();
    images.push({
      src,
      largest: largestSrcset(img.getAttribute("data-srcset") || img.getAttribute("srcset")) || src,
      original: link && /\.(jpe?g|png|webp|gif)$/i.test(link) ? abs(link) : null,
      alt: img.getAttribute("alt") || "",
      caption: clean(fig?.querySelector("figcaption")?.textContent) || null,
      width: +img.getAttribute("width") || img.naturalWidth || null,
      height: +img.getAttribute("height") || img.naturalHeight || null,
      top: Math.round(r.top + scrollY),
      region: regionOf(img),
      context: ctx,
      ...extra,
    });
  };

  const blocks = [];
  const widgets = [...rootEl.querySelectorAll(".elementor-widget")].filter((w) => !w.parentElement.closest(".elementor-widget"));
  const useWidgets = widgets.length > 0;
  const units = useWidgets ? widgets : [...rootEl.querySelectorAll("h1,h2,h3,h4,h5,h6,p,ul,ol,table,img,blockquote,a.button,iframe,form")];

  for (const w of units) {
    const type = (w.getAttribute("data-widget_type") || w.tagName.toLowerCase()).replace(/\.default$/, "");
    const region = regionOf(w);
    const hiddenOn = ["desktop", "tablet", "mobile"].filter((d) => w.classList.contains(`elementor-hidden-${d}`));
    const base = { type, region, hiddenOn: hiddenOn.length ? hiddenOn : undefined };
    const text = clean(w.innerText || w.textContent);
    const btns = [...w.querySelectorAll("a.elementor-button, a.wpr-button, .elementor-button-link")].map((a) => ({ label: clean(a.textContent), href: abs(a.getAttribute("href")) }));

    if (type === "divider" || type === "spacer") continue;
    if (/nav-menu/.test(type)) {
      blocks.push({ ...base, type: "nav", links: [...w.querySelectorAll(".wpr-nav-menu-container a, nav:first-of-type a")].map((a) => ({ label: clean(a.textContent), href: abs(a.getAttribute("href")) })) });
      continue;
    }
    if (type === "heading" || /^h[1-6]$/.test(type)) {
      const h = w.matches("h1,h2,h3,h4,h5,h6") ? w : w.querySelector("h1,h2,h3,h4,h5,h6,p,span,div");
      const a = w.querySelector("a");
      blocks.push({ ...base, type: "heading", level: h && /^H\d$/.test(h.tagName) ? +h.tagName[1] : null, text, href: a ? abs(a.getAttribute("href")) : undefined });
      continue;
    }
    if (type === "image" || type === "img") {
      const img = w.tagName === "IMG" ? w : w.querySelector("img");
      if (img) pushImg(img, "image");
      blocks.push({ ...base, type: "image", src: img ? abs(img.getAttribute("src")) : null, alt: img?.getAttribute("alt") || "", href: abs(w.querySelector("a")?.getAttribute("href")) || undefined });
      continue;
    }
    if (/gallery|carousel|slider|slides|grid|media-grid/.test(type)) {
      const before = images.length;
      w.querySelectorAll("img").forEach((img) => pushImg(img, type));
      const links = [...w.querySelectorAll("a[href]")].map((a) => abs(a.getAttribute("href"))).filter((h) => /\.(jpe?g|png|webp|gif)$/i.test(h || ""));
      /* Lazy/lightbox items with no <img>: take the anchor hrefs and data-* attributes. */
      const dataUrls = [...w.querySelectorAll("[data-src],[data-thumbnail],[data-elementor-lightbox-slideshow]")].map((e) => abs(e.getAttribute("data-src") || e.getAttribute("data-thumbnail") || e.getAttribute("href"))).filter((h) => /\.(jpe?g|png|webp|gif)$/i.test(h || ""));
      const extra = [...new Set([...links, ...dataUrls])];
      extra.forEach((u) => {
        if (!images.slice(before).some((i) => i.original === u || i.src === u || i.largest === u)) images.push({ src: u, largest: u, original: u, alt: "", caption: null, width: null, height: null, top: null, region, context: type + ":link" });
      });
      blocks.push({ ...base, type: "gallery", widget: type, items: images.slice(before).map((i) => i.original || i.largest || i.src), text: text || undefined });
      continue;
    }
    if (type === "button") {
      blocks.push({ ...base, type: "button", label: text, href: btns[0]?.href ?? abs(w.querySelector("a")?.getAttribute("href")) });
      continue;
    }
    if (type === "social-icons") {
      blocks.push({ ...base, type: "social", links: [...w.querySelectorAll("a")].map((a) => ({ label: clean(a.textContent) || a.className, href: a.getAttribute("href") })) });
      continue;
    }
    if (type === "video" || type === "google_maps" || w.querySelector("iframe")) {
      const iframe = w.querySelector("iframe");
      const settings = w.getAttribute("data-settings");
      blocks.push({ ...base, type: "embed", widget: type, src: iframe?.getAttribute("src") || iframe?.getAttribute("data-src") || null, title: iframe?.getAttribute("title") || null, settings: settings || undefined });
      continue;
    }
    if (w.querySelector("form") || type === "form") {
      const form = w.querySelector("form") || w;
      const fields = [...form.querySelectorAll("input,textarea,select")].filter((f) => f.type !== "hidden").map((f) => {
        const id = f.id;
        const label = id ? document.querySelector(`label[for="${id}"]`)?.textContent : null;
        return { name: f.name, type: f.type || f.tagName.toLowerCase(), label: clean(label) || null, placeholder: f.placeholder || null, required: f.required };
      });
      blocks.push({ ...base, type: "form", action: form.getAttribute?.("action") || null, fields, submit: clean(form.querySelector("button,[type=submit]")?.textContent || form.querySelector("[type=submit]")?.value) });
      continue;
    }
    /* Text-like widgets: keep HTML so the Markdown keeps lists/tables/emphasis. */
    const tables = [...w.querySelectorAll("table")].map((t) => [...t.rows].map((r) => [...r.cells].map((c) => clean(c.textContent))));
    w.querySelectorAll("img").forEach((img) => pushImg(img, type));
    const html = w.querySelector(".elementor-widget-container")?.innerHTML ?? w.innerHTML;
    if (!text && !tables.length) continue;
    blocks.push({ ...base, type: type === "text-editor" || /^(p|ul|ol|blockquote)$/.test(type) ? "text" : type, text, html, tables: tables.length ? tables : undefined, buttons: btns.length ? btns : undefined });
  }

  /* Background images (Elementor sections/columns/containers). */
  const backgrounds = [];
  rootEl.querySelectorAll(".elementor-section, .elementor-column, .elementor-widget-wrap, .e-con, .elementor-background-overlay, [style*='background']").forEach((el) => {
    const bg = getComputedStyle(el).backgroundImage;
    for (const m of bg.matchAll(/url\(["']?([^"')]+)["']?\)/g)) backgrounds.push({ src: abs(m[1]), region: regionOf(el) });
    const s = el.getAttribute("data-settings");
    if (s && s.includes("background_slideshow_gallery")) {
      try {
        JSON.parse(s).background_slideshow_gallery?.forEach((g) => backgrounds.push({ src: g.url, region: regionOf(el), slideshow: true }));
      } catch {}
    }
  });
  backgrounds.forEach((b) => images.push({ src: b.src, largest: b.src, original: null, alt: "", caption: null, width: null, height: null, top: null, region: b.region, context: b.slideshow ? "bg-slideshow" : "background" }));

  const links = [...document.querySelectorAll("a[href]")].map((a) => ({ href: abs(a.getAttribute("href")), label: clean(a.textContent), region: regionOf(a) })).filter((l) => l.href);
  const iframes = [...document.querySelectorAll("iframe")].map((f) => f.getAttribute("src") || f.getAttribute("data-src"));
  const contentText = blocks.filter((b) => b.region === "content").map((b) => b.text || b.label || "").join(" ");

  return {
    title: document.title,
    metaDescription: meta('meta[name="description"]'),
    canonical: document.querySelector('link[rel="canonical"]')?.href ?? null,
    robots: meta('meta[name="robots"]'),
    og,
    lang: document.documentElement.lang,
    headings,
    blocks,
    images,
    links,
    iframes,
    wordCount: contentText.split(/\s+/).filter(Boolean).length,
  };
}

function blocksToMarkdown(page) {
  const out = [`# ${page.title}`, "", `> Source: ${page.url}`, ""];
  if (page.metaDescription) out.push(`*Meta description:* ${page.metaDescription}`, "");
  for (const region of ["content", "header", "footer"]) {
    const bs = page.blocks.filter((b) => b.region === region);
    if (!bs.length) continue;
    out.push(region === "content" ? "---" : `---\n\n<!-- ${region} (shared chrome) -->`, "");
    if (region !== "content") continue; // chrome is identical on every page; documented once in the inventory
    for (const b of bs) {
      const hide = b.hiddenOn ? ` <!-- hidden on ${b.hiddenOn.join(", ")} -->` : "";
      if (b.type === "heading") out.push(`${"#".repeat(Math.min(6, (b.level ?? 3) + 0))} ${b.text}${b.href ? ` ([link](${b.href}))` : ""}${hide}`, "");
      else if (b.type === "text" || b.html) out.push(td.turndown(b.html || b.text).trim() + hide, "");
      else if (b.type === "image") out.push(`![${b.alt}](${b.src})${b.href ? ` → ${b.href}` : ""}${hide}`, "");
      else if (b.type === "gallery") out.push(`**Galerie (${b.items.length})**${hide}`, ...b.items.map((u) => `- ${u}`), "");
      else if (b.type === "button") out.push(`[**${b.label}**](${b.href})${hide}`, "");
      else if (b.type === "embed") out.push(`*Embed (${b.widget}):* ${b.src}`, "");
      else if (b.type === "form") out.push(`*Formular:* ${b.fields.map((f) => `${f.label || f.placeholder || f.name} (${f.type}${f.required ? ", obligatoriu" : ""})`).join(" · ")} → buton „${b.submit}”`, "");
      else if (b.type === "social") out.push(b.links.map((l) => `- ${l.label}: ${l.href}`).join("\n"), "");
      else if (b.type === "nav") out.push(b.links.map((l) => `- ${l.label}: ${l.href}`).join("\n"), "");
    }
  }
  return out.join("\n");
}

async function autoScroll(page) {
  await page.evaluate(async () => {
    await new Promise((resolve) => {
      let y = 0;
      const step = () => {
        y += 600;
        window.scrollTo(0, y);
        if (y < document.body.scrollHeight + 600) setTimeout(step, 120);
        else {
          window.scrollTo(0, 0);
          setTimeout(resolve, 400);
        }
      };
      step();
    });
  });
}

async function renderPage(browser, url) {
  const ctx = await browser.newContext({ userAgent: UA, viewport: { width: 1440, height: 900 }, locale: "ro-RO" });
  const page = await ctx.newPage();
  const res = await page.goto(url, { waitUntil: "networkidle", timeout: 90000 }).catch((e) => ({ status: () => 0, err: e }));
  const status = res?.status?.() ?? 0;
  await autoScroll(page);
  await page.waitForTimeout(500);
  const data = await page.evaluate(extractInPage);
  const slug = slugOf(url);
  if (SCREENS) {
    await page.screenshot({ path: path.join(ROOT, "screens", `${slug}-desktop.png`), fullPage: true }).catch(() => {});
    await page.setViewportSize({ width: 390, height: 844 });
    await page.waitForTimeout(400);
    await autoScroll(page);
    await page.screenshot({ path: path.join(ROOT, "screens", `${slug}-mobile.png`), fullPage: true }).catch(() => {});
  }
  await ctx.close();
  return { url, slug, status, ...data };
}

async function main() {
  for (const d of ["pages", "screens", "raw"]) await fs.mkdir(path.join(ROOT, d), { recursive: true });
  console.log("discovering…");
  const { found, sitemapLog } = await discover();
  console.log(`sitemap+REST: ${found.size} urls`);

  const browser = await chromium.launch();
  const results = new Map();
  const external = new Map();
  const queue = [ORIGIN + "/", ...found.keys()];
  const queued = new Set(queue);
  const linkGraph = {};
  if (!found.has(ORIGIN + "/")) found.set(ORIGIN + "/", { sources: new Set(), type: "page", title: "" });

  const worker = async () => {
    while (queue.length) {
      const url = queue.shift();
      if (ONLY.length && !ONLY.includes(slugOf(url))) continue;
      await politeDelay();
      let data;
      try {
        data = await renderPage(browser, url);
      } catch (e) {
        console.error("FAIL", url, e.message);
        results.set(url, { url, slug: slugOf(url), status: 0, error: e.message });
        continue;
      }
      results.set(url, data);
      console.log(String(data.status).padEnd(4), url, `${data.blocks.length} blocks, ${data.images.length} imgs`);
      await fs.writeFile(path.join(ROOT, "pages", `${data.slug}.json`), JSON.stringify(data, null, 1));
      await fs.writeFile(path.join(ROOT, "pages", `${data.slug}.md`), blocksToMarkdown(data));
      linkGraph[url] = [];
      for (const l of data.links) {
        const n = normalize(l.href);
        if (n) {
          linkGraph[url].push(n);
          const f = found.get(n) ?? { sources: new Set(), type: "page", title: "" };
          f.sources.add("crawl");
          found.set(n, f);
          if (!queued.has(n)) {
            queued.add(n);
            queue.push(n);
          }
        } else if (/^https?:/.test(l.href) && !l.href.includes("arhon.ro")) {
          const e = external.get(l.href) ?? { href: l.href, labels: new Set(), on: new Set() };
          e.labels.add(l.label);
          e.on.add(url);
          external.set(l.href, e);
        }
      }
    }
  };
  await Promise.all([worker(), worker()]);
  await browser.close();

  const urls = [...found.entries()].map(([url, f]) => {
    const r = results.get(url);
    return { url, slug: slugOf(url), type: f.type, status: r?.status ?? null, title: r?.title ?? f.title, sources: [...f.sources], inbound: Object.entries(linkGraph).filter(([, ls]) => ls.includes(url)).length };
  });
  await fs.writeFile(path.join(ROOT, "urls.json"), JSON.stringify(urls, null, 1));
  await fs.writeFile(path.join(ROOT, "external-links.json"), JSON.stringify([...external.values()].map((e) => ({ href: e.href, labels: [...e.labels], pages: e.on.size })), null, 1));
  await fs.writeFile(path.join(ROOT, "raw", "link-graph.json"), JSON.stringify(linkGraph, null, 1));
  await fs.writeFile(path.join(ROOT, "raw", "sitemaps.json"), JSON.stringify(sitemapLog, null, 1));
  console.log(`done: ${urls.length} urls, ${external.size} external links`);
}

main();
