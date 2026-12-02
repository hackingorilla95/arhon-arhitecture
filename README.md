# ARHON Arhitectură — scrape → identitate → site nou

Trei livrabile, în ordinea brief-ului:

| Fază | Unde | Ce |
|---|---|---|
| 1 · Scrape | `scrape/` + `docs/01`, `docs/02` | tot conținutul de pe arhon.ro: 73 URL-uri, 43 pagini de proiect, 310 imagini la rezoluție originală, prețuri, SEO, harta 301 |
| 2 · Brand | `docs/03-BRAND.md` + pagina `/brand` (neindexată) | „Linia”: logo vectorial, culoare, tipografie, limbaj grafic, aplicații |
| 3 · Site | `site/` | Next.js 16 (App Router) + TypeScript + Tailwind 4 + GSAP 3 + Lenis |

## Cum rulezi

### Scrape (Node 20+)

```powershell
cd scrape; npm install; npx playwright install chromium
```

```powershell
node scripts/scrape.mjs
```

Descoperă URL-urile (sitemap + WP REST + crawler BFS, 2 pagini simultan, 300–500 ms pauză) și salvează `pages/*.json|md`, capturi `screens/` (390 și 1440 px), `urls.json`, `external-links.json`.

```powershell
node scripts/assets.mjs; node scripts/curate.mjs; node scripts/projects.mjs; node scripts/report.mjs
```

- `assets.mjs` descarcă imaginile folosite pe site la rezoluție originală, deduplicate după sha1, plus `manifest.json` și contact sheet-uri (`assets/_contact/`). Cu `--all` descarcă și cele 349 de imagini nefolosite din bibliotecă (încă ~480 MB).
- `curate.mjs` aplică marcajele puse după verificarea vizuală (stoc, context, demo temă, fotografii de șantier, planșe).
- `projects.mjs` scrie `projects/*.json` + `index.json` (categorie, locație, date citite din text și verificate).
- `report.mjs` scrie `seo.json` și `pricing.json`.

### Site

```powershell
cd site; npm install
```

```powershell
npm run images; npm run content; npm run og
```

`images` optimizează imaginile utilizabile în `public/img/` (+ blur), `content` generează `content/*.json` (proiecte, articole, redirecturi), `og` generează imaginile Open Graph. Toate citesc din `../scrape`; rezultatele sunt deja în repo, deci pasul e necesar doar după un scrape nou.

```powershell
npm run dev
```

```powershell
npm run build; npm start
```

QA vizual (capturi pe secțiuni la 1440 × 900 și 390 × 844, verificare overflow și erori de consolă → `docs/screens/`):

```powershell
node scripts/shots.mjs http://localhost:3000 /,/proiecte/casa-parter-ranca
```

**Formularul de contact** trimite e-mail doar dacă există variabilele `RESEND_API_KEY`, `CONTACT_TO` (și opțional `CONTACT_FROM`). Fără ele, API-ul răspunde 503 și formularul oferă un e-mail precompletat către adresa biroului — niciun mesaj nu se pierde în tăcere. `NEXT_PUBLIC_SITE_URL` setează domeniul pentru canonical, sitemap și JSON-LD (implicit `https://www.arhon.ro`).

## Structura site-ului

`/` · `/despre` · `/servicii` (+ `/consultanta`, `/proiectare`, `/executie`) · `/proiecte` (index filtrabil, `?categorie=`) · `/proiecte/[slug]` (42) · `/sustenabilitate` · `/preturi` (cu estimator) · `/ghid-autorizare` · `/jurnal` + 3 articole · `/contact` · `/confidentialitate` · `/cookies` · `/termeni` · `/brand` (noindex).

