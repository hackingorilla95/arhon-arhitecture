import { Dimension } from "@/components/ui/dimension";
import { site } from "@/lib/site";

/** Manifest — the human promise, in the firm's own words, said with an architect's calm. */
export function Manifest({ projectCount }: { projectCount: number }) {
  return (
    <section className="relative overflow-hidden bg-paper-2 py-28 md:py-40" aria-labelledby="manifest-title">
      <div className="grid-paper grid-mask-left absolute inset-0 opacity-60" />
      <div className="relative mx-auto grid max-w-[110rem] gap-14 px-[var(--gutter)] lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="flex items-center gap-4 text-ink-soft">
            <span className="axis">01</span>
            <span className="label">Manifest</span>
          </div>
          <h2 id="manifest-title" data-split className="font-display t-1 mt-8 max-w-[11ch]">
            Pe primul loc sunt <em className="serif-i text-accent">oamenii.</em>
          </h2>
        </div>
        <div className="lg:col-span-7 lg:col-start-6">
          <p data-scrub-words className="font-display text-[clamp(1.5rem,2.7vw,2.6rem)] leading-[1.22] font-medium tracking-[-0.015em]">
            Un proiect bun începe cu o conversație. Proiectăm împreună cu beneficiarii noștri, pentru că o clădire trebuie să răspundă unor oameni reali, unui teren real și unui buget real. Lucrăm cu ingineri structuriști, specialiști în instalații, urbaniști și designeri, și gândim fiecare construcție să consume puțin și să dureze.
          </p>
          <dl className="mt-16 grid grid-cols-2 border-t border-[var(--line-soft)] md:grid-cols-4">
            {[
              { n: site.founded, k: "Fondat în București", raw: true },
              { n: site.experienceYears, k: "Ani de experiență ai arhitecților", suffix: "+" },
              { n: projectCount, k: "Proiecte în portofoliu" },
              { n: 3, k: "Țări: România, Germania, Islanda" },
            ].map((s) => (
              <div key={s.k} className="border-b border-[var(--line-soft)] py-6 pr-4 md:border-r md:border-b-0 md:pl-5 md:first:pl-0 md:last:border-r-0 flex flex-col">
                <dt className="label order-2 mt-2 block text-ink-soft">{s.k}</dt>
                <dd className="font-mono text-[clamp(2rem,3.6vw,3.2rem)] leading-none tracking-tight" {...(s.raw ? {} : { "data-count": s.n, "data-count-suffix": s.suffix ?? "" })}>
                  {s.n}
                  {s.suffix ?? ""}
                </dd>
              </div>
            ))}
          </dl>
          <Dimension className="mt-10 text-ink-soft" label="Din 2019 · 15+ ani de experiență" bg="var(--paper-2)" />
        </div>
      </div>
    </section>
  );
}
