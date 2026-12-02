import pricing from "@/content/pricing.json";

/** Package cards: static markup, rendered on the server (no hydration cost). */
export function PricingCards({ heading: H = "h3", compact }: { heading?: "h2" | "h3"; compact?: boolean }) {
  const cards = [
    ...pricing.houses.packages.map((p) => ({ id: p.id, name: p.name.replace("Pachet proiect ", "Casă · "), from: p.from, unit: "€/m²", hi: p.highlight, label: "label" in p ? (p.label as string) : null, prev: "includesPrevious" in p ? (p.includesPrevious as string) : null, items: p.includes })),
    { id: "HALĂ", name: "Hală · DTAC", from: pricing.halls.from, unit: "€/m²", hi: pricing.halls.includes, label: null, prev: null, items: [pricing.halls.note] },
  ];
  return (
    <div className="grid border-t border-l border-[var(--line-soft)] sm:grid-cols-2 xl:grid-cols-4" data-reveal-group>
      {cards.map((c) => (
        <article key={c.id} className={`relative flex flex-col border-r border-b border-[var(--line-soft)] p-6 md:p-8 ${c.label ? "bg-paper" : ""}`}>
          {c.label ? <span className="label absolute top-0 right-0 bg-accent px-3 py-1.5 text-paper">{c.label}</span> : null}
          <p className="font-mono text-[0.8rem] tracking-[0.1em] text-ink-soft">{c.id}</p>
          <H className="mt-2 text-[1.2rem] font-semibold">{c.name}</H>
          <p className="mt-6 flex items-baseline gap-2">
            <span className="label text-ink-soft">de la</span>
            <span className="font-mono text-[3.2rem] leading-none tracking-tight">{c.from}</span>
            <span className="font-mono text-ink-soft">{c.unit}</span>
          </p>
          <p className="mt-4 text-[0.95rem] font-medium text-accent">{c.hi}</p>
          {compact ? null : (<ul className="mt-5 grid gap-2 border-t border-[var(--line-soft)] pt-5 text-[0.9rem] text-ink-soft">
            {c.prev ? <li className="font-medium text-ink">Tot ce conține pachetul {c.prev}, plus:</li> : null}
            {c.items.map((it) => (
              <li key={it} className="flex gap-2">
                <span className="font-mono text-accent">+</span>
                {it}
              </li>
            ))}
          </ul>)}
        </article>
      ))}
    </div>
  );
}
