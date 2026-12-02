import type { Metadata } from "next";
import { Suspense } from "react";
import { CtaFinal } from "@/components/home/cta-final";
import { ProjectIndex } from "@/components/home/project-index";
import { ProjectMap } from "@/components/home/project-map";
import { PageMotion } from "@/components/motion/page-motion";
import { DisciplineRefs } from "@/components/ui/discipline-refs";
import { PageHero } from "@/components/ui/page-hero";
import { DISCIPLINES } from "@/lib/disciplines";
import { projects } from "@/lib/content";
import { categories } from "@/lib/site";

export const metadata: Metadata = {
  title: "Proiecte — case, blocuri, hale, HoReCa, școli",
  description: `Portofoliul studioului Arhon Arhitectură: ${projects.length} de proiecte de case, ansambluri rezidențiale, hale, hoteluri și școli în România, Germania și Islanda.`,
  alternates: { canonical: "/proiecte" },
};

export default function Proiecte() {
  const counts = categories.map((c) => ({ ...c, n: projects.filter((p) => p.category === c.id).length }));
  return (
    <>
      <PageHero
        crumbs={[{ name: "Proiecte", path: "/proiecte" }]}
        sheet="P-00"
        title={
          <>
            {projects.length} de proiecte, <em className="text-accent">un studio întreg.</em>
          </>
        }
        lead="Case, ansambluri rezidențiale, hale, hoteluri și școli, în România, Germania și Islanda — proiectate de arhitecți, ingineri structuriști, specialiști în instalații, urbaniști și designeri care lucrează în același studio. Filtrează după categorie; pe desktop, treci cu mouse-ul peste un rând ca să vezi proiectul."
      >
        <dl className="mt-12 grid grid-cols-2 border-t border-[var(--line-soft)] sm:grid-cols-5">
          {counts.map((c) => (
            <div key={c.id} className="border-b border-[var(--line-soft)] py-4 pr-4 sm:border-r sm:border-b-0 sm:px-4 sm:first:pl-0 sm:last:border-r-0">
              <dd className="font-mono text-[2rem] leading-none" data-count={c.n}>
                {c.n}
              </dd>
              <dt className="label mt-2 text-ink-soft">{c.long}</dt>
            </div>
          ))}
        </dl>
      </PageHero>
      <section className="ground-graphite on-graphite relative overflow-hidden py-20 md:py-28" aria-labelledby="by-discipline-title">
        <div className="grid-dark absolute inset-0" />
        <div className="relative mx-auto max-w-[110rem] px-[var(--gutter)]">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="label text-fog-soft">Pe discipline</p>
              <h2 id="by-discipline-title" data-split className="font-display t-2 mt-5 max-w-[20ch]">
                Ce face fiecare departament, <em className="serif-i text-accent-light">arătat pe proiecte.</em>
              </h2>
            </div>
            <a href="#index" className="btn border-fog text-fog">
              Indexul complet <span className="arrow">↓</span>
            </a>
          </div>
          <ol data-reveal-group className="mt-14 grid grid-cols-1 border-t border-l border-[var(--line-dark)] sm:grid-cols-2 lg:grid-cols-3">
            {DISCIPLINES.map((d) => (
              <li key={d.code} className="flex min-w-0 flex-col gap-6 border-r border-b border-[var(--line-dark)] p-6 md:p-8">
                <div className="flex items-center gap-4">
                  <span className="axis text-accent-light">{d.code}</span>
                  <h3 className="font-display text-[1.5rem] font-semibold">{d.name}</h3>
                </div>
                <p className="flex-1 leading-relaxed text-fog-soft">{d.line}</p>
                <DisciplineRefs refs={d.refs} label={`Proiecte de referință · ${d.name}`} />
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section id="index" className="scroll-mt-24 bg-paper pt-20 pb-28 md:pt-28">
        <div className="mx-auto max-w-[110rem] px-[var(--gutter)]">
          <Suspense>
            <ProjectIndex
              syncUrl
              items={projects.map(({ slug, title, location, category, data, cover }) => ({ slug, title, location, category, data, cover }))}
            />
          </Suspense>
        </div>
      </section>
      <ProjectMap projects={projects.map(({ slug, title, location }) => ({ slug, title, location }))} />
      <CtaFinal />
      <PageMotion />
    </>
  );
}
