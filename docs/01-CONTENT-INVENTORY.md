# 01 — Inventarul conținutului arhon.ro

Scrape realizat pe 1 decembrie 2026 din https://www.arhon.ro/ (WordPress + Elementor + Royal Addons, tema Astra).
Toate datele brute sunt în `scrape/`; scripturile sunt în `scrape/scripts/` (vezi README).

## 1. Cum a fost descoperit conținutul

| Metodă | Rezultat |
|---|---|
| `robots.txt` → `/wp-sitemap.xml` | 4 sub-sitemap-uri: pagini (68), articole (2), categorii (2), utilizatori (1). `/sitemap.xml` face 301, `/sitemap_index.xml` 404. |
| WP REST API (`/wp-json/wp/v2/…`) | Deschis. 68 pagini, 2 articole, 2 categorii, 0 etichete, 670 fișiere media. Niciun custom post type pentru proiecte: **fiecare proiect este o pagină Elementor separată**. |
| Crawler BFS (Playwright, 2 pagini simultan, 300–500 ms pauză) | Nicio pagină nouă față de sitemap + API (bun: nu există pagini orfane necunoscute), plus pagina de autor. |
| **Total** | **73 URL-uri** (`scrape/urls.json`), 72 cu status 200, 1 cu 404 (`/pagină-exemplu/`, pagină demo WordPress listată în sitemap). |

Linkuri externe găsite (`scrape/external-links.json`): 3 trimiteri legislative reale (legislatie.just.ro HG 766/1997, Regulamentul privind categoria de importanță, P100-1/2013 pe mlpda.ro), restul sunt linkuri ale temei (Astra, WordPress, Gravatar) și **două linkuri stricate** (`http://Design` pe /servicii/ și `http://1-hale-moderne-metalice-depozitare-birouri-otopeni.jpeg/` pe o pagină de proiect).

## 2. Pagini

| Tip | Număr | URL-uri |
|---|---|---|
| Pagini principale | 9 | `/` (Acasă), `/despre-noi-2/`, `/servicii/`, `/consultanta/`, `/etape-proiectare/`, `/executie/`, `/preturi/`, `/legislatie/`, `/contact/` |
| Pagini de categorie | 6 | `/proiecte-2/`, `/case/`, `/rezidentiale/`, `/turism-si-agrement/`, `/industriale-administrative/`, `/scoli-si-gradinite/` |
| Pagini de proiect | **43** | vezi tabelul din §3 (brief-ul menționa ~18: acelea sunt doar cele din „Proiecte recente” de pe Acasă) |
| Articole reale (publicate ca pagini) | 3 | `/definire-termeni-de-specialitate/` (3.469 cuvinte), `/categorii-si-clase-de-importanta-ale-cladirilor/` (866), `/determinarea-riscului-de-incendiu-la-cladiri-de-productie-si-sau-depozitare/` (712, publicat dar **nelegat de nicăieri**) |
| Blog | 1 | `/blog/` listează doar primele două articole de mai sus |
| Resturi WordPress / ciorne | 9 | `/salut-lume/`, `/hello-world/` (articolele demo, **singurele „posturi” reale din blog**), `/sample-page/`, `/pagină-exemplu/` (404), `/acasa-2/` (copie de lucru a paginii Acasă), `/home/`, `/proba-meniu/`, `/documentatie-autorizatie-construire/` (goală), `/author/contactarhon-ro/`, plus 2 arhive de categorie |

Fiecare pagină are `scrape/pages/<slug>.json` (titlu, meta, headings, fiecare bloc de text în ordine, butoane și destinații, imagini cu `srcset` maxim și originalul din lightbox, embed-uri, formulare), `scrape/pages/<slug>.md` (lizibil) și capturi `scrape/screens/<slug>-mobile.png` / `-desktop.png` (390 și 1440 px, full page, după scroll complet). Total: 146 capturi.

