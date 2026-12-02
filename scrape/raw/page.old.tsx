import Link from "next/link";
import { CtaFinal } from "@/components/home/cta-final";
import { Faq } from "@/components/home/faq";
import { Featured } from "@/components/home/featured";
import { Hero } from "@/components/home/hero";
import { Manifest } from "@/components/home/manifest";
import { Marquee } from "@/components/home/marquee";
import { Estimator } from "@/components/home/pricing";
import { PricingCards } from "@/components/home/pricing-cards";
import { ProjectIndex } from "@/components/home/project-index";
import { ProjectMap } from "@/components/home/project-map";
import { type Chapter, ServicesRail } from "@/components/home/services-rail";
import { Sustainability } from "@/components/home/sustainability";
import { type Phase, Timeline } from "@/components/home/timeline";
import { PageMotion } from "@/components/motion/page-motion";
import { JsonLd } from "@/components/seo/json-ld";
import { SectionHead } from "@/components/ui/section-head";
import { getProject, posts, projects } from "@/lib/content";
import { faqQA, guideQA } from "@/lib/faq";
import { M } from "@/lib/media";
import { faqLd } from "@/lib/seo";

const p = (slug: string) => getProject(slug)!;

const PHASES: Phase[] = [
  { code: "CU", name: "Certificatul de urbanism", text: "Aflăm ce se poate construi pe teren: înălțime maximă, retrageri, densitate, utilizare și ce avize cere autorizarea. Pornim de aici orice proiect.", meta: "Documentație CU · 100 €", frame: 0 },
  { code: "DTAC", name: "Documentația pentru autorizare", text: "Schițăm împreună cu tine (1–2 săptămâni, primele două modificări gratuite), apoi dezvoltăm planurile, secțiunile și fațadele pe toate specialitățile: arhitectură, structură, instalații.", meta: "Pachet DTAC · de la 19 €/m²", frame: 0 },
  { code: "AC", name: "Autorizația de construire", text: "Pregătim avizele și acordurile, inclusiv avizul ISU când e cerut, trecem proiectul prin verificatori atestați și depunem cererea. Autorizația se emite în termen de 30 de zile de la depunere.", frame: 1 },
  { code: "PTh", name: "Proiectul tehnic", text: "Soluțiile tehnice și economice după care se construiește: structură, instalații, finisaje, liste de cantități, tablouri de tâmplărie. E momentul potrivit pentru ofertele constructorilor.", meta: "Pachet PTh · de la 24 €/m²", frame: 1 },
  { code: "DDE", name: "Detaliile de execuție", text: "Desenăm execuția la scară mare — 1:2 până la 1:25: dimensiuni, materiale, prinderi, cote. Așa se construiește exact ce s-a proiectat.", meta: "Pachet DDE · de la 26 €/m²", frame: 1 },
  { code: "EXE", name: "Execuția", text: "Construim prin firme partenere, cu un manager pe proiect. Suntem pe șantier cu asistență tehnică și, dacă e nevoie, dispoziții de șantier.", frame: 2 },
  { code: "REC", name: "Recepția", text: "Participăm la recepția la terminarea lucrărilor și predăm documentația as-built — clădirea așa cum a fost construită.", frame: 3 },
];

