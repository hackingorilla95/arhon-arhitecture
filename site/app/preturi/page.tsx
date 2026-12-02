import type { Metadata } from "next";
import Link from "next/link";
import { CtaFinal } from "@/components/home/cta-final";
import { Faq } from "@/components/home/faq";
import { Estimator } from "@/components/home/pricing";
import { PricingCards } from "@/components/home/pricing-cards";
import { PageMotion } from "@/components/motion/page-motion";
import { JsonLd } from "@/components/seo/json-ld";
import { PageHero } from "@/components/ui/page-hero";
import { SectionHead } from "@/components/ui/section-head";
import pricing from "@/content/pricing.json";
import { faqQA } from "@/lib/faq";
import { faqLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Prețuri proiect casă și hală — de la 15 €/m²",
  description: "Prețuri transparente: proiect casă DTAC de la 19 €/m², PTh de la 24 €/m², DDE de la 26 €/m²; hală DTAC de la 15 €/m²; minim 1.900 € / proiect casă. Estimator online.",
  alternates: { canonical: "/preturi" },
};

const eur = (n: number) => new Intl.NumberFormat("ro-RO").format(n);

export default function Preturi() {
  const faq = faqQA.slice(0, 4);
  return (
    <>
      <JsonLd data={faqLd(faq)} />
      <PageHero
        crumbs={[{ name: "Prețuri", path: "/preturi" }]}
        sheet="€-01"
        title={
          <>
            Proiectează inteligent. Cheltuie <em className="text-accent">chibzuit.</em>
          </>
        }
        lead="Când vine vorba de proiectul casei, fiecare leu contează. Avem prețuri clare și explicații transparente: știi exact pentru ce plătești și ce primești. Integrăm elemente BIM ca proiectele să fie eficiente și adaptabile."
      />
      <section className="bg-paper pb-24">
        <div className="mx-auto max-w-[110rem] px-[var(--gutter)]">
          <PricingCards heading="h2" />
          <div className="mt-10">
            <Estimator />
          </div>
        </div>
      </section>

      <section className="bg-paper-2 py-24">
        <div className="mx-auto grid max-w-[110rem] gap-14 px-[var(--gutter)] lg:grid-cols-2">
          <div>
            <SectionHead axis="€" eyebrow="Inclus în orice proiect">
              Fără taxe <em className="text-accent">ascunse.</em>
            </SectionHead>
            <ul className="prose-arhon mt-8">
              {pricing.houses.includedInEveryProject.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
            <p className="mt-6 text-ink-soft">
              Prețul minim al unui proiect de casă, faza DTAC, cu toate specialitățile: <strong className="font-mono text-ink">{eur(pricing.houses.minimumProject.amount)} €</strong>.
            </p>
          </div>
          <div>
            <SectionHead axis="D" eyebrow="Documentație de avizare">
              Documente, la <em className="text-accent">preț fix.</em>
            </SectionHead>
            <table className="mt-8 w-full border-t border-[var(--line-soft)] text-left">
              <tbody>
                {pricing.documents.map((d) => (
                  <tr key={d.id} className="border-b border-[var(--line-soft)]">
                    <th scope="row" className="py-4 pr-4 align-top font-normal">
                      <span className="font-mono mr-3 text-[0.75rem] text-accent">{d.id}</span>
                      {d.name}
                      {"note" in d && d.note ? <span className="mt-1 block text-[0.85rem] text-ink-soft">{d.note as string}</span> : null}
                    </th>
                    <td className="font-mono py-4 text-right align-top whitespace-nowrap">
                      {d.type === "interval" ? `${d.price}–${(d as { priceMax?: number }).priceMax} €` : `${d.type === "fix" ? "" : d.type === "minim" ? "min. " : "de la "}${d.price} €`}
                    </td>
                  </tr>
                ))}
                <tr className="border-b border-[var(--line-soft)]">
                  <th scope="row" className="py-4 pr-4 font-normal">
                    <span className="font-mono mr-3 text-[0.75rem] text-accent">HALĂ</span>
                    Proiect hală, faza DTAC — arhitectură, instalații, structură detaliată, verificare pe specialități
                  </th>
                  <td className="font-mono py-4 text-right whitespace-nowrap">de la {pricing.halls.from} €/m²</td>
                </tr>
              </tbody>
            </table>
            <p className="mt-6 text-[0.9rem] text-ink-soft">
              De confirmat cu Arhon înainte de publicare: mențiunea TVA, baza de calcul a „€/m²” și caracterul cumulativ al pachetelor — [DE COMPLETAT].{" "}
              <Link href="/jurnal/termeni-de-specialitate" className="underline underline-offset-2">
                Explicarea termenilor de specialitate
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      <section className="bg-paper py-24">
        <div className="mx-auto grid max-w-[110rem] gap-12 px-[var(--gutter)] lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHead axis="?" eyebrow="Întrebări despre preț">
              Tot ce trebuie să știi despre <em className="text-accent">preț.</em>
            </SectionHead>
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <Faq items={faq} />
          </div>
        </div>
      </section>
      <CtaFinal />
      <PageMotion />
    </>
  );
}