Header-ul și footer-ul sunt inserate în fiecare pagină ca secțiuni Elementor (nu ca template global); au fost marcate `region: header|footer` și documentate o singură dată:
- **Meniu:** Acasa · Despre noi · Servicii (Consultanta, Proiectare Generala → `/etape-proiectare/`, Executie) · Proiecte (Rezidentiale, Case, HoReca si agrement, Industriale administrative, Scoli si gradinite) · Preturi · Legislatie · Blog · Contact.
- **Footer:** „Vrei sa lucram impreuna? Contacteaza-ne” · „ARHON ARHITECTURA” · „Povestea incepe cu noi” · „Pe primul loc sunt oamenii. Proiectam intotdeauna cu beneficiarii nostri si transformam ideile lor in realitate. Realizam proiecte in toata tara si in strainatate.” · Social media (5 iconițe **fără link**) · tel: 0720275679 · Luni – Vineri 9.00 — 17.00 · e-mail: arhonarhitectura@gmail.com · Bucuresti, Sector 3, B-dul. Burebista nr. 1.

## 3. Proiecte (43)

Categoria a fost atribuită după natura proiectului: paginile de categorie vechi conțin casete-șablon rămase cu titlu și link greșit (ex. caseta „Casa Radu Pipera” din HoReCa duce la hala din Cernica; caseta „Locuinta individuala Snagov” din Școli duce la Bragadiru). Datele din coloana „Date” sunt citite din textul proiectului (`scrape/scripts/projects.mjs`, verificate manual); nu există niciun câmp structurat pe site. Sc = suprafață construită, Scd = suprafață construită desfășurată.

