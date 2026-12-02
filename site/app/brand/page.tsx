import type { Metadata } from "next";
import Image from "next/image";
import { Icon, type IconName } from "@/components/brand/icons";
import { Descriptor, Logo, LogoStacked, Symbol } from "@/components/brand/logo";
import { PageMotion } from "@/components/motion/page-motion";
import { Cartus } from "@/components/ui/cartus";
import { Dimension } from "@/components/ui/dimension";
import { getProject } from "@/lib/content";
import { M } from "@/lib/media";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Brand board",
  robots: { index: false, follow: false },
  alternates: { canonical: "/brand" },
};

const COLORS = [
  { name: "Paper", v: "#f2efe8", use: "Fundal principal: hârtia de desen", ink: "#111213" },
  { name: "Paper 2", v: "#e7e2d7", use: "Secțiuni alternante, carduri", ink: "#111213" },
  { name: "Graphite 0", v: "#111213", use: "Fundal închis: galeria, randarea de noapte", ink: "#f2efe8" },
  { name: "Graphite 1", v: "#1b1c1e", use: "Text pe paper (14,9:1)", ink: "#f2efe8" },
  { name: "Concrete", v: "#9c9890", use: "Ton de sprijin, beton", ink: "#111213" },
  { name: "Concrete 2", v: "#c9c5bc", use: "Linii, separatoare", ink: "#111213" },
  { name: "Steel", v: "#6f7a83", use: "Structura metalică ușoară", ink: "#f2efe8" },
  { name: "Magenta Arhon", v: "#b80a62", use: "Accent: o singură linie activă (5,4:1 pe paper)", ink: "#f2efe8" },
  { name: "Magenta light", v: "#f0599f", use: "Accent pe graphite (5,0:1)", ink: "#111213" },
  { name: "Blueprint", v: "#1d3a5f", use: "Doar secțiunile tehnice (etape, planuri)", ink: "#f2efe8" },
];

const ICONS: IconName[] = ["consultanta", "proiectare", "executie", "steel", "hrv", "pompa", "geotermal", "solar", "apa", "izolatie"];

function Board({ n, title, children, dark }: { n: string; title: string; children: React.ReactNode; dark?: boolean }) {
  return (
    <section className={`border-t ${dark ? "ground-graphite on-graphite border-[var(--line-dark)]" : "border-[var(--line-soft)] bg-paper"} py-16 md:py-24`}>
      <div className="mx-auto max-w-[110rem] px-[var(--gutter)]">
        <div className={`flex items-center gap-4 ${dark ? "text-fog-soft" : "text-ink-soft"}`}>
          <span className="axis">{n}</span>
          <span className="label">{title}</span>
          <span className={`h-px flex-1 ${dark ? "bg-[var(--line-dark)]" : "bg-[var(--line-soft)]"}`} />
        </div>
        <div className="mt-10">{children}</div>
      </div>
    </section>
  );
}

