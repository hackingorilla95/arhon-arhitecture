import Link from "next/link";
import { Featured } from "@/components/home/featured";
import { Hero } from "@/components/home/hero";
import { Marquee } from "@/components/home/marquee";
import { PhaseStrip, type StripPhase } from "@/components/home/phase-strip";
import { PricingCards } from "@/components/home/pricing-cards";
import { QuickCta } from "@/components/home/quick-cta";
import { type Band, ServiceBands } from "@/components/home/service-bands";
import { Studio } from "@/components/home/studio";
import { Sustainability } from "@/components/home/sustainability";
import { PageMotion } from "@/components/motion/page-motion";
import { SectionHead } from "@/components/ui/section-head";
import { getProject, projects } from "@/lib/content";
import { guideQA } from "@/lib/faq";
import { M } from "@/lib/media";
import { categories } from "@/lib/site";

const p = (slug: string) => getProject(slug)!;

const PHASES: StripPhase[] = [
  { code: "CU", name: "Certificatul de urbanism", line: "Ce se poate construi pe teren și ce avize cere." },
  { code: "DTAC", name: "Documentația de autorizare", line: "Schiță în 1–2 săptămâni, apoi toate specialitățile." },
  { code: "AC", name: "Autorizația", line: "Avize, verificatori atestați, depunere. Emisă în 30 de zile." },
  { code: "PTh", name: "Proiectul tehnic", line: "Structură, instalații, cantități: baza ofertelor." },
  { code: "DDE", name: "Detaliile de execuție", line: "Execuția desenată la scară mare, 1:2 – 1:25." },
  { code: "EXE", name: "Execuția", line: "Prin parteneri, cu manager de proiect și asistență pe șantier." },
  { code: "REC", name: "Recepția", line: "Recepția lucrărilor și documentația as-built." },
];

/*
 * Homepage as a short story, every chapter a teaser that ends in a link; the
 * detail lives on the inner pages:
 *   signature (hero) → who (studio: disciplines + coordination) → what (3 service bands) → how (7 phases)
 *   → proof (3 projects) → the steel story → where (locations) → price → guide → act.
 */
