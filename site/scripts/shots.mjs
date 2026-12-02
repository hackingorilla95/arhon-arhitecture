/**
 * Visual QA: viewport screenshots of every homepage section (and any page) at
 * 1440×900 and 390×844, after scrolling each section into view so its motion
 * has played. Also samples the pinned hero at several progress points.
 *
 *   node scripts/shots.mjs [baseUrl=http://localhost:3210] [paths=/,/proiecte/casa-parter-ranca] [--reduced]
 * Output: ../docs/screens/<page>-<width>-<nn>-<name>.png
 * Uses Playwright from ../scrape/node_modules (installed for the crawl).
 */
import fs from "node:fs/promises";
import path from "node:path";
import { createRequire } from "node:module";

const SITE = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/(\w:)/, "$1")), "..");
const require = createRequire(path.join(SITE, "..", "scrape", "package.json"));
const { chromium } = require("playwright");

const args = process.argv.slice(2).filter((a) => !a.startsWith("--"));
const BASE = args[0] ?? "http://localhost:3210";
const PATHS = (args[1] ?? "/").split(",");
const REDUCED = process.argv.includes("--reduced");
const ONLY = process.argv.find((a) => a.startsWith("--only="))?.slice(7);
const OUT = path.join(SITE, "..", "docs", "screens");
await fs.mkdir(OUT, { recursive: true });

const sizes = [
  { w: 1440, h: 900, tag: "1440" },
  { w: 390, h: 844, tag: "390", mobile: true },
].filter((s) => !ONLY || s.tag === ONLY);

const browser = await chromium.launch();
for (const s of sizes) {
  const ctx = await browser.newContext({
    viewport: { width: s.w, height: s.h },
    deviceScaleFactor: 1,
    isMobile: !!s.mobile,
    hasTouch: !!s.mobile,
    reducedMotion: REDUCED ? "reduce" : "no-preference",
    locale: "ro-RO",
  });
  await ctx.addInitScript(() => localStorage.setItem("arhon-consent-v1", JSON.stringify({ necessary: true, analytics: false, date: "qa" })));
  const page = await ctx.newPage();
  const errors = [];
  page.on("console", (m) => (m.type() === "error" || m.type() === "warning") && errors.push(`${m.type()}: ${m.text()}`));
  page.on("pageerror", (e) => errors.push(`pageerror: ${e.message}`));
  for (const p of PATHS) {
    const name = p === "/" ? "home" : p.replace(/^\/|\/$/g, "").replace(/\//g, "_");
    await page.goto(BASE + p, { waitUntil: "networkidle" });
    await page.waitForTimeout(1800);
    const shot = async (label) => {
      const file = path.join(OUT, `${name}${REDUCED ? "-reduced" : ""}-${s.tag}-${label}.png`);
      await page.screenshot({ path: file });
      return file;
    };
    /* Hero progress samples (home only): the pin spans 220 % (desktop) / 140 % (phone) of the viewport. */
    if (p === "/" && !REDUCED) {
      const span = s.h * (s.mobile ? 1.4 : 2.2);
      for (const t of [0, 0.25, 0.36, 0.5, 0.6, 0.8, 1]) {
        await page.evaluate((y) => window.scrollTo(0, y), Math.round(span * t));
        await page.waitForTimeout(1600);
        await shot(`00-hero-${String(Math.round(t * 100)).padStart(3, "0")}`);
      }
    }
    /* Each top-level section of <main>: scroll its top to the viewport top, let motion play. */
    const tops = await page.evaluate(() =>
      [...document.querySelectorAll("main > section, main > div > section, main > article, footer")].map((el, i) => {
        const spacer = el.parentElement?.classList.contains("pin-spacer") ? el.parentElement : el;
        const r = spacer.getBoundingClientRect();
        return { i, top: Math.round(r.top + window.scrollY), h: Math.round(r.height), label: (el.getAttribute("aria-labelledby") || el.getAttribute("aria-label") || el.tagName).toLowerCase().replace(/[^a-z0-9ăâîșț]+/g, "-").slice(0, 28) };
      }),
    );
    let n = 1;
    for (const t of tops) {
      for (const off of t.h > s.h * 2.2 ? [0, 0.4, 0.8] : [0]) {
        await page.evaluate((y) => window.scrollTo(0, y), t.top + Math.round(t.h * off));
        await page.waitForTimeout(1300);
        await shot(`${String(n).padStart(2, "0")}-${t.label}${off ? `-${Math.round(off * 100)}` : ""}`);
      }
      n++;
    }
    /* Overflow check: anything wider than the viewport. */
    const overflow = await page.evaluate(() => {
      const w = document.documentElement.clientWidth;
      return [...document.querySelectorAll("body *")]
        .filter((el) => {
          const r = el.getBoundingClientRect();
          return r.right > w + 1 && getComputedStyle(el).position !== "fixed" && !el.closest("[data-mq-track], .pin-spacer [data-rail-card], [aria-hidden='true']");
        })
        .slice(0, 8)
        .map((el) => `${el.tagName}.${String(el.className).slice(0, 60)} → ${Math.round(el.getBoundingClientRect().right)}`);
    });
    console.log(`${s.tag} ${p}: ${tops.length} sections; overflow: ${overflow.length ? overflow.join(" | ") : "none"}`);
  }
  if (errors.length) console.log(`console (${s.tag}):\n  ${[...new Set(errors)].slice(0, 20).join("\n  ")}`);
  await ctx.close();
}
await browser.close();