| # | Proiect (titlu nou) | Slug vechi → nou | Categorie | Locație | Date găsite în text | Imagini (randări / planșe) | Probleme |
|---|---|---|---|---|---|---|---|
| 1 | Case Pipera | `/proiecte-case-pipera/` → `/proiecte/case-pipera` | Case | Pipera, Ilfov | Sc 90 m²; Scd 180 m²; P+1 | 6 / 0 | 4 low-res |
| 2 | Water Residence | `/water-residence-germania/` → `/proiecte/water-residence-koln` | Rezidențiale | Köln, Germania | P+2; Beton armat; 35 ap. | 6 / 2 | 5 low-res; 5 dimensiune tipică AI |
| 3 | Imobil rezidențial Mamaia | `/imobil-rezidential-constanta/` → `/proiecte/imobil-rezidential-mamaia` | Rezidențiale | Mamaia, Constanța | — | 6 / 0 | 6 low-res; 3 dimensiune tipică AI |
| 4 | Hală depozitare și birouri Cernica | `/hala-cu-spatiu-de-birouri-cernica/` → `/proiecte/hala-depozitare-birouri-cernica` | Industriale & hale | Cernica, Ilfov | Sc 505 m²; Scd 580 m²; Structură metalică | 4 / 1 | — |
| 5 | Duplex Ilfov | `/duplex-ilfov/` → `/proiecte/duplex-ilfov` | Case | Ilfov | Structură metalică | 5 / 2 | Titlul H1 de pe pagină are greșeala „Dulpex”.; 1 low-res |
| 6 | Hală metalică Otopeni | `/hala-metalica-ilfov/` → `/proiecte/hala-metalica-otopeni` | Industriale & hale | Otopeni, Ilfov | Sc 505 m²; Scd 580 m²; Structură metalică | 2 / 1 | — |
| 7 | Complex case Voluntari | `/complex-case-voluntari/` → `/proiecte/complex-case-voluntari` | Case | Voluntari, Ilfov | Scd 200 m²; P+1 | 3 / 0 | 2 low-res; 2 dimensiune tipică AI |
| 8 | Ansamblu rezidențial Bragadiru | `/blocuri-bragadiru/` → `/proiecte/ansamblu-rezidential-bragadiru` | Rezidențiale | Bragadiru, Ilfov | P+5E; Beton armat; 410 ap. | 6 / 3 | 4 low-res; 2 dimensiune tipică AI |
| 9 | Locuințe colective Islanda | `/ansamblu-de-blocuri-islanda/` → `/proiecte/locuinte-colective-islanda` | Rezidențiale | Islanda | Sc 340 m²; P+1; Structură metalică ușoară; 14 ap. | 6 / 0 | 6 low-res; 6 dimensiune tipică AI; 1 imagini stoc/context excluse |
| 10 | Casă de vacanță Vâlcea | `/locuinta-unifamiliala-valcea/` → `/proiecte/casa-de-vacanta-valcea` | Case | Vâlcea | P; Structură metalică | 4 / 1 | — |
| 11 | Locuințe unifamiliale Cluj | `/locuinte-unifamiliale-cluj/` → `/proiecte/locuinte-unifamiliale-cluj` | Case | Cluj | Scd 176 m²; P+1 | 4 / 2 | — |
| 12 | Școala Pipera | `/scoala-pipera/` → `/proiecte/scoala-pipera` | Școli & grădinițe | Pipera, Ilfov | — | 4 / 0 | 1 imagini stoc/context excluse |
| 13 | Hotel & Spa Maramureș | `/hotel-si-spa-maramures/` → `/proiecte/hotel-spa-maramures` | HoReCa & agrement | Maramureș | Scd ≈ 5.500 m² | 10 / 3 | 10 low-res; 10 dimensiune tipică AI |
| 14 | Showroom și depozitare Săftica | `/showroom-si-depozitare-saftica/` → `/proiecte/showroom-depozitare-saftica` | Industriale & hale | Săftica, Ilfov | Sc 500 m²; Scd 590 m²; Structură metalică | 2 / 1 | 2 low-res; 2 dimensiune tipică AI |
| 15 | Cartier rezidențial cu blocuri, Islanda | `/bloc-cu-doua-etaje-islanda/` → `/proiecte/bloc-p2-reykjavik` | Rezidențiale | lângă Reykjavík, Islanda | Scd 1500 m²; P+2; Structură metalică ușoară; 23 ap. | 3 / 0 | 3 low-res; 3 dimensiune tipică AI |
| 16 | Casă parter Rânca | `/casa-parter-ranca/` → `/proiecte/casa-parter-ranca` | Case | Rânca, Gorj | Sc 70 m²; Structură metalică | 3 / 1 | 1 low-res |
| 17 | Locuință unifamilială P+M Pantelimon | `/locuinta-unifamiliala-parter-si-mansarda-pantelimon/` → `/proiecte/casa-pm-pantelimon` | Case | Pantelimon, Ilfov | Scd 142 m²; P+M; Structură metalică | 4 / 2 | — |
| 18 | Ansamblu rezidențial Reykjavík | `/ansamblu-blocuri-cu-doua-etaje-structura-metalica-islanda/` → `/proiecte/ansamblu-rezidential-reykjavik` | Rezidențiale | Reykjavík, Islanda | P+1 și P+2; Structură metalică; 15 și 23 / corp ap.; Finalizat | 10 / 0 | 7 low-res; 6 dimensiune tipică AI |
| 19 | Blocuri cu 14 apartamente, Islanda | `/ansamblu-locuinte-colective-islanda/` → `/proiecte/blocuri-14-apartamente-islanda` | Rezidențiale | lângă Reykjavík, Islanda | Sc 340 m²; Structură metalică ușoară; 14 ap. | 9 / 0 | Titlu identic cu /ansamblu-de-blocuri-islanda/ („Locuinte colective Islanda”), proiect diferit (blocuri cu 14 apartamente).; 2 low-res; 2 imagini stoc/context excluse |
| 20 | Ansamblu rezidențial Tunari | `/ansamblu-rezidential-tunari/` → `/proiecte/ansamblu-rezidential-tunari` | Rezidențiale | Tunari, Ilfov | Sc 181 m²; P+1 | 5 / 2 | 2 low-res |
| 21 | Viitorului Residence | `/viitorului-residence/` → `/proiecte/viitorului-residence` | Rezidențiale | București | Sc 1200 m²; Beton armat | 3 / 1 | 3 low-res |
| 22 | Casa Bedburg | `/casa-bedburg/` → `/proiecte/casa-bedburg` | Case | Bedburg, Germania | Sc 120 m²; Scd 300 m²; teren 405 m²; P+1; Beton armat | 4 / 3 | 6 low-res |
| 23 | Casă parter Cluj | `/casa-parter-cluj/` → `/proiecte/casa-parter-cluj` | Case | Cluj | P; Structură metalică | 4 / 1 | — |
| 24 | Casa Prejmer | `/casa-prejmer/` → `/proiecte/casa-prejmer` | Case | Prejmer, Brașov | Scd 160 m²; P+M; Structură metalică | 5 / 2 | — |
| 25 | Casa Radu Pipera | `/casa-radu-pipera/` → `/proiecte/casa-radu-pipera` | Case | Pipera, Ilfov | Scd 132 m²; P+1 | 5 / 2 | 1 low-res |
| 26 | Casa Sibiu | `/casa-sibiu/` → `/proiecte/casa-sibiu` | Case | Sibiu | Scd 190 m²; P+1; Structură metalică ușoară | 4 / 2 | — |
| 27 | Casă unifamilială Vidra | `/casa-unifamiliala-vidra/` → `/proiecte/casa-vidra` | Case | Vidra, Ilfov | P+1 | 4 / 2 | 4 low-res |
| 28 | Duplex Pipera | `/duplex-pipera/` → `/proiecte/duplex-pipera` | Case | Pipera, Ilfov | Scd 186 m²; P+1 | 5 / 2 | 2 low-res |
| 29 | Duplex Voluntari | `/duplex-voluntari/` → `/proiecte/duplex-voluntari` | Case | Voluntari, Ilfov | Scd 140 m²; P+1 | 5 / 2 | 1 low-res; 1 dimensiune tipică AI |
| 30 | Locuință individuală Islanda | `/locuinta-individuala-islanda/` → `/proiecte/casa-parter-islanda` | Case | Islanda | P; Structură metalică | 6 / 1 | 4 imagini stoc/context excluse |
| 31 | Locuință individuală Snagov | `/locuinta-individuala-snagov/` → `/proiecte/casa-parter-snagov` | Case | Snagov, Ilfov | P; Beton armat (cadre) | 2 / 4 | — |
| 32 | Locuință Pipera | `/locuinta-pipera/` → `/proiecte/locuinta-pipera` | Case | Pipera, Ilfov | P+1; Beton armat (cadre) | 6 / 0 | 5 low-res; 5 dimensiune tipică AI |
| 33 | Locuință unifamilială Tâncăbești | `/locuinta-unifamiliala-tancabesti/` → `/proiecte/casa-tancabesti` | Case | Tâncăbești, Ilfov | Sc 124 m²; Scd 234 m²; teren 1036 m²; P+1; Beton armat | 5 / 2 | 4 low-res |
| 34 | Parc logistic Otopeni | `/hale-depozitare-si-birouri-otopeni/` → `/proiecte/parc-logistic-otopeni` | Industriale & hale | Otopeni, Ilfov | — | 3 / 1 | 3 low-res |
| 35 | Hale metalice de depozitare Otopeni | `/hale-metalice-otopeni/` → `/proiecte/hale-metalice-otopeni` | Industriale & hale | Otopeni, Ilfov | Scd 452 / hală (3 hale) m²; teren 3000 m²; Structură metalică | 5 / 1 | 5 low-res; 3 dimensiune tipică AI |
| 36 | Hală depozitare și birouri Cluj | `/hala-depozitare-si-birouri-cluj/` → `/proiecte/hala-depozitare-birouri-cluj` | Industriale & hale | Cluj | Sc 505 m²; Scd 580 m²; Structură metalică | 3 / 1 | — |
| 37 | Hală depozitare și birouri Danubiana | `/hala-depozitare-si-birouri-danubiana/` → `/proiecte/hala-depozitare-birouri-danubiana` | Industriale & hale | Danubiana, Ilfov | Scd 731 m²; Structură metalică | 5 / 2 | Textul spune „hala metalică din Măgurele”, titlul spune Danubiana. Locația de confirmat. |
| 38 | Hală metalică Măgurele | `/hala-metalica-magurele/` → `/proiecte/hala-metalica-magurele` | Industriale & hale | Măgurele, Ilfov | Scd 562 m²; Structură metalică | 9 / 2 | 7 low-res |
| 39 | Hală de producție și birouri Băicoi | `/hala-de-productie-si-birouri-baicoi/` → `/proiecte/hala-productie-baicoi` | Industriale & hale | Băicoi, Prahova | Sc 2230 m²; Scd 2230 m² | 4 / 1 | 1 low-res |
| 40 | Hotel & Spa Voineasa | `/hotel-spa-voineasa/` → `/proiecte/hotel-spa-voineasa` | HoReCa & agrement | Voineasa, Vâlcea | — | 7 / 0 | 3 low-res; 3 dimensiune tipică AI |
| 41 | Loc de joacă și evenimente Otopeni | `/loc-de-joaca-otopeni/` → `/proiecte/loc-de-joaca-otopeni` | HoReCa & agrement | Otopeni, Ilfov | P+1 | 7 / 2 | 1 low-res; 2 imagini stoc/context excluse |
| 42 | Hotel Eforie Nord | `/hotel-eforie-nord/` → `/proiecte/hotel-eforie-nord` | HoReCa & agrement | Eforie Nord, Constanța | — | 3 / 1 | Textul paginii este copiat de la Casa parter Rânca (descrie o casă de vacanță de 70 mp, nu un hotel). Descriere [DE COMPLETAT].; 1 low-res |
| 43 | Renovare grădiniță Vaslui | `/renovare-gradinita-vaslui/` → `/proiecte/renovare-gradinita-vaslui` | Școli & grădinițe | Vaslui | — | 1 / 0 | — |

