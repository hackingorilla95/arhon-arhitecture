import Link from "next/link";
import { Icon, type IconName } from "@/components/brand/icons";
import { Picture } from "@/components/ui/picture";
import type { Img } from "@/lib/content";

export type Band = { axis: string; icon: IconName; title: string; em: string; text: string; tags: string[]; href: string; img: Img; imgAlt: string; dark?: boolean };

/**
 * Services as three short bands (~60svh each): the sheet grows from an inset card
 * to full bleed as it arrives ([data-card-expand]), the image settles, one line of
 * text, four tags, one link. Detail lives on /servicii/*.
 */
export function ServiceBands({ bands }: { bands: Band[] }) {
  return (
    <div aria-label="Servicii">
      {bands.map((b, i) => (
        <section key={b.axis} aria-labelledby={`band-${b.axis}`} className={b.dark ? "bg-paper" : "bg-paper"}>
          <div data-card-expand className={`relative isolate flex min-h-[62svh] flex-col justify-end overflow-hidden ${b.dark ? "ground-graphite on-graphite" : i % 2 ? "bg-paper-2" : "bg-paper"}`}>
            <div className="absolute inset-0 -z-10 lg:left-[42%]">
              <Picture img={b.img} alt={b.imgAlt} sizes="(min-width:1024px) 58vw, 100vw" className="h-full w-full" fit={b.img.kind === "plan" || b.img.kind === "section" ? "contain" : "cover"} imgClassName={b.img.kind === "plan" || b.img.kind === "section" ? "p-6 mix-blend-multiply" : ""} tilt={false} />
              <div className={`absolute inset-0 lg:hidden ${b.dark ? "bg-gradient-to-t from-graphite-0 via-graphite-0/80 to-graphite-0/20" : "bg-gradient-to-t from-paper via-paper/85 to-paper/10"}`} />
              <div className={`absolute inset-y-0 left-0 hidden w-1/3 lg:block ${b.dark ? "bg-gradient-to-r from-graphite-0 to-transparent" : i % 2 ? "bg-gradient-to-r from-paper-2 to-transparent" : "bg-gradient-to-r from-paper to-transparent"}`} />
            </div>
            <div className="mx-auto w-full max-w-[110rem] px-[var(--gutter)] py-14 md:py-20">
              <div className="max-w-xl">
                <div className={`flex items-center gap-4 ${b.dark ? "text-fog-soft" : "text-ink-soft"}`}>
                  <span className="axis">{b.axis}</span>
                  <Icon name={b.icon} className="h-9 w-9" draw />
                  <span className="label">{i === 0 ? "Servicii · 3 capitole" : `Capitolul ${b.axis}`}</span>
                </div>
                <h2 id={`band-${b.axis}`} data-split className="font-display t-1 mt-6">
                  {b.title} <em className={b.dark ? "text-accent-light" : "text-accent"}>{b.em}</em>
                </h2>
                <p data-reveal className={`mt-5 max-w-[42ch] text-[1.08rem] leading-relaxed ${b.dark ? "text-fog-soft" : "text-ink-soft"}`}>
                  {b.text}
                </p>
                <ul data-reveal-group className="mt-6 flex flex-wrap gap-2">
                  {b.tags.map((t) => (
                    <li key={t} className={`font-mono border px-3 py-1.5 text-[0.7rem] tracking-[0.08em] uppercase ${b.dark ? "border-[var(--line-dark)]" : "border-[var(--line-soft)] bg-paper/70"}`}>
                      {t}
                    </li>
                  ))}
                </ul>
                <Link href={b.href} className={`btn mt-8 ${b.dark ? "border-fog text-fog" : ""}`}>
                  {b.title} în detaliu <span className="arrow">→</span>
                </Link>
              </div>
            </div>
          </div>
        </section>
      ))}
    </div>
  );
}
