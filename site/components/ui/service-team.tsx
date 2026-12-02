import { DISCIPLINES, type DisciplineCode } from "@/lib/disciplines";

/**
 * "Who is on this chapter": the six studio disciplines as a strip, the ones this
 * service puts on the project lit, the rest dimmed. Optional extra cell for an
 * outside party (e.g. partner builders on Execuție).
 */
export function ServiceTeam({ codes, lead, extra }: { codes: readonly DisciplineCode[]; lead: string; extra?: { name: string; line: string } }) {
  return (
    <section className="ground-graphite on-graphite relative overflow-hidden py-16 md:py-20" aria-labelledby="team-title">
      <div className="grid-dark absolute inset-0" />
      <div className="relative mx-auto max-w-[110rem] px-[var(--gutter)]">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="label text-fog-soft">Echipa pe acest capitol</p>
            <h2 id="team-title" className="font-display t-3 mt-4 max-w-[34ch] text-fog">
              {lead}
            </h2>
          </div>
          <p className="font-mono text-[0.72rem] tracking-[0.14em] text-fog-soft uppercase">
            {codes.length} / {DISCIPLINES.length} discipline{extra ? " + parteneri" : ""}
          </p>
        </div>
        <ul data-reveal-group className={`mt-10 grid border-t border-l border-[var(--line-dark)] grid-cols-2 md:grid-cols-3 ${extra ? "lg:grid-cols-7" : "lg:grid-cols-6"}`}>
          {DISCIPLINES.map((d) => {
            const on = codes.includes(d.code);
            return (
              <li key={d.code} className={`flex flex-col gap-6 border-r border-b border-[var(--line-dark)] p-5 ${on ? "" : "opacity-35"}`} aria-label={`${d.name}: ${on ? "implicat" : "neimplicat"}`}>
                <span className={`axis ${on ? "border-accent-light text-accent-light" : "text-fog-soft"}`}>{d.code}</span>
                <span>
                  <span className="block font-semibold text-fog">{d.name}</span>
                  <span className="mt-1 block text-[0.88rem] leading-snug text-fog-soft">{d.line}</span>
                </span>
              </li>
            );
          })}
          {extra ? (
            <li className="flex flex-col gap-6 border-r border-b border-dashed border-[var(--line-dark)] p-5" aria-label={`${extra.name}: implicat`}>
              <span className="axis border-dashed text-fog">+</span>
              <span>
                <span className="block font-semibold text-fog">{extra.name}</span>
                <span className="mt-1 block text-[0.88rem] leading-snug text-fog-soft">{extra.line}</span>
              </span>
            </li>
          ) : null}
        </ul>
      </div>
    </section>
  );
}
