import Link from "next/link";
import { Dimension } from "@/components/ui/dimension";

export type StripPhase = { code: string; name: string; line: string };

/**
 * Etapele proiectării, condensed to one sheet: seven phases on a level line,
 * each with its level mark, code and one sentence. The full walk-through lives
 * on /servicii/proiectare.
 */
export function PhaseStrip({ phases }: { phases: StripPhase[] }) {
  return (
    <section className="ground-blueprint relative overflow-hidden py-24 md:py-32" aria-labelledby="phases-title">
      <div className="grid-blueprint absolute inset-0" />
      <div className="relative mx-auto max-w-[110rem] px-[var(--gutter)]">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-4 text-paper/70">
              <span className="axis">02</span>
              <span className="label">Etapele proiectării</span>
            </div>
            <h2 id="phases-title" data-split className="font-display t-1 mt-6 max-w-[14ch]">
              Șapte cote, <em className="text-accent-light">o clădire.</em>
            </h2>
          </div>
          <Link href="/servicii/proiectare" className="btn border-paper text-paper">
            Cum lucrăm, pas cu pas <span className="arrow">→</span>
          </Link>
        </div>

        <div className="relative mt-16">
          <div className="absolute top-[0.6rem] left-0 hidden w-full text-accent-light lg:block" aria-hidden="true">
            <Dimension />
          </div>
          <ol data-reveal-group className="grid gap-8 sm:grid-cols-2 lg:grid-cols-7 lg:gap-5">
            {phases.map((p, i) => (
              <li key={p.code} className="relative border-l border-paper/20 pl-5 lg:border-l-0 lg:pl-0">
                <span className="relative z-10 block h-[1.2rem] w-[1.2rem] bg-blueprint" aria-hidden="true">
                  <span className="absolute inset-0 bg-paper [clip-path:polygon(0_0,100%_0,50%_100%)]" />
                </span>
                <p className="font-mono mt-4 text-[0.72rem] text-paper/60">{i === 0 ? "±0.00" : `+${(i * 3).toFixed(2)}`}</p>
                <p className="font-mono mt-2 text-[1.5rem] text-accent-light">{p.code}</p>
                <h3 className="mt-1 text-[1.05rem] font-semibold">{p.name}</h3>
                <p className="mt-2 text-[0.92rem] leading-relaxed text-paper/75">{p.line}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
