import type { Metadata } from "next";
import Link from "next/link";
import { CtaFinal } from "@/components/home/cta-final";
import { Sustainability } from "@/components/home/sustainability";
import { PageMotion } from "@/components/motion/page-motion";
import { PageHero } from "@/components/ui/page-hero";
import { Picture } from "@/components/ui/picture";
import { SectionHead } from "@/components/ui/section-head";
import { projects } from "@/lib/content";
import { M } from "@/lib/media";
import { categoryLabel } from "@/lib/site";

export const metadata: Metadata = {
  title: "Sustenabilitate — structură metalică ușoară și sisteme eficiente",
  description: "Structură metalică ușoară (oțel reciclabil până la 100 %), vată bazaltică, ventilare HRV, pompe de căldură, geotermal, panouri solare și ape pluviale în proiectele Arhon.",
  alternates: { canonical: "/sustenabilitate" },
};

export default function Sustenabilitate() {
  const steel = projects.filter((p) => /metalic/i.test(p.data.structure ?? ""));
  const withSystems = projects.filter((p) => p.data.systems?.length);
  return (
    <>
      <PageHero
        crumbs={[{ name: "Sustenabilitate", path: "/sustenabilitate" }]}
        sheet="T-01"
        title={
          <>
            Clădiri pentru generațiile <em className="text-accent">viitoare.</em>
          </>
        }
        lead="Integrăm materiale și tehnologii inovatoare ca să facem clădiri mai sustenabile. Știm că procesul e complex, dar credem în puterea industriei construcțiilor de a se transforma — și lucrăm cu firme și profesioniști care împărtășesc aceeași viziune."
      />
      <Sustainability photos={[M.steelHouse(), M.icelandSite1(), M.hallSteel()]} steelCount={steel.length} />

      <section className="bg-paper py-24 md:py-32">
        <div className="mx-auto max-w-[110rem] px-[var(--gutter)]">
          <SectionHead axis="T" eyebrow="Pe structură metalică" lead="Proiectele din portofoliu care folosesc structura metalică, ușoară sau clasică, după textele fiecărui proiect.">
            {steel.length} proiecte pe <em className="text-accent">oțel.</em>
          </SectionHead>
          <ul className="mt-14 grid gap-x-4 gap-y-10 sm:grid-cols-2 lg:grid-cols-4" data-reveal-group>
            {steel.map((p) => (
              <li key={p.slug}>
                <Link href={`/proiecte/${p.slug}`} className="group block">
                  {p.cover ? <Picture img={p.cover} alt={p.title} sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw" className="aspect-[4/3] w-full" crosshair /> : null}
                  <p className="mt-3 font-semibold group-hover:text-accent">{p.title}</p>
                  <p className="font-mono mt-1 text-[0.7rem] tracking-[0.08em] text-ink-soft uppercase">
                    {p.data.structure} · {categoryLabel(p.category)}
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {withSystems.length ? (
        <section className="bg-paper-2 py-20">
          <div className="mx-auto max-w-[110rem] px-[var(--gutter)]">
            <p className="label text-ink-soft">Sisteme menționate în proiecte</p>
            <ul className="mt-6 grid gap-0 border-t border-[var(--line-soft)]">
              {withSystems.map((p) => (
                <li key={p.slug} className="grid gap-2 border-b border-[var(--line-soft)] py-4 md:grid-cols-[1fr_1fr]">
                  <Link href={`/proiecte/${p.slug}`} className="link-line w-fit font-semibold">
                    {p.title}
                  </Link>
                  <span className="font-mono text-[0.78rem] tracking-[0.06em] text-ink-soft uppercase">{p.data.systems!.join(" · ")}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}
      <CtaFinal />
      <PageMotion />
    </>
  );
}
