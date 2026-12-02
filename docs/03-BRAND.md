# 03 — Identitatea Arhon Arhitectură: „Linia”

Board-ul vizual este în site, la `/brand` (neindexat). Acest document explică deciziile.

## 1. Poziționare

**De la** „accesibil, prietenos, rapid” **la** „precis, onest și sustenabil, de la prima schiță până la chei”.

Promisiunea umană rămâne — „Pe primul loc sunt oamenii”, „Tu vii cu un vis, noi îl materializăm” — dar este spusă cu autoritatea unui arhitect: cu cote, faze și prețuri pe metru pătrat, nu cu superlative.

**Pentru cine scriem:** familia care își face prima casă și dezvoltatorul care încredințează un ansamblu de 400 de apartamente. Amândoi vor același lucru: să știe exact ce primesc, cât costă și cine răspunde.

**Dovezi pe care stă poziționarea** (toate din conținutul existent): structura metalică ușoară (printre primii), sisteme pentru clădiri eficiente, prețuri publice pe m², proiectare integrată plus execuție prin parteneri, proiecte în Germania și Islanda.

## 2. Tonul

- **Calm, exact, sigur.** Fraze scurte. Un verb pe propoziție când se poate.
- **Termenii tehnici se folosesc corect și se explică o singură dată:** CU (certificat de urbanism), DTAC (documentația pentru autorizarea construirii), AC (autorizația de construire), PTh (proiect tehnic), DDE (detalii de execuție).
- **Cifre în loc de adjective:** „de la 19 €/m²”, „1–2 săptămâni”, „30 de zile”, nu „rapid” și „accesibil”.
- **Fără superlative și fără promisiuni nesusținute.** Nu „cei mai buni”, nu „garantăm”.
- **Tutuire caldă în texte de marketing** (pe linia site-ului vechi: „vii cu un vis”), politețe formală în documente contractuale.
- **Diacritice corecte peste tot**, cu virgulă dedesubt: ș ț (U+0219, U+021B), niciodată ş ţ cu sedilă.

Exemple:

| Înainte | După |
|---|---|
| Este simplu: tu vii cu un vis iar noi il materializam. | Vii cu un *vis*. Noi îl desenăm, îl autorizăm și îl construim. |
| servicii de inalta calitate, accesibile, prietenoase si rapide | Prețuri publice pe metru pătrat și un singur arhitect de la schiță la chei. |
| Proiectarea… Cum functioneaza? Cat dureaza? | Cum funcționează. *Cât durează.* |

## 3. Ideea care leagă totul: Linia

Orice clădire începe ca o linie pe hârtie. Linia devine plan, planul devine secțiune, secțiunea se extrudează în volum, volumul primește lumină și devine casă:

**linie → plan → secțiune → volum → lumină → locuit**

Aplicări:
- **Logo:** simbolul se desenează dintr-o linie (trei trasee, grosime constantă).
- **Preloader / tranziție („foaia”):** o foaie de hârtie de desen acoperă pagina, simbolul se desenează, linia de cotă de sub wordmark se întinde, foaia se ridică.
- **Hero-ul paginii principale:** o linie devine planul real al Casei parter Rânca (trasat din planșa biroului), planul se rotește și se extrudează în volum, o structură metalică ușoară apare pentru o clipă prin pereți, acoperișul „se așază”, apoi randarea reală ia locul desenului.
- **Micro-mișcare:** titluri care urcă din măști de linie, imagini care se derulează ca o planșă de pe rulou, linii de cotă care se întind cu capete la 45°, grosimea literelor care se deschide cu viteza de scroll.

## 4. Sistemul de logo

**Ce păstrăm din logo-ul vechi** (`LOGO-FIRMA.jpg`: „arh” gri subțire + „on” magenta, cu „o” desenat ca buton de pornire): numele și magenta. Restul este redesenat vectorial.

**Simbol** — un „A” care este simultan:
1. secțiunea unui acoperiș în două ape (căpriori),
2. un nod de fermă din oțel ușor (montant + tirant),
3. litera A din ARHON.

Trei trasee, grosime constantă 2,6 / 48 unități, capete drepte (square), îmbinare la colț (miter). Ordinea de desen (pentru animație): căpriori → montant → tirant. **Tirantul este „linia activă”**: magenta în versiunile color — moștenirea lui „on”.

```
căpriori  M7 41 L24 7 L41 41
montant   M24 7 V26
tirant    M14.5 26 H33.5
```

**Wordmark:** ARHON în Archivo, lățime 125 (cea mai lată), semibold, spațiere +0,07 em. **Descriptor:** ARHITECTURĂ în JetBrains Mono, spațiere 0,42 em, așezat pe o linie de cotă cu capete.

**Variante** (componente în `site/components/brand/logo.tsx`, fișiere în `site/public/brand/`):
| Variantă | Folosire |
|---|---|
| Orizontal (simbol + wordmark + descriptor) | header, documente, semnături |
| Vertical (stacked) | foaia de preloader, avatar social, coperte |
| Simbol | favicon (`app/icon.svg`), watermark, colț de randare |
| O culoare (negru) | ștampilă pe planșe, gravură, fax/copiator |
| Pe întunecat | footer, prezentări pe graphite |

