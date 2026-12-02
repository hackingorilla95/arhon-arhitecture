import type { Metadata } from "next";
import Link from "next/link";
import { CtaFinal } from "@/components/home/cta-final";
import { PageMotion } from "@/components/motion/page-motion";
import { JsonLd } from "@/components/seo/json-ld";
import { PageHero } from "@/components/ui/page-hero";
import { Prose } from "@/components/ui/prose";
import { getPost } from "@/lib/content";
import { guideQA } from "@/lib/faq";
import { faqLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Ghid de autorizare — CU, DTAC, PTh, DDE, POT, CUT",
  description: "Ghid de autorizare a construcțiilor: certificatul de urbanism, DTAC/PAC, autorizația de construire, PTh, DDE, desființare, organizare de șantier, suprafețe, POT și CUT, categoria de importanță.",
  alternates: { canonical: "/ghid-autorizare" },
};

const slugify = (s: string) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 60);

/* The old Legislație page only linked two articles; their content, organized by topic, is this guide. */
const GROUPS: { title: string; match: RegExp }[] = [
  { title: "Documente și faze", match: /urbanism|autorizarea construirii|Conținutul-cadru|Proiectul tehnic|Detaliile de execuție|desființării|organizării execuției/i },
  { title: "Suprafețe și indicatori", match: /Suprafață|P\.O\.T|C\.U\.T/i },
];

export default function Ghid() {
  const termeni = getPost("termeni-de-specialitate")!;
  const sections = termeni.body
    .split(/\n(?=## )/)
    .map((chunk) => {
      const [head, ...rest] = chunk.split("\n");
      const title = head.replace(/^##\s*/, "").trim();
      return { title, id: slugify(title), body: rest.join("\n").trim() };
    })
    .filter((s) => s.title && s.body);
  const grouped = GROUPS.map((g) => ({ ...g, items: sections.filter((s) => g.match.test(s.title)) }));
  const refs = [
    { href: "http://legislatie.just.ro/Public/DetaliiDocument/13583", label: "HG 766/1997 — regulamentele privind calitatea în construcții" },
    { href: "http://legislatie.just.ro/Public/DetaliiDocumentAfis/194016", label: "Regulamentul privind stabilirea categoriei de importanță a construcțiilor" },
    { href: "https://www.mlpda.ro/userfiles/reglementari/Domeniul_I/I_22_P100_1_2013.pdf", label: "P100-1/2013 — cod de proiectare seismică, partea I" },
  ];
  return (
    <>
      <JsonLd data={faqLd(guideQA)} />
      <PageHero
        crumbs={[{ name: "Ghid de autorizare", path: "/ghid-autorizare" }]}
        sheet="L-01"
        title={
          <>
            Autorizarea, pas cu pas, <em className="text-accent">pe înțeles.</em>
          </>
        }
        lead="Termenii pe care îi vei întâlni de la certificatul de urbanism până la recepție, explicați după legislația în vigoare. Când ai nevoie de cineva care să parcurgă drumul pentru tine, suntem aici."
      />

      <section className="bg-paper pb-24">
        <div className="mx-auto grid max-w-[110rem] gap-12 px-[var(--gutter)] lg:grid-cols-12">
          <aside className="lg:col-span-3">
            <nav aria-label="Cuprins" className="lg:sticky lg:top-[calc(var(--header-h)+2rem)]">
              <p className="label text-ink-soft">Cuprins</p>
              <ol className="mt-4 grid gap-1 border-l border-[var(--line-soft)] pl-4 text-[0.92rem]">
                <li>
                  <a href="#pe-scurt" className="link-line">
                    Pe scurt
                  </a>
                </li>
                {grouped.map((g) => (
                  <li key={g.title} className="mt-3">
                    <span className="font-mono text-[0.7rem] tracking-[0.1em] text-ink-soft uppercase">{g.title}</span>
                    <ol className="mt-1 grid gap-1">
                      {g.items.map((s) => (
                        <li key={s.id}>
                          <a href={`#${s.id}`} className="link-line line-clamp-1">
                            {s.title.replace(/\s*\(.*\)$/, "")}
                          </a>
                        </li>
                      ))}
                    </ol>
                  </li>
                ))}
                <li className="mt-3">
                  <a href="#incadrare" className="link-line">
                    Încadrarea construcției
                  </a>
                </li>
                <li>
                  <a href="#legislatie" className="link-line">
                    Legislație de referință
                  </a>
                </li>
              </ol>
            </nav>
          </aside>
          <div className="lg:col-span-8 lg:col-start-5">
            <section id="pe-scurt" className="scroll-mt-28">
              <h2 className="font-display t-2">
                Pe <em className="text-accent">scurt.</em>
              </h2>
              <dl className="mt-8 grid border-t border-[var(--line-soft)]">
                {guideQA.map((q) => (
                  <div key={q.q} className="border-b border-[var(--line-soft)] py-6">
                    <dt className="text-[1.15rem] font-semibold">{q.q}</dt>
                    <dd className="mt-2 leading-relaxed text-ink-soft">{q.a}</dd>
                  </div>
                ))}
              </dl>
            </section>
            {grouped.map((g, gi) => (
              <div key={g.title} className="mt-20">
                <p className="font-mono text-[0.75rem] tracking-[0.12em] text-accent uppercase">
                  {String(gi + 1).padStart(2, "0")} · {g.title}
                </p>
                {g.items.map((s) => (
                  <section key={s.id} id={s.id} className="mt-10 scroll-mt-28 border-t border-[var(--line-soft)] pt-8">
                    <h2 className="font-display text-[clamp(1.5rem,2.4vw,2.1rem)] leading-tight font-semibold">{s.title}</h2>
                    <Prose source={s.body} className="mt-5" />
                  </section>
                ))}
              </div>
            ))}
            <section id="incadrare" className="mt-20 scroll-mt-28 border-t border-[var(--line-soft)] pt-8">
              <p className="font-mono text-[0.75rem] tracking-[0.12em] text-accent uppercase">03 · Încadrarea construcției</p>
              <div className="mt-6 grid gap-3 md:grid-cols-2">
                {[
                  { slug: "categoria-si-clasa-de-importanta", t: "Categoria și clasa de importanță a construcțiilor" },
                  { slug: "riscul-de-incendiu-hale", t: "Riscul de incendiu la clădirile de producție și depozitare" },
                ].map((a) => (
                  <Link key={a.slug} href={`/jurnal/${a.slug}`} className="group border border-[var(--line-soft)] p-6 hover:border-accent">
                    <span className="label text-ink-soft">Articol</span>
                    <span className="mt-3 block text-[1.2rem] font-semibold group-hover:text-accent">{a.t}</span>
                    <span className="label mt-6 block">Citește →</span>
                  </Link>
                ))}
              </div>
            </section>
            <section id="legislatie" className="mt-20 scroll-mt-28 border-t border-[var(--line-soft)] pt-8">
              <p className="font-mono text-[0.75rem] tracking-[0.12em] text-accent uppercase">04 · Legislație de referință</p>
              <ul className="prose-arhon mt-6">
                {refs.map((r) => (
                  <li key={r.href}>
                    <a href={r.href} target="_blank" rel="noopener noreferrer">
                      {r.label}
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>
      </section>
      <CtaFinal />
      <PageMotion />
    </>
  );
}