**Publicate pe site-ul nou: 42.** Exclus: **Hotel Eforie Nord** — pagina veche este un șablon nefinalizat, cu textul *și imaginile* Casei parter Rânca; publicarea ar prezenta o casă drept hotel. URL-ul vechi face 301 la `/proiecte`, iar proiectul revine când clientul trimite materialele reale. La Hala Măgurele, prima imagine de pe pagina veche era randarea halei din Cernica (rest de șablon) și nu este atribuită Măgurelelui (regulă generală: o imagine publicată întâi pe pagina altui proiect nu se atribuie).

**Ce lipsește la toate proiectele:** anul, statusul (cu o singură excepție: Ansamblul din Reykjavík apare „Finalizat”), clientul/tipul de client, faza contractată (DTAC/PTh/DDE), echipa. Coordonatele proiectelor nu există (harta de pe site-ul nou folosește doar localitatea).

## 4. Imagini și fișiere

| | Număr |
|---|---|
| Fișiere în biblioteca media WordPress | 670 (842 MB: 497 JPEG, 144 PNG, 20 WebP, 4 GIF, 1 AVIF, 2 MP4, 1 PDF, 1 DOCX) |
| Imagini folosite efectiv pe pagini (unice după sha1) | **310** + logo-uri — descărcate la rezoluția originală (sufixele `-1024x683`, `-scaled`, `-e1730…` eliminate; s-a încercat întâi `original_image` din API) → `scrape/assets/<slug>/`, 359 MB |
| Surse duplicate (aceeași imagine, URL diferit) | 36, comasate în manifest (`duplicateSources`) |
| Imagini din bibliotecă nefolosite nicăieri | 349 — listate în manifest cu `unused, not-downloaded`; se descarcă cu `node scripts/assets.mjs --all` |
| Documente | `Descriere-1.docx`, `pla-parter-bloc-modern-doua-etaje-patru-apartamente-trei-patru-camere-1.pdf` (în `scrape/assets/_docs/`) |
| Planșe (planuri, secțiuni, fațade) | 70 — material excelent pentru site (diptic randare + plan) |
| Fotografii reale de șantier | 12 (structuri metalice ușoare în Islanda și România, hale, stație de epurare) |
| Sub 1600 px pe latura lungă (`low-res`) | 143 |
| Dimensiune tipică de generator AI (1024², 1536×1024, 1792×1024) | 53 — mai ales interioare și unele randări (Islanda, Maramureș, Mamaia). **De întrebat clientul** dacă sunt randări proprii sau imagini generate; nu sunt prezentate ca fotografii. |
| Numele fișierului indică generare AI | 4 (`…_remix`, `Image-Generation…`, `AI2-1.webp`) |