- `lib/gsap.ts` — singurul loc unde se înregistrează pluginurile (ScrollTrigger, SplitText, CustomEase, MotionPath, Flip, DrawSVG), easing-urile `draft` și `settle`, `MOTION_OK` / `DESKTOP` / `INTRO_DELAY`.
- `components/motion/` — `smooth-scroll` (Lenis doar pe rotiță/trackpad, pe ceasul GSAP), `page-sheet` (preloader + tranziția „foaia”), `page-motion` (directorul de atribute), `draft-fx` (înclinare la viteză, butoane magnetice, cursor-cruce cu coordonate, bara de progres-cotă).
- `components/home/hero.tsx` + `hero-motion.tsx` + `ranca-model.ts` — hero-ul, compus ca o planșă: datele planșei sus, desenul în centru, cartușul (titlu + acțiuni) jos. La încărcare, schița Casei parter Rânca (trasată din planșa biroului) se desenează singură; la scroll (pin 180 % / 130 % pe telefon) planul se rotește și se ridică în volum, structura metalică apare o clipă, acoperișul „se așază”, iar randarea reală se deschide din conturul volumului până la tot ecranul. Cu „reduced motion”, diptic static plan + randare.
- **Pagina principală, pe capitole scurte** (după modelul tser-ro): hero → manifest → 3 benzi de servicii → 7 etape pe o linie de cotă → 3 proiecte + categorii → structura metalică → locații → prețuri → ghid → 3 acțiuni directe. Fiecare capitol se termină cu un link; detaliile stau în paginile interioare: indexul complet și harta în `/proiecte`, estimatorul și FAQ în `/preturi`, etapele complete în `/servicii/proiectare`, echipa în `/despre`, articolele în `/jurnal`. Lungime: de la ~32 la ~15,6 ecrane pe desktop.
- Secțiunile care doar animă (hero, etape, marquee, carduri de preț, benzi) sunt randate pe server; mișcarea stă în controlere client mici (`*-motion.tsx`), deci React hidratează mult mai puțin.
- Arhitectura e preluată din proiectul VEA (`lib/gsap.ts`, director de mișcare pe atribute, `gsap.matchMedia`, `html.js-motion` + failsafe CSS), nu și aspectul.

### Motion — atribute

`data-split` / `data-split-now` · `data-reveal` / `data-reveal-group` · `data-parallax="0.2"` · `data-img-reveal` · `data-draw` (scrub) / `data-draw="once"` · `data-dimension` · `data-count` · `data-scrub-words` · `data-chars-rise` · `data-wdth` · `data-card-expand` · `data-explode` (+ `data-layer`, `data-layer-label`). Setarea așteaptă fonturile și un moment liber după hidratare, apoi rulează câte un grup pe task, ca să nu blocheze inputul. Totul se revertează la schimbarea paginii.

## Redirecturi 301

Toate cele 73 de URL-uri vechi răspund cu **un singur 301** spre pagina nouă (verificat pe build-ul de producție: 73/73 → 200). Harta este în `scrape/redirects.json` / `site/content/redirects.json`; `next.config.ts` le servește, iar `proxy.ts` normalizează orice alt slash final (308). Paginile demo și ciornele WordPress merg spre pagina cea mai apropiată.

## Ce a rămas pe dinafară și de ce

- **Hotel Eforie Nord** — pagina veche este o copie nefinalizată a Casei parter Rânca (același text și aceleași imagini). 301 → `/proiecte` până la materialele reale.
- **Imagini:** 29 stoc (strângeri de mână, cască pe planșă, o fotografie de presă cu Emmanuel Faber pe Despre noi), 4 peisaje-context din Islanda, 8 logo-uri demo ale temei — lista completă în `docs/01-CONTENT-INVENTORY.md` §4. 349 de imagini din biblioteca media nu apar pe nicio pagină (listate în manifest, nedescărcate).
- **Articolele „Salut lume!” / „Hello world!”** — demo WordPress.
- Toate celelalte pagini, proiecte, articole și imagini utilizabile sunt pe site.

## `[DE COMPLETAT]` — întrebări pentru client

Lista completă și argumentată este în `docs/02-BUSINESS-UNDERSTANDING.md`. Pe scurt:

