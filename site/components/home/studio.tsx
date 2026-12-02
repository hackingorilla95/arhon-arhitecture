import Link from "next/link";
import { DisciplineRefs } from "@/components/ui/discipline-refs";
import { DISCIPLINES, type DisciplineCode } from "@/lib/disciplines";
import { site } from "@/lib/site";

/* Studio — Arhon as a full design practice, not a lone architect. Facts: see lib/disciplines.ts. */

/* Which disciplines carry each phase — from the phase descriptions on /etape-proiectare/. */
const PHASES = ["CU", "DTAC", "PTh", "DDE", "EXE", "REC"] as const;
const MATRIX: Record<DisciplineCode, (typeof PHASES)[number][]> = {
  A: ["CU", "DTAC", "PTh", "DDE", "EXE", "REC"],
  S: ["DTAC", "PTh", "DDE", "EXE"],
  I: ["DTAC", "PTh", "DDE", "EXE"],
  U: ["CU", "DTAC"],
  D: ["PTh", "DDE"],
  M: ["DTAC", "PTh", "DDE", "EXE", "REC"],
};

export function Studio({ projectCount }: { projectCount: number }) {
  return (
    <section className="ground-graphite on-graphite relative overflow-hidden py-28 md:py-40" aria-labelledby="studio-title">
      <div className="grid-dark absolute inset-0" />
      <div className="relative mx-auto max-w-[110rem] px-[var(--gutter)]">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-4 text-fog-soft">
              <span className="axis">01</span>
              <span className="label">Studioul</span>
              <span className="h-px flex-1 bg-[var(--line-dark)]" />
            </div>
            <h2 id="studio-title" data-split className="font-display t-1 mt-8 max-w-[14ch] text-balance">
              Șase discipline. <em className="text-accent-light">O singură semnătură.</em>
            </h2>
          </div>
          <div className="self-end lg:col-span-4 lg:col-start-9">
            <p data-reveal className="lead text-fog-soft">
              Arhitecți, ingineri structuriști, specialiști în instalații, urbaniști și designeri lucrează pe aceeași planșă. Tu ai un singur interlocutor; noi coordonăm tot restul.
            </p>
          </div>
        </div>

        <ol data-reveal-group className="mt-20 grid grid-cols-1 border-t border-l border-[var(--line-dark)] sm:grid-cols-2 lg:grid-cols-3">
          {DISCIPLINES.map((d) => (
            <li key={d.code} className="group relative flex min-w-0 flex-col gap-8 border-r border-b border-[var(--line-dark)] p-6 transition-colors hover:bg-graphite-2 md:p-8">
              <div className="flex items-start justify-between">
                <span className="axis axis-lg text-fog group-hover:border-accent-light group-hover:text-accent-light">{d.code}</span>
                <span className="font-mono text-[0.68rem] tracking-[0.14em] text-fog-soft uppercase">Departament</span>
              </div>
              <div className="flex-1">
                <h3 className="font-display text-[clamp(1.6rem,2.4vw,2.2rem)] leading-tight font-semibold">{d.name}</h3>
                <p className="mt-3 max-w-[36ch] leading-relaxed text-fog-soft">{d.line}</p>
              </div>
              <div>
                <p className="font-mono mb-3 text-[0.66rem] tracking-[0.14em] text-fog-soft uppercase">Vezi în proiecte</p>
                <DisciplineRefs refs={d.refs} label={`Proiecte de referință · ${d.name}`} />
              </div>
            </li>
          ))}
        </ol>

        {/* coordination matrix: who carries each phase */}
        <div className="mt-24 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="label text-fog-soft">Matricea de coordonare</p>
            <p data-reveal className="font-display mt-5 text-[clamp(1.4rem,2.2vw,2rem)] leading-[1.2] font-medium">
              Fiecare fază are toate specialitățile la masă. Nimic nu se pierde <em className="serif-i text-accent-light">între birouri.</em>
            </p>
          </div>
          <div className="overflow-x-auto lg:col-span-8">
            <table className="w-full min-w-[34rem] border-collapse font-mono text-[0.78rem]">
              <caption className="sr-only">Disciplinele implicate în fiecare fază a proiectului</caption>
              <thead>
                <tr className="text-fog-soft">
                  <th scope="col" className="py-3 pr-4 text-left font-normal tracking-[0.14em] uppercase">Disciplina</th>
                  {PHASES.map((ph) => (
                    <th key={ph} scope="col" className="w-[13%] py-3 text-center font-normal tracking-[0.1em]">
                      {ph}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody data-reveal-group>
                {DISCIPLINES.map((d) => (
                  <tr key={d.code} className="border-t border-[var(--line-dark)]">
                    <th scope="row" className="py-4 pr-4 text-left font-normal whitespace-nowrap">
                      <span className="text-accent-light">{d.code}</span>
                      <span className="ml-3 text-fog">{d.name}</span>
                    </th>
                    {PHASES.map((ph) => {
                      const on = MATRIX[d.code].includes(ph);
                      return (
                        <td key={ph} className="py-4 text-center">
                          {on ? (
                            <span className="inline-block h-2.5 w-2.5 rounded-full bg-fog" aria-label="da" />
                          ) : (
                            <span className="inline-block h-px w-3 bg-[var(--line-dark)] align-middle" aria-label="nu" />
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <dl className="mt-24 grid grid-cols-2 border-t border-[var(--line-dark)] md:grid-cols-4">
          {[
            { n: site.founded, k: "Fondat în București", raw: true },
            { n: site.experienceYears, k: "Ani de experiență ai arhitecților", suffix: "+" },
            { n: projectCount, k: "Proiecte în portofoliu" },
            { n: 3, k: "Țări: România, Germania, Islanda" },
          ].map((s) => (
            <div key={s.k} className="flex flex-col border-b border-[var(--line-dark)] py-7 pr-4 md:border-r md:border-b-0 md:pl-6 md:first:pl-0 md:last:border-r-0">
              <dt className="label order-2 mt-3 block text-fog-soft">{s.k}</dt>
              <dd className="font-mono text-[clamp(2.2rem,4vw,3.6rem)] leading-none tracking-tight" {...(s.raw ? {} : { "data-count": s.n, "data-count-suffix": s.suffix ?? "" })}>
                {s.n}
                {s.suffix ?? ""}
              </dd>
            </div>
          ))}
        </dl>

        {/* close: the seventh member of the team, then the three ways in */}
        <div className="relative mt-20 grid gap-10 border border-[var(--line-dark)] bg-graphite-1/60 p-6 md:p-12 lg:grid-cols-12 lg:items-end">
          <span className="font-mono absolute -top-2.5 left-6 bg-graphite-0 px-2 text-[0.66rem] tracking-[0.14em] text-fog-soft uppercase md:left-12">+ Beneficiarul</span>
          <div className="lg:col-span-7">
            <p data-reveal className="font-display text-[clamp(1.8rem,3.4vw,3.2rem)] leading-[1.08] font-semibold">
              Șase discipline. Iar pe primul loc, <em className="serif-i text-accent-light">tu.</em>
            </p>
            <p className="mt-5 max-w-[52ch] leading-relaxed text-fog-soft">
              Beneficiarul este cel mai important membru al echipei. Proiectăm împreună cu tine, pentru un teren real și un buget real — iar studioul întreg răspunde la fiecare întrebare.
            </p>
          </div>
          <div data-reveal-group className="grid gap-3 lg:col-span-4 lg:col-start-9">
            <Link href="/contact" className="btn btn-primary w-full justify-between">
              Programează o consultanță <span className="arrow">→</span>
            </Link>
            <Link href="/proiecte" className="btn w-full justify-between border-fog text-fog">
              Toate cele {projectCount} de proiecte <span className="arrow">→</span>
            </Link>
            <Link href="/servicii" className="btn w-full justify-between border-[var(--line-dark)] text-fog-soft hover:text-fog">
              Cum lucrează studioul <span className="arrow">→</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