**Spațiu de protecție:** înălțimea tirantului (≈ 0,4 × înălțimea simbolului) pe toate laturile. **Dimensiune minimă:** simbolul 16 px; lockup-ul orizontal 120 px lățime.

**De făcut pentru tipar:** wordmark-ul este acum text live în Archivo; înainte de tipar se convertește în contururi (Illustrator/Figma) și se exportă `arhon-logo-horizontal.svg/.pdf`.

## 5. Culoare

Derivată din materiale pe care un arhitect le specifică; niciodată negru pur sau gri implicit.

| Token | Hex | Rol |
|---|---|---|
| `--paper` | #F2EFE8 | fundal principal: hârtia de desen |
| `--paper-2` | #E7E2D7 | secțiuni alternante |
| `--graphite-0` | #111213 | fundal închis: galeria, randarea de noapte |
| `--graphite-1/2` | #1B1C1E / #2A2B2E | text pe hârtie, suprafețe închise |
| `--concrete` / `-2` | #9C9890 / #C9C5BC | ton de sprijin, separatoare |
| `--steel` | #6F7A83 | structura metalică ușoară (povestea structurală) |
| `--accent` | **#B80A62** | magenta Arhon — o singură linie activă: CTA, pasul curent, tirantul |
| `--accent-light` | #F0599F | accentul pe graphite |
| `--blueprint` | #1D3A5F | doar secțiunile tehnice (etapele proiectării) |

Magenta vine din logo-ul vechi (eșantionat #C60868) și a fost adâncită o treaptă pentru contrast.

**Contrast verificat (WCAG):** magenta pe paper 5,6:1 · text principal (#1B1C1E) pe paper 14,9:1 · text secundar (#55565A) pe paper 6,4:1 · magenta-light pe graphite 5,9:1 · text secundar pe graphite (#A9A7A1) 7,8:1 · paper pe blueprint 10:1. Pe blueprint, magenta-light (3,6:1) apare doar la text mare (≥ 24 px) și la linii.

**Regula accentului:** un singur lucru magenta într-un ecran.

**Două moduri care alternează pe secțiuni:** *paper* (planșeta) și *graphite* (galeria / randarea de noapte). Beton și oțel sunt texturi și tonuri de sprijin.

## 6. Tipografie

Toate fonturile se încarcă cu `latin-ext` și au fost verificate cu ă â î ș ț (virgulă dedesubt).

| Rol | Font | Folosire |
|---|---|---|
| Display + text | **Archivo** (variabil, wdth 62–125, wght) | titluri (600), text 16–18 px, interlinie 1,6; axa de lățime se animă la scroll |
| Accent | **Instrument Serif** italic | un singur cuvânt emoțional pe titlu: „Vii cu un *vis*.” |
| Tehnic | **JetBrains Mono** | cote, faze, prețuri, coordonate, benzi de date, etichete |

Model de titlu: **afirmație în grotesk + *cuvânt serif italic***.

## 7. Limbaj grafic

- **Grila de desen:** linii fine la 12 px și 48 px, mascate radial, ca să nu devină tapet.
- **Linia de cotă:** linie subțire cu capete la 45° și etichetă mono („8.35”, „Din 2019 · 15+ ani”).
- **Hașura la 45°:** pentru zone „secționate”, evidențieri.
- **Axe (A, B, 1, 2):** cercuri cu literă/cifră — numerotarea secțiunilor de pe pagină.
- **Cote de nivel (▽ ±0.00, +3.00):** marcajele etapelor din timeline.
- **Cartușul:** colțul fiecărei planșe (proiect, scară, fază, planșă) devine element de interfață: benzi de date la proiecte, carduri, meniul, footer-ul.
- **Fotografie:** doar randările și fotografiile proprii, gradate unitar (neutru-cald; negre strânse la randările de noapte). Planurile și secțiunile stau lângă randări. Fără imagini stoc cu oameni care arată spre planșe. Imaginile cu dimensiuni tipice generatoarelor AI sunt marcate în manifest și trebuie confirmate de client.
- **Iconuri:** set propriu de linie, pe grila de 48 și cu grosimea simbolului (consultanță, proiectare, execuție, structură metalică, HRV, pompă de căldură, geotermal, solar, ape pluviale, izolație) — se desenează singure.

## 8. Mișcare

- Easing-uri: `draft` (0.65, 0, 0.35, 1) — creionul care trage o linie; `settle` (0.22, 1, 0.36, 1) — un volum care se așază.
- Se animă doar `transform`, `opacity`, `clip-path`, stroke. Tot ce mișcă are o variantă statică pentru „reduced motion”.
- Lista completă a atributelor de mișcare: README → „Motion”.

## 9. Aplicații (pe board)

Carte de vizită · planșă A3 cu cartuș · panou de șantier · semnătură e-mail · postare + story Instagram pentru lansări de proiect · copertă de ofertă · copertă de dosar de autorizare.

## 10. Recomandare: e-mail pe domeniu

Astăzi: `arhonarhitectura@gmail.com`. Pentru un dezvoltator, adresa e prima semnătură. Recomandăm `office@arhon.ro` și `nume@arhon.ro` (Google Workspace sau Microsoft 365 pe domeniul existent), cu redirecționarea adresei Gmail 12 luni. Până la migrare, site-ul folosește adresa Gmail (singura confirmată).