`scrape/assets/manifest.json` are pentru fiecare fișier: `file, sourceUrl, width, height, bytes, sha1, usedOn[], alt, kind, flags[]`. Contact sheet-urile (`scrape/assets/_contact/sheet-01…07.jpg`) au fost verificate vizual una câte una.

### Imagini excluse de pe site-ul nou (și motivul)

| Fișier | Pagina | Dimensiune | Motiv |
|---|---|---|---|
| `ansamblu-blocuri-cu-doua-etaje-structura-metalica-islanda/20260331_1507_Bucatarie-Primitoare-Moderna_remix_01kn1wmkb9eqrrt6yyn72sd7qx.png` | ansamblu-blocuri-cu-doua-etaje-structura-metalica-islanda | 1024×1024 | ai-generated-suspect, low-res |
| `ansamblu-blocuri-cu-doua-etaje-structura-metalica-islanda/20260331_1505_Atmosfera-Calda-Nordica_remix_01kn1wg47ve86tnkrns75azbzb.png` | ansamblu-blocuri-cu-doua-etaje-structura-metalica-islanda | 1024×1024 | ai-generated-suspect, low-res |
| `ansamblu-blocuri-cu-doua-etaje-structura-metalica-islanda/20260331_1459_Image-Generation_simple_compose_01kn1w6410evwssfjs8p10z8z2.png` | ansamblu-blocuri-cu-doua-etaje-structura-metalica-islanda | 1024×1024 | ai-generated-suspect, low-res |
| `ansamblu-de-blocuri-islanda/amplasament.jpg` | ansamblu-de-blocuri-islanda | 1245×1151 | context-stock, low-res |
| `ansamblu-locuinte-colective-islanda/11-tarm-islanda-olfus.jpg` | ansamblu-locuinte-colective-islanda | 960×719 | context-stock, low-res |
| `blog/explicare-termeni-specialitate-1.jpg` | blog, legislatie | 1804×1200 | stock |
| `blog/city-silhouette-png-5-1.png` | blog, legislatie | 2438×763 | stock |
| `categorii-si-clase-de-importanta-ale-cladirilor/1044099-city-cityscape-photography-skyline-skyscraper-USA-birds-eye-view-Chicago-metropolis-suburb-urban-area-metropolitan-area-human-settlement-neighbourhood-residential-area-1-1.jpg` | categorii-si-clase-de-importanta-ale-cladirilor | 2048×1365 | stock |
| `case/Servicii-proiectare-e1729631279681-1.jpg` | case | 1363×896 | low-res, stock |
| `categorii-si-clase-de-importanta-ale-cladirilor/Seismic-Design-Philosophy-for-Building-1.gif` | categorii-si-clase-de-importanta-ale-cladirilor | 1584×691 | low-res, stock |
| `consultanta/consultanta-arhitectura-proiectare-1.jpg` | consultanta | 1000×600 | low-res, stock |
| `consultanta/consultanta-clienti-multumiti-1.jpg` | consultanta | 900×600 | low-res, stock |
| `definire-termeni-de-specialitate/DTAC-1.webp` | definire-termeni-de-specialitate | 1200×720 | low-res, stock |
| `definire-termeni-de-specialitate/casa_mica_sat_fara_autorizatie_extinsa.jpg` | definire-termeni-de-specialitate | 896×1344 | low-res, stock |
| `definire-termeni-de-specialitate/ce-inseamna-proiect-PTH-1-1.webp` | definire-termeni-de-specialitate | 1000×1000 | low-res, stock |
| `definire-termeni-de-specialitate/Construction-site-management-DA-1.jpg` | definire-termeni-de-specialitate | 400×267 | low-res, stock |
| `despre-noi-2/Picture1-1.jpg` | despre-noi-2 | 452×309 | low-res, stock |
| `definire-termeni-de-specialitate/demolition-worker-demolish-building-stick-figure-pictogram-icon-cliparts-vector-scaled-1.jpg` | definire-termeni-de-specialitate | 2560×2560 | stock |
| `despre-noi-2/emannuel-faber-numit-sa-conduca-noul-consiliu-pentru-standarde-internationale-de-sustenabilitate-a8819-1.jpg` | despre-noi-2 | 660×400 | low-res, stock |
| `determinarea-riscului-de-incendiu-la-cladiri-de-productie-si-sau-depozitare/securitate-la-incendiu-cladiri-de-productie-depozitare-1.jpg` | determinarea-riscului-de-incendiu-la-cladiri-de-productie-si-sau-depozitare | 564×846 | low-res, stock |
| `etape-proiectare/servicii-proiectare-3-1.jpg` | etape-proiectare | 595×297 | low-res, stock |
| `etape-proiectare/autorizat-1.jpeg` | etape-proiectare | 1252×1010 | low-res, stock |
| `etape-proiectare/executie-1.jpeg` | etape-proiectare | 800×533 | low-res, stock |
| `executie/bloc-modern-1.jpeg` | executie | 1024×648 | low-res, stock |
| `executie/AI2-1.webp` | executie | 1024×1024 | ai-generated-suspect, low-res, stock |
| `home/222-1.gif` | home | 1280×720 | low-res, stock |
| `loc-de-joaca-otopeni/d36248965eeac65b05ca64e1a637302e-1.jpg` | loc-de-joaca-otopeni | 563×375 | low-res, stock |
| `loc-de-joaca-otopeni/0051dc59f5cc3915843e75628997e93e-1.jpg` | loc-de-joaca-otopeni | 563×375 | low-res, stock |
| `locuinta-individuala-islanda/vatnajokull-glacier-eastern-iceland-iceland-northern-europe-838106342-ab805d2ab701454192be16aebf9a5365.jpg` | locuinta-individuala-islanda | 2120×1415 | context-stock |
| `locuinta-individuala-islanda/vulcanul-Hekla-Islanda.jpeg` | locuinta-individuala-islanda | 514×335 | context-stock, low-res |
| `preturi/pret-proiect-hala-depozitare-1.png` | preturi | 768×353 | low-res, stock |
| `preturi/calitate-suport-inovatie-proiectare-arhitectura-1.jpg` | preturi | 900×549 | low-res, stock |
| `proiecte-2/propunere-interior-scoala-moderna-1.jpg` | proiecte-2, scoala-pipera | 736×736 | low-res, stock |
| `servicii/Executie-arhon-1.jpg` | servicii | 1200×800 | low-res, stock |
| `servicii/consultanta-arhon-1.webp` | servicii | 1366×912 | low-res, stock |
| `servicii/construction-blueprint-building-illustration-design-architecture-structure-plan-development-engineering-305878805-1.webp` | servicii | 800×449 | low-res, stock |
| `_site/Logo-Retina-2-1.png` | _brand | 270×87 | low-res, template-demo |
| `_site/Logo-Retina-1.png` | _brand | 440×260 | low-res, template-demo |
| `_site/Logo-2-1-1.png` | _brand | 135×44 | low-res, template-demo |
| `_site/client-logo-4-1.png` | _brand | 136×27 | low-res, template-demo |
| `_site/Logo-2.png` | _brand | 220×130 | low-res, template-demo |
| `_site/client-logo-5-1.png` | _brand | 119×28 | low-res, template-demo |
| `_site/client-logo-3-1.png` | _brand | 114×26 | low-res, template-demo |
| `_site/client-logo-2-1.png` | _brand | 130×30 | low-res, template-demo |