export default function Brand() {
  const ranca = getProject("casa-parter-ranca")!;
  const water = getProject("water-residence-koln")!;
  return (
    <>
      <section data-header="light" className="relative bg-paper pt-[calc(var(--header-h)+4rem)] pb-20">
        <div className="grid-paper absolute inset-0" />
        <div className="relative mx-auto max-w-[110rem] px-[var(--gutter)]">
          <p className="label text-ink-soft">Brand board · intern · noindex</p>
          <h1 data-split-now className="font-display t-hero mt-6 max-w-[14ch]">
            Linia: o idee, <em className="text-accent">tot brandul.</em>
          </h1>
          <p className="lead mt-8 max-w-[60ch] text-ink-soft">
            Orice clădire începe ca o linie pe hârtie. Linia devine plan, planul devine secțiune, secțiunea se extrudează în volum, volumul primește lumină și devine casă. Logo-ul, paginile și fiecare animație urmează aceeași progresie:
          </p>
          <p className="font-mono mt-6 text-[0.85rem] tracking-[0.1em] uppercase">linie → plan → secțiune → volum → lumină → locuit</p>
        </div>
      </section>

      <Board n="1" title="Logo">
        <div className="grid gap-3 md:grid-cols-2">
          <div className="grid min-h-72 place-items-center border border-[var(--line-soft)] bg-paper p-10 text-[1.6rem] text-ink">
            <Logo />
          </div>
          <div className="grid min-h-72 place-items-center bg-graphite-0 p-10 text-[1.6rem] text-fog">
            <Logo bg="var(--graphite-0)" />
          </div>
          <div className="grid min-h-72 place-items-center border border-[var(--line-soft)] bg-paper-2 p-10 text-[1.1rem]">
            <LogoStacked bg="var(--paper-2)" />
          </div>
          <div className="grid grid-cols-3 gap-3">
            <div className="grid place-items-center border border-[var(--line-soft)] bg-paper p-6">
              <Symbol className="h-24 w-24" />
              <span className="label mt-3 text-ink-soft">Simbol</span>
            </div>
            <div className="grid place-items-center border border-[var(--line-soft)] bg-paper p-6">
              <Image src="/icon.svg" alt="Favicon" width={48} height={48} unoptimized className="h-12 w-12" />
              <span className="label mt-3 text-ink-soft">Favicon</span>
            </div>
            <div className="grid place-items-center border border-[var(--line-soft)] bg-paper p-6">
              <span className="grid h-24 w-24 place-items-center rounded-full border-2 border-ink">
                <Symbol className="h-14 w-14" accent={false} />
              </span>
              <span className="label mt-3 text-ink-soft">Ștampilă, o culoare</span>
            </div>
          </div>
        </div>
        <div className="mt-10 grid gap-10 md:grid-cols-[1fr_1.3fr] md:items-center">
          <div className="grid grid-cols-2 items-center gap-6">
            <figure className="border border-[var(--line-soft)] bg-white p-4">
              <Image src={M.oldLogo().src} alt="Logo-ul vechi" width={280} height={112} className="h-auto w-full" />
              <figcaption className="label mt-2 text-ink-soft">Înainte</figcaption>
            </figure>
            <figure className="border border-[var(--line-soft)] p-4 text-[1.05rem]">
              <Logo />
              <figcaption className="label mt-3 text-ink-soft">După</figcaption>
            </figure>
          </div>
          <div className="prose-arhon text-ink-soft">
            <p>
              <strong className="text-ink">Ce păstrăm:</strong> numele și magenta din „on” (eșantionat #C60868, adâncit la #B80A62 ca să treacă AA pe hârtie). Iconița „power” a vechiului logo devine ideea de linie activă: tirantul simbolului, singurul element colorat.
            </p>
            <p>
              <strong className="text-ink">Simbolul:</strong> un „A” care este și o secțiune prin acoperiș în două ape și un nod de fermă din oțel ușor — căpriori, montant, tirant. Trei trasee cu grosime constantă, desenate în ordine, ca să se poată desena singure (DrawSVG). Fișiere: <code>/brand/arhon-symbol.svg</code>, <code>arhon-symbol-mono.svg</code>.
            </p>
            <p>
              <strong className="text-ink">Wordmark:</strong> ARHON în Archivo la lățime maximă (wdth 125), semibold, spațiere optică +0,07 em; descriptorul ARHITECTURĂ în mono, spațiat larg, așezat pe o linie de cotă cu capete.
            </p>
          </div>
        </div>
      </Board>

      <Board n="2" title="Culoare">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-5 [&>*]:min-w-0">
          {COLORS.map((c) => (
            <div key={c.name} className="border border-[var(--line-soft)]">
              <div className="flex aspect-[4/3] items-end p-3" style={{ background: c.v, color: c.ink }}>
                <span className="font-mono text-[0.8rem]">{c.v}</span>
              </div>
              <div className="p-3">
                <p className="font-semibold">{c.name}</p>
                <p className="text-[0.82rem] text-ink-soft">{c.use}</p>
              </div>
            </div>
          ))}
        </div>
      </Board>

      <Board n="3" title="Tipografie">
        <div className="grid gap-10 lg:grid-cols-3">
          <div>
            <p className="label text-ink-soft">Display + text · Archivo (wdth 62–125)</p>
            <p className="font-display mt-4 text-6xl font-semibold" style={{ ["--wdth" as string]: 125 }}>
              ARHON
            </p>
            <p className="font-display text-6xl font-semibold" style={{ ["--wdth" as string]: 75 }}>
              ARHON
            </p>
            <p className="mt-4 text-lg">Șantier, țiglă, înălțime, structură — ă â î ș ț, Ă Â Î Ș Ț.</p>
          </div>
          <div>
            <p className="label text-ink-soft">Accent · Instrument Serif italic</p>
            <p className="font-display mt-4 text-6xl font-semibold">
              Vii cu un <em className="text-accent">vis.</em>
            </p>
            <p className="mt-4 text-ink-soft">Un singur cuvânt emoțional pe titlu, niciodată o frază întreagă.</p>
          </div>
          <div>
            <p className="label text-ink-soft">Tehnic · JetBrains Mono</p>
            <p className="font-mono mt-4 text-2xl">DTAC · 19 €/m²</p>
            <p className="font-mono text-2xl">±0.00 · +3.00</p>
            <p className="font-mono text-2xl">44.4239° N · 26.1305° E</p>
            <p className="mt-4 text-ink-soft">Cote, faze, prețuri, coordonate, benzi de date.</p>
          </div>
        </div>
      </Board>

      <Board n="4" title="Limbaj grafic">
        <div className="grid gap-3 md:grid-cols-4">
          <div className="relative aspect-square border border-[var(--line-soft)]">
            <div className="grid-paper absolute inset-0" />
            <span className="label absolute bottom-3 left-3 text-ink-soft">Grilă de desen, mascată radial</span>
          </div>
          <div className="flex aspect-square flex-col justify-center gap-8 border border-[var(--line-soft)] p-6">
            <Dimension label="8.35" />
            <Dimension label="Cotă cu capete la 45°" />
            <span className="label text-ink-soft">Linii de cotă</span>
          </div>
          <div className="relative aspect-square border border-[var(--line-soft)] p-6 text-ink">
            <div className="hatch absolute inset-10" />
            <span className="label absolute bottom-3 left-3 text-ink-soft">Hașură 45° pentru zone secționate</span>
          </div>
          <div className="flex aspect-square flex-col justify-center gap-4 border border-[var(--line-soft)] p-6">
            <div className="flex gap-3">
              <span className="axis">A</span>
              <span className="axis">B</span>
              <span className="axis">1</span>
            </div>
            <span className="level">±0.00</span>
            <span className="level">+3.00</span>
            <Icon name="north" className="h-10 w-10" />
            <span className="label text-ink-soft">Axe, cote de nivel, nord</span>
          </div>
        </div>
        <div className="mt-10 grid grid-cols-3 gap-3 sm:grid-cols-5 md:grid-cols-10">
          {ICONS.map((n) => (
            <div key={n} className="grid aspect-square place-items-center border border-[var(--line-soft)] p-4">
              <Icon name={n} className="h-10 w-10" draw />
              <span className="font-mono mt-2 text-[0.6rem] break-all text-ink-soft uppercase">{n}</span>
            </div>
          ))}
        </div>
        <p className="mt-6 max-w-[70ch] text-ink-soft">
          Fotografie: doar randările și fotografiile proprii, gradate unitar (neutru-cald, negre strânse la randările de noapte); planurile și secțiunile stau lângă randări. Niciodată imagini stoc cu „arhitecți arătând spre planșe”.
        </p>
      </Board>

      <Board n="5" title="Aplicații" dark>
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Business card */}
          <figure>
            <div className="grid grid-cols-2 gap-3">
              <div className="flex aspect-[85/55] flex-col justify-between bg-paper p-5 text-ink shadow-xl">
                <Logo className="text-[0.7rem]" />
                <div>
                  <p className="text-[0.8rem] font-semibold">[DE COMPLETAT] Nume Prenume</p>
                  <p className="font-mono text-[0.55rem] tracking-[0.1em] text-ink-soft uppercase">Arhitect · OAR [DE COMPLETAT]</p>
                </div>
              </div>
              <div className="relative flex aspect-[85/55] flex-col justify-end gap-1 bg-graphite-1 p-5 text-fog shadow-xl">
                <div className="grid-dark absolute inset-0" />
                <p className="font-mono relative text-[0.6rem]">{site.phone}</p>
                <p className="font-mono relative text-[0.6rem]">office@arhon.ro</p>
                <p className="font-mono relative text-[0.6rem]">{site.address.street}, {site.address.district}</p>
                <span className="absolute top-4 right-4 h-px w-10 bg-accent-light" />
              </div>
            </div>
            <figcaption className="label mt-3 text-fog-soft">Carte de vizită · 85 × 55 mm</figcaption>
          </figure>

          {/* Email signature */}
          <figure>
            <div className="bg-paper p-6 text-ink">
              <p className="text-[0.95rem] font-semibold">[DE COMPLETAT] Nume Prenume</p>
              <p className="text-[0.85rem] text-ink-soft">Arhitect · Arhon Arhitectură</p>
              <div className="my-3 h-px bg-[var(--line-soft)]" />
              <div className="flex items-center gap-4">
                <Symbol className="h-10 w-10" />
                <p className="font-mono text-[0.7rem] leading-relaxed">
                  {site.phone} · office@arhon.ro
                  <br />
                  {site.address.street}, {site.address.district}, {site.address.city}
                  <br />
                  arhon.ro
                </p>
              </div>
            </div>
            <figcaption className="label mt-3 text-fog-soft">Semnătură e-mail (cu adresa recomandată @arhon.ro)</figcaption>
          </figure>

          {/* A3 sheet with title block */}
          <figure className="lg:col-span-2">
            <div className="relative aspect-[420/297] w-full overflow-hidden bg-paper p-[3%] text-ink">
              <div className="relative h-full w-full border-2 border-ink">
                <div className="grid-paper absolute inset-0 opacity-50" />
                <Image src={ranca.drawings[0].src} alt="Planșă A3 — plan Rânca" fill sizes="80vw" className="object-contain p-[4%] pr-[30%] mix-blend-multiply" />
                <div className="absolute right-0 bottom-0 w-[48%] overflow-hidden border-t-2 border-l-2 border-ink bg-paper md:w-[30%]">
                  <div className="flex items-center gap-2 border-b border-ink p-2">
                    <Logo className="text-[0.55rem]" />
                  </div>
                  <div className="cartus border-0 text-[0.5rem] [&>*]:px-2 [&>*]:py-1">
                    <div>
                      <span className="k">Proiect</span>Casă parter Rânca
                    </div>
                    <div>
                      <span className="k">Planșa</span>Plan parter
                    </div>
                    <div className="cartus-row !border-t">
                      <span>
                        <span className="k">Scara</span>1:50
                      </span>
                      <span>
                        <span className="k">Faza</span>DTAC
                      </span>
                      <span>
                        <span className="k">Nr.</span>A-01
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <figcaption className="label mt-3 text-fog-soft">Planșă A3 cu cartuș — cartușul este element de brand și reapare în site (benzi de date, carduri, footer)</figcaption>
          </figure>

          {/* Site board */}
          <figure>
            <div className="relative aspect-[3/2] bg-graphite-1 p-4">
              <div className="flex h-full flex-col bg-paper text-ink">
                <div className="relative h-1/2">
                  <Image src={water.renders[0].src} alt="" fill sizes="40vw" className="object-cover" />
                </div>
                <div className="grid flex-1 grid-cols-2 gap-2 p-3">
                  <div>
                    <p className="font-display text-[1.1rem] leading-tight font-semibold">Aici construim o casă.</p>
                    <p className="font-mono mt-1 text-[0.5rem] uppercase">AC nr. [ ] / [ ] · Beneficiar [ ]</p>
                  </div>
                  <div className="flex flex-col items-end justify-between">
                    <Logo className="text-[0.55rem]" />
                    <p className="font-mono text-[0.55rem]">{site.phone}</p>
                  </div>
                </div>
              </div>
            </div>
            <figcaption className="label mt-3 text-fog-soft">Panou de șantier (datele obligatorii conform legii, de completat pe proiect)</figcaption>
          </figure>

          {/* Instagram */}
          <figure>
            <div className="grid grid-cols-[1fr_0.56fr] gap-3">
              <div className="relative aspect-square">
                <Image src={ranca.renders[0].src} alt="" fill sizes="30vw" className="object-cover" />
                <div className="absolute inset-x-3 bottom-3 bg-paper/95 p-2 text-ink">
                  <p className="text-[0.8rem] font-semibold">Casă parter Rânca</p>
                  <p className="font-mono text-[0.5rem] uppercase">Rânca, Gorj · 70 m² · structură metalică</p>
                </div>
                <Symbol className="absolute top-3 right-3 h-6 w-6 text-paper" />
              </div>
              <div className="relative aspect-[9/16] bg-paper">
                <div className="grid-paper absolute inset-0" />
                <Image src={ranca.drawings[0].src} alt="" fill sizes="15vw" className="object-contain p-3 mix-blend-multiply" />
                <p className="font-display absolute inset-x-2 bottom-3 text-[0.75rem] leading-tight font-semibold text-ink">
                  De la linie la <em className="text-accent">casă.</em>
                </p>
              </div>
            </div>
            <figcaption className="label mt-3 text-fog-soft">Instagram: postare de lansare + story (plan → randare)</figcaption>
          </figure>

          {/* Proposal + permit folder */}
          <figure>
            <div className="grid grid-cols-2 gap-3">
              <div className="relative flex aspect-[210/297] flex-col justify-between bg-paper p-5 text-ink">
                <div className="grid-paper absolute inset-0" />
                <Logo className="relative text-[0.6rem]" />
                <div className="relative">
                  <p className="font-mono text-[0.5rem] uppercase">Ofertă · nr. [ ] / [ ]</p>
                  <p className="font-display mt-1 text-[1.1rem] leading-tight font-semibold">
                    Proiectul casei <em className="text-accent">tale.</em>
                  </p>
                </div>
                <Dimension className="relative text-[0.6rem]" label="DTAC · PTh · DDE" />
              </div>
              <div className="relative flex aspect-[210/297] flex-col justify-between bg-blueprint p-5 text-paper">
                <div className="grid-blueprint absolute inset-0" />
                <p className="font-mono relative text-[0.55rem] uppercase">Dosar · Autorizație de construire</p>
                <div className="relative cartus border-paper/60 text-[0.45rem] [&>*+*]:border-paper/60">
                  <div>
                    <span className="k">Beneficiar</span>[ ]
                  </div>
                  <div>
                    <span className="k">Amplasament</span>[ ]
                  </div>
                  <div>
                    <span className="k">Faza</span>DTAC
                  </div>
                </div>
                <Logo className="relative text-[0.55rem]" bg="var(--blueprint)" />
              </div>
            </div>
            <figcaption className="label mt-3 text-fog-soft">Copertă ofertă + copertă dosar de autorizare</figcaption>
          </figure>
        </div>
      </Board>

      <Board n="6" title="Recomandare: e-mail pe domeniu">
        <div className="grid gap-8 md:grid-cols-2">
          <p className="text-[1.1rem] leading-relaxed">
            Astăzi biroul comunică de pe <span className="font-mono">{site.email}</span>. Pentru un dezvoltator care încredințează un ansamblu de milioane de euro, adresa e prima semnătură. Recomandăm adrese pe domeniul propriu — <span className="font-mono">office@arhon.ro</span>, <span className="font-mono">nume@arhon.ro</span> — cu redirecționarea vechii adrese Gmail timp de 12 luni.
          </p>
          <Cartus
            rows={[
              { k: "Acum", v: site.email },
              { k: "Recomandat", v: "office@arhon.ro · nume@arhon.ro" },
              { k: "Tranziție", v: "Redirecționare Gmail 12 luni" },
            ]}
          />
        </div>
        <div className="mt-10 max-w-sm">
          <Descriptor className="text-[1rem]" />
        </div>
      </Board>
      <PageMotion />
    </>
  );
}
