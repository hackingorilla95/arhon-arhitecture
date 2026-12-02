import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/brand/icons";
import { CtaFinal } from "@/components/home/cta-final";
import { PageMotion } from "@/components/motion/page-motion";
import { PageHero } from "@/components/ui/page-hero";
import { services } from "@/content/services";
import { DISCIPLINES } from "@/lib/disciplines";

export const metadata: Metadata = {
  title: "Servicii",
  description: "Un studio, șase discipline: consultanță, proiectare integrată (arhitectură, structură, instalații, urbanism, design interior) și execuție prin parteneri — de la certificatul de urbanism la recepție.",
  alternates: { canonical: "/servicii" },
};

const ICON = { consultanta: "consultanta", proiectare: "proiectare", executie: "executie" } as const;

export default function Servicii() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Servicii", path: "/servicii" }]}
        sheet="S-00"
        title={
          <>
            Un studio, <em className="text-accent">trei capitole.</em>
          </>
        }
        lead="Șase discipline sub același acoperiș — arhitectură, structură, instalații, urbanism, design interior, management & BIM — puse pe proiectul tău de la consultanță până la recepție. Planificare și concept, desene atent realizate, vizualizări 3D și randări fotorealiste, documentația pentru autorizația de construire — și suntem alături de tine pe toată durata construcției."
      />
      <section className="bg-paper pb-28">
        <div className="mx-auto max-w-[110rem] px-[var(--gutter)]">
          <ol className="border-t border-[var(--line-soft)]">
            {services.map((s) => (
              <li key={s.slug} className="border-b border-[var(--line-soft)]">
                <Link href={`/servicii/${s.slug}`} className="group grid gap-6 py-10 md:grid-cols-[5rem_1fr_1.2fr_auto] md:items-center md:py-14">
                  <span className="axis axis-lg">{s.axis}</span>
                  <h2 className="font-display t-2">
                    {s.name} <em className="text-accent">{s.em}</em>
                  </h2>
                  <div>
                    <p className="max-w-[52ch] text-ink-soft">{s.description}</p>
                    <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Discipline implicate">
                      {DISCIPLINES.map((d) => {
                        const on = s.team.codes.includes(d.code);
                        return (
                          <li key={d.code} title={d.name} className={`font-mono grid h-7 w-7 place-items-center rounded-full border text-[0.7rem] ${on ? "border-accent text-accent" : "border-[var(--line-soft)] text-ink-soft opacity-50"}`}>
                            <span className="sr-only">{d.name}{on ? "" : " (neimplicat)"}</span>
                            <span aria-hidden="true">{d.code}</span>
                          </li>
                        );
                      })}
                      {s.team.extra ? <li className="font-mono ml-1 self-center text-[0.7rem] tracking-[0.1em] text-ink-soft uppercase">+ {s.team.extra.name}</li> : null}
                    </ul>
                  </div>
                  <span className="flex items-center gap-5">
                    <Icon name={ICON[s.slug]} className="h-12 w-12" draw />
                    <span className="text-2xl transition-transform group-hover:translate-x-2" aria-hidden="true">
                      →
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <CtaFinal />
      <PageMotion />
    </>
  );
}