1. Denumire juridică, CUI, Reg. Com. (apar ca `[DE COMPLETAT]` în footer și în politica de confidențialitate).
2. Numele arhitecților, fotografii reale, numere OAR (blocul „Echipa” e placeholder; fără oameni stoc).
3. Linkurile reale de social media (iconițele vechi nu aveau linkuri; pe site nu apar până nu le primim).
4. Numărul de WhatsApp (presupus același mobil).
5. Pentru fiecare proiect: an, status, faza contractată, suprafață acolo unde lipsește.
6. Hotel Eforie Nord: text și imagini reale. Hala „Danubiana”: Danubiana sau Măgurele?
7. Cele 53 de imagini cu dimensiuni tipice generatoarelor AI (multe interioare): randări proprii sau generate? Se pot publica drept randări ale proiectului?
8. Prețuri: TVA inclus? „€/mp” la suprafața construită sau desfășurată? Pachete cumulative? Câte vizite pe șantier include DDE? Prețurile din 2024 mai sunt valabile?
9. Operatorul de date și durata de păstrare pentru formular; serviciul de e-mail; dacă vor analiză (bannerul are deja „Refuz” real).
10. Migrarea pe `@arhon.ro`.

## Verificarea finală (Faza 4)

| Criteriu | Stare |
|---|---|
| `docs/01`, `02`, `03` complete | ✔ |
| Tot conținutul pe site sau listat cu motiv | ✔ (vezi mai sus) |
| Toate URL-urile vechi fac 301, fără 404 din sitemap-ul vechi | ✔ 73/73; sitemap nou 60/60 → 200 |
| Capturi 390 × 844 și 1440 × 900 ale fiecărei secțiuni + o pagină de proiect, privite | ✔ `docs/screens/` — fără overflow real (singurele elemente semnalate sunt în containere tăiate: banda de lumină din hero, etichete SVG pe hartă), fără italice sau descendente tăiate |
| Hero linie → plan → volum → randare pe ambele lățimi; versiune statică la „reduced motion” | ✔ |
| Niciun layout repetat consecutiv la proiectele recomandate | ✔ (bleed · split · diptic · portret · noapte · mozaic) |
| Română cu diacritice corecte, fără Lorem ipsum, fără UI în engleză, fără fapte inventate | ✔ — singurele adăugiri externe sunt coordonatele biroului și codul poștal (OpenStreetMap) și centrele localităților pe hartă (marcate „localitatea, nu amplasamentul”) |
| Estimatorul respectă prețurile, minimul de 1.900 € și are disclaimer | ✔ (TVA și baza de calcul marcate `[DE COMPLETAT]`) |
| Fără erori de consolă / avertismente ScrollTrigger / triggere rămase după navigare | ✔ în rulările QA (dev + producție) |
| Lighthouse mobil: accesibilitate, SEO, best practices | ✔ 100 / 100 / 100 pe `/`, proiect, `/preturi`, `/contact` |
| Lighthouse mobil: performanță ≥ 90, LCP < 2,5 s, CLS < 0,05 | ⚠ **parțial.** CLS < 0,05 peste tot, TBT 40–160 ms. Performanță (simulare Lighthouse, 4G lent): `/` 81, proiect 82, `/proiecte` 80, `/preturi` 86. Ce le ține sub 90 este LCP-ul estimat (4–4,7 s): modelul de rețea al Lighthouse adună tot JS-ul cerut la început (React + GSAP ≈ 210 KB gzip). Măsurat cu CPU real încetinit ×4, LCP = FCP ≈ 0,4 s. |

**Ce s-a făcut pentru performanță:** JSON-ul cu toate proiectele (334 KB, cu 298 de placeholdere base64) ieșea în bundle-ul client printr-un import de formatter — mutat în `lib/format.ts`; secțiunile doar animate au devenit markup de server + controlere mici; pagina principală nu mai încarcă indexul, estimatorul, harta și FAQ-ul; bannerul de cookies e randat pe server; mișcarea se pornește după fonturi, în task-uri scurte; doar fontul principal e preîncărcat; plugin-ul MotionPath (nefolosit) scos.

**GSAP + Lenis încărcate după hidratare (făcut):** niciun controler nu mai importă `@/lib/gsap` static; totul trece prin `useMotion()` / `loadMotion()` din `lib/motion.ts` (import dinamic, o singură promisiune partajată, curățare în layout effect ca pin-urile și SplitText să fie anulate înainte ca React să scoată DOM-ul). Lenis se importă dinamic în `SmoothScroll`. `@gsap/react` nu mai e folosit. Rezultat: ~65 KB gzip (GSAP + plugin-uri + Lenis) ies din scripturile primei încărcări, în două chunk-uri cerute după hidratare. Lighthouse local (simulare 4G lent) rămâne în jur de 75–81 pe `/`: LCP-ul observat e ≈ 0,3 s, cel simulat ≈ 4,6 s, iar elementul LCP e textul bannerului de cookies. Ce rămâne în graful simulat: runtime-ul React/Next (≈ 130 KB gzip) și cele două fișiere Archivo preîncărcate (≈ 176 KB). Încercat și respins: Archivo fără preload (scorul nu s-a schimbat, CLS a crescut la 0,048).

