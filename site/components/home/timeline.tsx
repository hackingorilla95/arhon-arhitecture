import { Picture } from "@/components/ui/picture";
import type { Img } from "@/lib/content";
import { TimelineMotion } from "./timeline-motion";

export type Phase = { code: string; name: string; text: string; meta?: string; frame: number };

/**
 * Etapele proiectării as a section drawing: a level line fills with the scroll,
 * each phase snaps in at its level mark (▽ ±0.00, +3.00 …). On desktop a sticky
 * frame swaps drawing types — plan, section, site photo, finished render — by
 * unrolling each new sheet over the last.
 */
export function Timeline({ phases, frames }: { phases: Phase[]; frames: { img: Img; label: string }[] }) {
  return (
    <section id="timeline" className="ground-blueprint relative py-28 md:py-36" aria-labelledby="timeline-title">
      <div className="grid-blueprint absolute inset-0" />
      <div className="relative mx-auto max-w-[110rem] px-[var(--gutter)]">
        <div className="flex items-center gap-4 text-paper/70">
          <span className="axis">03</span>
          <span className="label">Etapele proiectării</span>
          <span className="h-px flex-1 bg-paper/20" />
        </div>
        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          <h2 id="timeline-title" data-split className="font-display t-1 max-w-[14ch] lg:col-span-7">
            Cum funcționează. <em className="serif-i">Cât durează.</em>
          </h2>
          <p data-reveal className="lead max-w-[46ch] text-paper/75 lg:col-span-5 lg:self-end">
            Trei roluri lucrează împreună: beneficiarul, cel mai important membru al echipei; arhitectul, care coordonează toate specialitățile; constructorul, care face visul tangibil.
          </p>
        </div>

        <div className="mt-16 grid gap-12 lg:grid-cols-12">
          <ol data-tl-list className="relative lg:col-span-6">
            <span className="absolute top-2 bottom-2 left-[0.6rem] w-px bg-paper/20" aria-hidden="true" />
            <span data-tl-fill className="absolute top-2 bottom-2 left-[0.6rem] w-px origin-top bg-accent-light" aria-hidden="true" />
            {phases.map((p, i) => (
              <li key={p.code} data-tl-phase data-frame={p.frame} className="relative grid grid-cols-[2.6rem_1fr] gap-4 pb-14 last:pb-0">
                <span data-tl-mark className="relative z-10 mt-1 block h-[1.25rem] w-[1.25rem] bg-blueprint" aria-hidden="true">
                  <span className="absolute inset-0 bg-paper [clip-path:polygon(0_0,100%_0,50%_100%)]" />
                </span>
                <div data-tl-body>
                  <p className="font-mono text-[0.75rem] tracking-[0.08em] text-paper/60">{i === 0 ? "±0.00" : `+${(i * 3).toFixed(2)}`}</p>
                  <h3 className="mt-2 flex flex-wrap items-baseline gap-x-4">
                    <span data-tl-code className="font-mono text-[1.6rem] font-medium">
                      {p.code}
                    </span>
                    <span className="font-display text-[1.45rem] font-semibold">{p.name}</span>
                  </h3>
                  <p className="mt-3 max-w-[52ch] leading-relaxed text-paper/80">{p.text}</p>
                  {p.meta ? <p className="label mt-3 flex items-center gap-2 text-paper"><span className="inline-block h-px w-5 bg-accent-light" />{p.meta}</p> : null}
                </div>
              </li>
            ))}
          </ol>
          <div className="relative hidden lg:col-span-6 lg:block">
            <div className="sticky top-[calc(var(--header-h)+4vh)] aspect-[4/3.4] w-full border border-paper/25 bg-paper">
              {frames.map((f, i) => (
                <div key={f.label} data-tl-frame className="absolute inset-0 bg-paper" style={i ? { clipPath: "inset(100% 0% 0% 0%)" } : undefined}>
                  <Picture img={f.img} sizes="45vw" className="h-full w-full" fit={f.img.kind === "photo" || f.img.kind === "render" ? "cover" : "contain"} imgClassName={f.img.kind === "photo" || f.img.kind === "render" ? "" : "p-6 mix-blend-multiply"} tilt={false} />
                  <div className="cartus-row cartus absolute right-0 bottom-0 left-0 !grid border-x-0 border-b-0 bg-paper text-ink">
                    <span>
                      <span className="k">Planșa</span>
                      {String(i + 1).padStart(2, "0")} / {String(frames.length).padStart(2, "0")}
                    </span>
                    <span className="col-span-2">
                      <span className="k">Conținut</span>
                      {f.label}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <TimelineMotion />
    </section>
  );
}