Logo-ul (`_site/LOGO-FIRMA-1.jpg`, 280×112, JPEG) și `logo-1-1.png` (615×272) sunt păstrate ca referință; noul logo este redesenat vectorial (vezi `03-BRAND.md`).

## 5. Prețuri

Reconstituite în `scrape/pricing.json`. Maparea pachet ↔ preț **este clară pe desktop** (trei coloane, fiecare cu subtitlul ei): DTAC de la 19 €/m² („Include proiect structura faza PTh”), PTh de la 24 €/m² („Include imagini fotorealiste”, marcat „Alegerea clientului”), DDE de la 26 €/m² („Include o vizita pe santier gratuita”). Pachetele sunt cumulative. Hale DTAC de la 15 €/m². Minim proiect casă DTAC: 1.900 €. Documente: CU 100 €, DTAD min. 600 €, DTOE min. 100 €, împrejmuire de la 100 €, studiu de însorire 200–600 €.

Ambiguități de confirmat: TVA inclus sau nu; baza de calcul a „Euro/mp” (Sc sau Scd); câte vizite pe șantier sunt incluse (DDE spune „gratuită”, /etape-proiectare/ spune „presupun un cost suplimentar”); „structură detaliată PT” la hale (probabil PTh).

## 6. SEO (baseline în `scrape/seo.json`)