**Fontul Archivo (subset, făcut):** Archivo nu mai vine din `next/font/google` (latin + latin-ext, ≈ 176 KB preîncărcați), ci din două fișiere proprii în `site/app/fonts/`, încărcate cu `next/font/local`. `archivo-latin.woff2` (49 KB) conține Latin-1, liniuțele, ghilimelele românești, „…” și €. `archivo-ro.woff2` (5 KB) conține Ă ă Ș ș Ț ț, plus variantele cu sedilă Ş ş Ţ ţ. Axa wght e limitată la 400–600 (singurele greutăți folosite; `strong` e 600), iar wdth e păstrată întreagă (62–125). Browserul trece glifă cu glifă prin lista de fonturi, așa că cele două fețe se comportă ca una. Fallback-ul „Archivo Fallback” (Arial cu metricile Archivo) e definit în `globals.css`. Ca să refaci fișierele, pornește de la fișierele Google (latin și latin-ext, variabile) și rulează:

```
python -m fontTools.subset latin.woff2 --unicodes="U+0000-00FF,U+2013-2014,U+2018-201E,U+2022,U+2026,U+20AC" --layout-features="kern,liga,calt,mark,mkmk,ccmp,locl" --no-hinting --flavor=woff2 --output-file=l.woff2
python -m fontTools.varLib.instancer l.woff2 wght=400:600 -o archivo-latin.woff2
python -m fontTools.subset latin-ext.woff2 --unicodes="U+102-103,U+15E-15F,U+162-163,U+218-21B" --layout-features="*" --flavor=woff2 --output-file=r.woff2
python -m fontTools.varLib.instancer r.woff2 wght=400:600 -o archivo-ro.woff2
```

Un caracter nou în afara acestor intervale (de ex. „→”) se afișează cu fontul de rezervă, la fel ca înainte. Tot cu ocazia asta, legenda tehnică din hero („Planșa 01 · …”) rămâne pe un singur rând (trunchiată, nu împărțită pe două): pe mobil se rupea în fontul de rezervă și revenea la un rând când sosea JetBrains Mono, iar desenul sărea 17 px (CLS ≈ 0,046).

**Lighthouse mobil după ambele schimbări** (local, `next start`, 3 rulări pe pagină): `/` 80–85, `/proiecte` 79–85, proiect 79, `/preturi` 88–89, `/contact` 90. CLS ≤ 0,008, TBT 20–70 ms. Ce rămâne în LCP-ul simulat (≈ 3,5–5,3 s; cel observat ≈ 0,3 s): runtime-ul React/Next.

**Pași următori pentru performanță:** măsurare pe hosting real cu CDN (Vercel) și RUM. Lighthouse local pe `next start` e pesimist, iar scorul variază de la o rulare la alta (LCP simulat de ≈ 4,2 sau ≈ 5,2 s pe aceeași pagină).

## Pași următori recomandați

1. Răspunsurile `[DE COMPLETAT]` de mai sus — în special echipa, datele firmei și prețurile.
2. E-mail pe domeniu (`office@arhon.ro`) și conectarea formularului (Resend sau SMTP).
3. Ședință foto: echipa, biroul, proiectele executate (mai ales halele și blocurile din Islanda).
4. Date pe proiect (an, status, fază, suprafață) — cartușul de pe fiecare pagină le afișează automat când apar în `scrape/projects/*.json`.
5. Rescrierea textelor de proiect în vocea nouă (acum sunt textele originale, curățate: diacritice cu virgulă, m², titluri, greșeli) — un proiect pe zi e un ritm realist.
6. Logo-ul în contururi pentru tipar (wordmark-ul e acum text live în Archivo).
7. Revizuire juridică a paginilor de confidențialitate, cookies și termeni.