export default function Home() {
  const ranca = p("casa-parter-ranca");
  const chapters: Chapter[] = [
    {
      axis: "A",
      icon: "consultanta",
      title: "Consultanță",
      em: "înainte de primul desen.",
      text: "Ce se poate construi pe teren, ce merită construit și cât costă. Te însoțim pe tot parcursul proiectului, până după predarea la cheie.",
      includes: ["Analiza nevoilor și a bugetului", "Evaluarea terenului și a investiției", "Studiu de fezabilitate", "Evaluare urbanistică", "Alegerea materialelor și soluțiilor", "Asistență după finalizare"],
      href: "/servicii/consultanta",
      img: M.tunariPlan(),
      imgAlt: "Ansamblul Tunari — plan parter",
    },
    {
      axis: "B",
      icon: "proiectare",
      title: "Proiectare",
      em: "integrată, până la detaliu.",
      text: "Arhitectură, structură și instalații dintr-un singur birou, coordonate de arhitect: de la schiță la autorizație, proiect tehnic și detalii de execuție.",
      includes: ["Schiță, concept, randări 3D", "DTAC, DTOE, DTAD", "Proiect tehnic PTh", "Detalii de execuție DDE", "Aviz ISU, avize și acorduri", "Coordonare BIM"],
      href: "/servicii/proiectare",
      img: M.bragadiruSection(),
      imgAlt: "Ansamblul Bragadiru — secțiune",
    },
    {
      axis: "C",
      icon: "executie",
      title: "Execuție",
      em: "cu același arhitect.",
      text: "Construim prin firme partenere cu peste 10 ani de experiență în construcții civile și industriale. Fiecare proiect are un manager care ține conceptul până la chei.",
      includes: ["Manager de proiect dedicat", "Construcții civile și industriale", "Asistență tehnică pe șantier", "Recepție și documentație as-built"],
      href: "/servicii/executie",
      img: M.steelBlock(),
      imgAlt: "Bloc pe structură metalică ușoară, pe șantier",
    },
  ];

  const featured = [
    { p: p("water-residence-koln"), layout: "bleed" as const },
    { p: p("case-pipera"), layout: "split" as const },
    { p: p("duplex-ilfov"), layout: "diptych" as const },
    { p: p("imobil-rezidential-mamaia"), layout: "portrait" as const },
    { p: p("casa-bedburg"), layout: "night" as const },
    { p: p("hotel-spa-maramures"), layout: "mosaic" as const },
  ];
  /* Only what the client list needs (the full objects carry bodies and every image). */
  const indexItems = projects.map(({ slug, title, location, category, data, cover }) => ({
    slug,
    title,
    location,
    category,
    data: { areaGross: data.areaGross, areaBuilt: data.areaBuilt },
    cover: cover ? { ...cover, flags: [] } : null,
  }));
  const places = ["București", "Pipera", "Voluntari", "Otopeni", "Cernica", "Mamaia", "Cluj", "Sibiu", "Prejmer", "Vâlcea", "Maramureș", "Rânca", "Köln", "Reykjavík"];
  const steelCount = projects.filter((x) => /metalic/i.test(x.data.structure ?? "")).length;

  return (
    <>
      <Hero project={{ slug: ranca.slug, title: ranca.title, location: ranca.location }} render={ranca.renders[0]} plan={ranca.drawings[0]} total={projects.length} />
      <Manifest projectCount={projects.length} />
      <ServicesRail chapters={chapters} />
      <Timeline
        phases={PHASES}
        frames={[
          { img: ranca.drawings[0], label: "Plan parter · Casă parter Rânca" },
          { img: M.bragadiruSection(), label: "Secțiune · Ansamblul Bragadiru" },
          { img: M.steelHouse(), label: "Șantier · structură metalică ușoară" },
          { img: ranca.renders[0], label: "Randare · Casă parter Rânca" },
        ]}
      />

      <section className="bg-paper pt-28 md:pt-40" aria-labelledby="projects-title">
        <div className="mx-auto max-w-[110rem] px-[var(--gutter)]">
          <SectionHead axis="04" eyebrow="Proiecte" lead="Case, blocuri, hale, hoteluri și școli — proiectate în România, Germania și Islanda.">
            <span id="projects-title">
              Fiecare proiect pornește de la o <em className="text-accent">linie.</em>
            </span>
          </SectionHead>
        </div>
        <div className="mt-16">
          <Featured items={featured} />
        </div>
        <div className="mx-auto max-w-[110rem] px-[var(--gutter)] py-24">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
            <h3 className="font-display t-2">
              Indexul complet <span className="font-mono align-top text-[0.4em] text-ink-soft">{projects.length}</span>
            </h3>
            <Link href="/proiecte" className="btn">
              Toate proiectele <span className="arrow">→</span>
            </Link>
          </div>
          <ProjectIndex items={indexItems} />
        </div>
      </section>

      <Sustainability photos={[M.steelHouse(), M.icelandSite1(), M.hallSteel()]} steelCount={steelCount} />
      <Marquee words={places} />

      <section className="bg-paper-2 py-28 md:py-40" aria-labelledby="pricing-title">
        <div className="mx-auto max-w-[110rem] px-[var(--gutter)]">
          <SectionHead axis="06" eyebrow="Prețuri transparente" lead="Prețurile sunt publice, pe metru pătrat, și știi de la început ce conține fiecare pachet. Fără taxe ascunse.">
            <span id="pricing-title">
              Știi cât costă <em className="text-accent">înainte.</em>
            </span>
          </SectionHead>
          <div className="mt-14">
            <PricingCards />
          </div>
          <div className="mt-10">
            <Estimator />
          </div>
        </div>
      </section>

      <ProjectMap projects={projects.map(({ slug, title, location }) => ({ slug, title, location }))} />

      <section className="bg-paper-2 py-28 md:py-36" aria-labelledby="guide-title">
        <div className="mx-auto grid max-w-[110rem] gap-12 px-[var(--gutter)] lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHead axis="08" eyebrow="Ghid de autorizare" lead="Întrebările pe care ni le pune toată lumea, cu răspunsuri din legislație.">
              <span id="guide-title">
                Autorizarea, <em className="text-accent">pe înțeles.</em>
              </span>
            </SectionHead>
            <Link href="/ghid-autorizare" className="btn mt-8">
              Ghidul complet <span className="arrow">→</span>
            </Link>
          </div>
          <dl className="grid gap-0 border-t border-[var(--line-soft)] md:grid-cols-2 lg:col-span-7 lg:col-start-6" data-reveal-group>
            {guideQA.map((g, i) => (
              <div key={g.q} className="border-b border-[var(--line-soft)] py-7 md:odd:pr-8 md:even:border-l md:even:pl-8">
                <dt className="flex gap-3 text-[1.15rem] font-semibold">
                  <span className="font-mono pt-1 text-[0.72rem] text-accent">0{i + 1}</span>
                  {g.q}
                </dt>
                <dd className="mt-3 pl-7 text-[0.97rem] leading-relaxed text-ink-soft">{g.a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="bg-paper py-28 md:py-36" aria-labelledby="journal-title">
        <div className="mx-auto max-w-[110rem] px-[var(--gutter)]">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHead axis="09" eyebrow="Jurnal">
              <span id="journal-title">
                Note de <em className="text-accent">planșetă.</em>
              </span>
            </SectionHead>
            <Link href="/jurnal" className="btn">
              Tot jurnalul <span className="arrow">→</span>
            </Link>
          </div>
          <ul className="mt-14 grid gap-px bg-[var(--line-soft)] md:grid-cols-3" data-reveal-group>
            {posts.slice(0, 3).map((post, i) => (
              <li key={post.slug} className="bg-paper">
                <Link href={`/jurnal/${post.slug}`} className="group flex h-full flex-col gap-6 p-6 md:p-8">
                  <span className="flex items-center justify-between">
                    <span className="axis">{String.fromCharCode(65 + i)}</span>
                    <span className="font-mono text-[0.72rem] text-ink-soft">{post.date ? new Date(post.date).toLocaleDateString("ro-RO", { year: "numeric", month: "long" }) : ""}</span>
                  </span>
                  <span className="font-display text-[1.6rem] leading-tight font-semibold group-hover:text-accent">{post.title}</span>
                  <span className="text-ink-soft">{post.excerpt}</span>
                  <span className="label mt-auto flex items-center gap-2">
                    Citește <span className="transition-transform group-hover:translate-x-1">→</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-paper-2 py-24" aria-labelledby="team-title">
        <div className="mx-auto grid max-w-[110rem] gap-10 px-[var(--gutter)] lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <SectionHead axis="10" eyebrow="Echipa">
              <span id="team-title">
                Oamenii din spatele <em className="text-accent">liniei.</em>
              </span>
            </SectionHead>
          </div>
          <div className="grid gap-px border border-dashed border-ink-soft/40 sm:grid-cols-3 lg:col-span-7">
            {["Arhitect-șef", "Arhitect", "Inginer structurist"].map((r) => (
              <div key={r} className="flex aspect-[3/4] flex-col justify-end gap-2 p-5">
                <span className="label text-ink-soft">{r}</span>
                <span className="font-mono text-[0.8rem]">[DE COMPLETAT] · nume, foto, nr. OAR</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-paper py-28 md:py-36" aria-labelledby="faq-title">
        <JsonLd data={faqLd(faqQA)} />
        <div className="mx-auto grid max-w-[110rem] gap-12 px-[var(--gutter)] lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHead axis="11" eyebrow="Întrebări frecvente">
              <span id="faq-title">
                Pe scurt, <em className="text-accent">clar.</em>
              </span>
            </SectionHead>
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <Faq items={faqQA} />
          </div>
        </div>
      </section>

      <CtaFinal />
      <PageMotion />
    </>
  );
}