export default function Home() {
  const ranca = p("casa-parter-ranca");
  const bands: Band[] = [
    {
      axis: "A",
      icon: "consultanta",
      title: "Consultanță",
      em: "înainte de primul desen.",
      text: "Ce se poate construi pe teren, ce merită construit și cât costă — până după predarea la cheie.",
      tags: ["Fezabilitate", "Evaluare urbanistică", "Materiale", "Buget"],
      href: "/servicii/consultanta",
      img: M.tunariPlan(),
      imgAlt: "Ansamblul Tunari — plan parter",
    },
    {
      axis: "B",
      icon: "proiectare",
      title: "Proiectare",
      em: "integrată.",
      text: "Arhitectură, structură și instalații dintr-un singur birou: de la schiță la autorizație și detalii de execuție.",
      tags: ["DTAC", "PTh", "DDE", "Aviz ISU", "BIM"],
      href: "/servicii/proiectare",
      img: M.bragadiruSection(),
      imgAlt: "Ansamblul Bragadiru — secțiune",
    },
    {
      axis: "C",
      icon: "executie",
      title: "Execuție",
      em: "până la chei.",
      text: "Prin firme partenere cu peste 10 ani de experiență, cu un manager care ține conceptul până la recepție.",
      tags: ["Manager de proiect", "Civile", "Industriale", "As-built"],
      href: "/servicii/executie",
      img: M.steelBlock(),
      imgAlt: "Bloc pe structură metalică ușoară, pe șantier",
      dark: true,
    },
  ];
  const featured = [
    { p: p("water-residence-koln"), layout: "bleed" as const },
    { p: p("duplex-ilfov"), layout: "diptych" as const },
    { p: p("casa-bedburg"), layout: "night" as const },
  ];
  const places = ["București", "Pipera", "Voluntari", "Otopeni", "Cernica", "Mamaia", "Cluj", "Sibiu", "Prejmer", "Vâlcea", "Maramureș", "Rânca", "Köln", "Reykjavík"];
  const steelCount = projects.filter((x) => /metalic/i.test(x.data.structure ?? "")).length;

  return (
    <>
      <Hero project={{ slug: ranca.slug, title: ranca.title, location: ranca.location }} render={ranca.renders[0]} plan={ranca.drawings[0]} total={projects.length} />
      <Studio projectCount={projects.length} />
      <ServiceBands bands={bands} />
      <PhaseStrip phases={PHASES} />

      <section className="bg-paper pt-24 md:pt-32" aria-labelledby="projects-title">
        <div className="mx-auto flex max-w-[110rem] flex-wrap items-end justify-between gap-6 px-[var(--gutter)]">
          <SectionHead axis="03" eyebrow="Proiecte">
            <span id="projects-title">
              Lucrări <em className="text-accent">semnate.</em>
            </span>
          </SectionHead>
          <Link href="/proiecte" className="btn">
            Toate cele {projects.length} de proiecte <span className="arrow">→</span>
          </Link>
        </div>
        <div className="mt-12">
          <Featured items={featured} />
        </div>
        <div className="mx-auto max-w-[110rem] px-[var(--gutter)] py-16">
          <p className="label text-ink-soft">Pe categorii</p>
          <ul data-reveal-group className="mt-5 grid border-t border-l border-[var(--line-soft)] sm:grid-cols-2 lg:grid-cols-5">
            {categories.map((c) => (
              <li key={c.id}>
                <Link href={`/proiecte?categorie=${c.id}`} className="group flex h-full items-baseline justify-between gap-4 border-r border-b border-[var(--line-soft)] p-5 hover:bg-paper-2">
                  <span className="font-semibold group-hover:text-accent">{c.long}</span>
                  <span className="font-mono text-[0.8rem] text-ink-soft">{projects.filter((x) => x.category === c.id).length}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Sustainability photos={[]} steelCount={steelCount} />
      <Marquee words={places} />

      <section className="bg-paper-2 py-24 md:py-32" aria-labelledby="pricing-title">
        <div className="mx-auto max-w-[110rem] px-[var(--gutter)]">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHead axis="05" eyebrow="Prețuri transparente" lead="Publice, pe metru pătrat. Știi de la început ce conține fiecare pachet.">
              <span id="pricing-title">
                Știi cât costă <em className="text-accent">înainte.</em>
              </span>
            </SectionHead>
            <Link href="/preturi" className="btn btn-primary">
              Calculează în estimator <span className="arrow">→</span>
            </Link>
          </div>
          <div className="mt-12">
            <PricingCards compact />
          </div>
        </div>
      </section>

      <section className="bg-paper py-24 md:py-32" aria-labelledby="guide-title">
        <div className="mx-auto grid max-w-[110rem] gap-12 px-[var(--gutter)] lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-5">
            <SectionHead axis="06" eyebrow="Ghid de autorizare" lead="Întrebările pe care ni le pune toată lumea, cu răspunsuri din legislație.">
              <span id="guide-title">
                Autorizarea, <em className="text-accent">pe înțeles.</em>
              </span>
            </SectionHead>
          </div>
          <ul data-reveal-group className="border-t border-[var(--line-soft)] lg:col-span-6 lg:col-start-7">
            {guideQA.map((g, i) => (
              <li key={g.q}>
                <Link href="/ghid-autorizare#pe-scurt" className="group flex items-center gap-5 border-b border-[var(--line-soft)] py-5">
                  <span className="font-mono text-[0.72rem] text-accent">0{i + 1}</span>
                  <span className="flex-1 text-[clamp(1.05rem,1.5vw,1.3rem)] font-semibold group-hover:text-accent">{g.q}</span>
                  <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
                    →
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <QuickCta />
      <PageMotion />
    </>
  );
}
