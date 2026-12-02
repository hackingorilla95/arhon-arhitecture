import Image from "next/image";
import Link from "next/link";
import { Cartus } from "@/components/ui/cartus";
import type { Img, Project } from "@/lib/content";
import { site } from "@/lib/site";
import { HeroMotion } from "./hero-motion";
import { CENTER, D, doorArcs, openings, outer, partitions, planPath, rooms, step, terrace, toPlan, W } from "./ranca-model";

const VB = "-640 -620 1280 1240";

/**
 * Hero — "De la linie la casă", composed as a drawing sheet:
 * the drawing sits in the middle of the sheet, the title block (copy + actions)
 * along the bottom edge, the sheet data along the top.
 *
 * On load the sketch draws itself (line → walls → doors → rooms → dimensions),
 * so the first screen already shows real work. Scrolling (pinned, scrubbed):
 * the plan turns and rises into volume, a light-steel frame flashes through the
 * walls, the roof settles, then the real render opens out of the drawing's frame
 * to full bleed and the project's title block slides in.
 * Reduced motion: a static plan + render diptych.
 */
export function Hero({ project, render, plan, total }: { project: Pick<Project, "slug" | "title" | "location">; render: Img; plan: Img; total: number }) {
  const [cx, cy] = [CENTER[0], CENTER[1]];
  const dimTop = toPlan(0, -280)[1];
  const dimLeft = toPlan(-95, 0)[0];
  const facts = [
    { k: "Locație", v: project.location },
    { k: "Categorie", v: "Casă de vacanță · Parter" },
    { k: "Suprafață construită", v: "70 m²" },
    { k: "Structură", v: "Metalică" },
  ];

  const title = (
    <h1 className="font-display text-[clamp(2.4rem,5.2vw,5.4rem)] leading-[0.98] font-semibold">
      <span className="block overflow-hidden pb-[0.08em]">
        <span data-h-word className="block">
          Toate specialitățile,
        </span>
      </span>
      <span className="block overflow-hidden pb-[0.08em]">
        <span data-h-word className="block">
          o singură <em className="text-accent">echipă.</em>
        </span>
      </span>
    </h1>
  );
  const actions = (
    <div className="flex flex-wrap gap-3 max-sm:flex-nowrap max-sm:gap-2 max-sm:[&_.btn]:px-4 max-sm:[&_.btn]:text-[0.88rem]">
      <Link href="/contact" className="btn btn-primary">
        Programează o consultanță <span className="arrow">→</span>
      </Link>
      <Link href="/proiecte" className="btn">
        Proiecte
      </Link>
    </div>
  );

  return (
    <>
      <section id="hero" data-header="light" className="relative flex h-[100svh] min-h-[36rem] flex-col overflow-hidden bg-paper motion-reduce:hidden" aria-label="De la linie la casă">
        <div className="grid-paper absolute inset-0" />

        {/* the sheet's own data, top edge */}
        <div data-h-meta className="font-mono relative z-10 mx-auto mt-[calc(var(--header-h)+0.75rem)] flex w-full max-w-[110rem] justify-between px-[var(--gutter)] text-[0.66rem] tracking-[0.14em] text-ink-soft uppercase">
          {/* one line always: wrapping in the fallback face and unwrapping when JetBrains
              arrives moved the whole drawing (CLS ≈ 0.046 on mobile) */}
          <span className="min-w-0 truncate">Planșa 01 · {project.title} · Sc. 1:100</span>
          <span className="shrink-0 whitespace-nowrap max-sm:hidden">
            {site.geo.lat.toFixed(4)}° N · {site.geo.lng.toFixed(4)}° E
          </span>
        </div>

        {/* the drawing */}
        <div data-h-stage className="pointer-events-none relative min-h-0 flex-1 px-[var(--gutter)] py-[3svh]" aria-hidden="true">
          <svg viewBox={VB} preserveAspectRatio="xMidYMid meet" className="h-full w-full overflow-visible" fill="none" strokeLinecap="square">
            <line data-h-line x1={-W / 2} x2={W / 2} y1={toPlan(0, 0)[1]} y2={toPlan(0, 0)[1]} stroke="var(--line)" strokeWidth={5} />
            <g data-h-plan>
              <g data-h-plan-walls stroke="var(--line)" strokeWidth={5}>
                <path data-h-wall d={planPath(outer)} />
                <g strokeWidth={2.6}>
                  {partitions.map((p, i) => (
                    <path key={i} data-h-wall d={planPath(p)} />
                  ))}
                </g>
                <g strokeWidth={1.6}>
                  <path data-h-wall d={planPath(terrace)} />
                  <path data-h-wall d={planPath(step)} />
                </g>
              </g>
              <g data-h-detailg>
                <g stroke="var(--paper)" strokeWidth={4}>
                  {openings.map(([a, b], i) => (
                    <path key={i} d={`M${a[0] - cx} ${a[1] - cy}L${b[0] - cx} ${b[1] - cy}`} />
                  ))}
                </g>
                <g stroke="var(--line)" strokeWidth={1.2}>
                  {openings.map(([a, b], i) => {
                    const vertical = a[0] === b[0];
                    const o = 5;
                    return (
                      <path
                        key={i}
                        data-h-detail
                        d={vertical ? `M${a[0] - cx - o} ${a[1] - cy}V${b[1] - cy}M${a[0] - cx + o} ${a[1] - cy}V${b[1] - cy}` : `M${a[0] - cx} ${a[1] - cy - o}H${b[0] - cx}M${a[0] - cx} ${a[1] - cy + o}H${b[0] - cx}`}
                      />
                    );
                  })}
                  <g transform={`translate(${-cx} ${-cy})`}>
                    {doorArcs.map((d) => (
                      <path key={d} data-h-detail d={d} strokeDasharray="5 5" />
                    ))}
                  </g>
                </g>
              </g>
            </g>
            <g data-h-annot>
              <g className="font-mono" fill="var(--ink)" fontSize={20} letterSpacing={2} textAnchor="middle">
                {rooms.map((r) => {
                  const [x, y] = toPlan(r.x, r.y);
                  return (
                    <g key={r.name} data-h-room>
                      <text x={x} y={y}>
                        {r.name}
                      </text>
                      <text x={x} y={y + 26} fill="var(--ink-soft)" fontSize={17}>
                        {r.area}
                      </text>
                    </g>
                  );
                })}
              </g>
              <g stroke="var(--line)" strokeWidth={1.3}>
                <path data-h-dim d={`M${-W / 2} ${dimTop}H${W / 2}M${-W / 2 - 12} ${dimTop + 12}l24 -24M${W / 2 - 12} ${dimTop + 12}l24 -24M${-W / 2} ${dimTop - 14}v28M${W / 2} ${dimTop - 14}v28`} />
                <path data-h-dim d={`M${dimLeft} ${-cy}V${D - cy}M${dimLeft - 12} ${-cy + 12}l24 -24M${dimLeft - 12} ${D - cy + 12}l24 -24M${dimLeft - 14} ${-cy}h28M${dimLeft - 14} ${D - cy}h28`} />
                <g className="font-mono" fill="var(--ink)" stroke="none" fontSize={24} textAnchor="middle">
                  <text data-h-dimlabel x={0} y={dimTop - 14}>
                    8.35
                  </text>
                  <text data-h-dimlabel x={dimLeft - 18} y={0} transform={`rotate(-90 ${dimLeft - 18} 0)`}>
                    8.35
                  </text>
                </g>
              </g>
            </g>

            {/* live 3D layer, driven by HeroMotion */}
            <g data-h-live style={{ visibility: "hidden" }}>
              <path data-h-steel data-live="steel" stroke="var(--steel)" strokeWidth={1.4} style={{ visibility: "hidden" }} />
              <path data-live="parts" stroke="var(--line)" strokeWidth={1.4} opacity={0.3} />
              <path data-live="terrace" stroke="var(--line)" strokeWidth={1.6} />
              <path data-live="walls" stroke="var(--line)" strokeWidth={3} />
              <g data-h-roof style={{ visibility: "hidden" }}>
                <path data-live="roofFaint" stroke="var(--line)" strokeWidth={1} opacity={0.35} />
                <path data-live="roof" stroke="var(--accent)" strokeWidth={3} />
              </g>
            </g>
          </svg>
        </div>

        {/* the title block, bottom edge */}
        <div data-h-copy className="relative z-10 border-t border-[var(--line-soft)] bg-paper/85 backdrop-blur-[2px]">
          <div className="mx-auto grid max-w-[110rem] gap-5 px-[var(--gutter)] pt-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] lg:grid-cols-[1fr_auto] lg:items-end lg:gap-10 lg:pt-6 lg:pb-7">
            {title}
            <div data-h-fade className="flex flex-col gap-4 lg:items-end">
              <p className="max-w-[30rem] text-[0.98rem] leading-relaxed text-ink-soft max-sm:hidden lg:text-right">
                Arhitectură, structură, instalații, urbanism și design interior, coordonate dintr-un singur studio — de la certificatul de urbanism până la cheie.
              </p>
              {actions}
            </div>
          </div>
        </div>

        {/* the real render: opens out of the drawing's frame */}
        <div data-h-render className="invisible absolute inset-0 z-20">
          <div data-h-render-img className="absolute inset-0">
            <Image src={render.src} alt={`${project.title} — randare`} fill sizes="100vw" placeholder="blur" blurDataURL={render.blur} className="object-cover object-[46%_60%]" />
          </div>
          <div data-h-sun className="pointer-events-none absolute inset-y-0 -left-1/2 w-[160%] mix-blend-soft-light" style={{ background: "linear-gradient(100deg, transparent 30%, rgb(255 236 200 / 0.7) 48%, transparent 62%)" }} />
          <div data-h-shade className="absolute inset-0 bg-gradient-to-t from-graphite-0/80 via-graphite-0/5 to-transparent opacity-0" />
          <div className="absolute inset-x-0 bottom-0 mx-auto flex max-w-[110rem] flex-col items-start justify-end gap-6 px-[var(--gutter)] pb-[max(1.5rem,5svh)] lg:flex-row lg:items-end lg:justify-between">
            <div className="text-paper">
              <p data-h-end className="label text-paper/80 opacity-0">
                De la linie la casă
              </p>
              <p data-h-end className="font-display t-2 mt-3 max-w-[14ch] opacity-0">
                {project.title.replace(/ Rânca$/, "")} <em>Rânca.</em>
              </p>
              <div data-h-end className="mt-6 flex flex-wrap gap-3 opacity-0">
                <Link href={`/proiecte/${project.slug}`} className="btn btn-primary">
                  Vezi proiectul <span className="arrow">→</span>
                </Link>
                <Link href="/proiecte" className="btn border-paper text-paper">
                  Toate proiectele
                </Link>
              </div>
            </div>
            <div data-h-cartus className="w-full max-w-sm opacity-0 max-sm:hidden">
              <Cartus className="bg-paper/95 text-ink backdrop-blur-sm" title={project.title} rows={facts} sheet={`01 / ${total}`} />
            </div>
          </div>
        </div>
        <HeroMotion />
      </section>

      {/* Reduced motion: static plan + render side by side */}
      <section data-header="light" className="relative hidden bg-paper motion-reduce:block" aria-label="De la linie la casă">
        <div className="grid-paper absolute inset-0" />
        <div className="relative mx-auto max-w-[110rem] px-[var(--gutter)] pt-[calc(var(--header-h)+2rem)] pb-16">
          <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
            {title}
            {actions}
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            <figure className="border border-[var(--line-soft)] bg-white p-4">
              <Image src={plan.src} alt={`${project.title} — plan parter`} width={plan.width} height={plan.height} sizes="(min-width: 768px) 50vw, 100vw" className="h-auto w-full" />
              <figcaption className="label mt-3 text-ink-soft">Plan parter · 8,35 × 8,35 m</figcaption>
            </figure>
            <figure>
              <Image src={render.src} alt={`${project.title} — randare`} width={render.width} height={render.height} sizes="(min-width: 768px) 50vw, 100vw" className="h-auto w-full" />
              <Cartus className="mt-4" title={project.title} rows={facts} href={`/proiecte/${project.slug}`} />
            </figure>
          </div>
        </div>
      </section>
    </>
  );
}