- **0 din 73 de pagini au meta description.** Titlurile sunt generice „<Pagină> – ARHON ARHITECTURA”, fără diacritice.
- 65 din 73 de pagini **nu au H1** (titlurile sunt H2/H3 sau text formatat).
- 474 din 613 imagini de conținut **nu au text alternativ**.
- Fiecare pagină are 71+ linkuri interne (meniul duplicat desktop + mobil), dar paginile de proiect nu se leagă între ele decât prin „Proiectul următor”.
- Nu există Open Graph, JSON-LD sau date de business structurate.
- Harta 301 completă (URL vechi → URL nou) este în `scrape/redirects.json` (72 de reguli) și este servită de site-ul nou.

## 7. Probleme de calitate (tabel)

| Problemă | Unde | Gravitate |
|---|---|---|
| Fără diacritice în titluri, meniu, footer, butoane, prima jumătate din /etape-proiectare/, /executie/ | Global | Mare — corectat pe site-ul nou |
| Pagină duplicat: Hotel Eforie Nord are textul și imaginile Casei parter Rânca | `/hotel-eforie-nord/` | Mare — exclus de pe site-ul nou (301 → `/proiecte`), `[DE COMPLETAT]` |
| Locație contradictorie: „Danubiana” în titlu, „Măgurele” în text | `/hala-depozitare-si-birouri-danubiana/` | Medie |
| Două proiecte diferite cu același titlu „Locuinte colective Islanda” | `/ansamblu-de-blocuri-islanda/`, `/ansamblu-locuinte-colective-islanda/` | Medie — redenumite pe site-ul nou |
| Greșeli: „Dulpex”, „Cerificatul”, „indentificarea”, „execturie” (nume fișier), „architect” | Diverse | Mică — corectate |
| Formularul de contact este anunțat („completați formularul”) dar **nu există** | `/contact/` | Mare |
| Iconițele social media nu au linkuri | Footer, toate paginile | Mare |
| Link stricat „Design” → `http://Design` | `/servicii/` | Mică |
| Casete de categorie cu titlu și link greșit | `/turism-si-agrement/`, `/scoli-si-gradinite/`, `/industriale-administrative/` | Medie |
| Blogul are doar articolele demo „Salut lume!” / „Hello world!”; articolele reale sunt pagini | `/blog/` | Medie |
| Pagini demo/ciorne publice și indexabile (`/sample-page/`, `/acasa-2/`, `/proba-meniu/`, …) | Sitemap | Medie — redirecționate 301 |
| Imagine de presă (Emmanuel Faber) folosită pe Despre noi; imagini stoc „arhitecți cu planșe”, strângeri de mână | `/despre-noi-2/`, `/consultanta/`, `/servicii/` | Mare — excluse |
| Logo-uri demo ale temei (Thunderbird, logoipsum) în biblioteca media și în secțiuni ascunse | `_site/` | Mică — excluse |
| Adresă de e-mail Gmail | Global | Medie — recomandare `@arhon.ro` |
| Fără nume de arhitecți, fără echipă, fără număr OAR, fără date firmă (CUI, Reg. Com.) | Global | Mare — `[DE COMPLETAT]` |
| Contradicție: DDE „vizită pe șantier gratuită” vs. „consultații în timpul construirii presupun cost suplimentar” | `/preturi/` vs. `/etape-proiectare/` | Medie |
| Doar „Euro/mp”, fără bază de calcul și fără mențiune TVA | `/preturi/` | Medie |
