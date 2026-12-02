import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaFinal } from "@/components/home/cta-final";
import { Timeline } from "@/components/home/timeline";
import { PHASES } from "@/content/phases";
import { PageMotion } from "@/components/motion/page-motion";
import { PageHero } from "@/components/ui/page-hero";
import { ServiceTeam } from "@/components/ui/service-team";
import { Picture } from "@/components/ui/picture";
import { getService, services } from "@/content/services";
import { getProject } from "@/lib/content";
import { M } from "@/lib/media";

export const dynamicParams = false;
export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/servicii/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  return { title: s.name, description: s.description, alternates: { canonical: `/servicii/${s.slug}` } };
}

/* Visual evidence per service, all from the firm's own projects and sites. */
function visuals(slug: string) {
  if (slug === "executie")
    return [
      { img: M.treatmentPlant(), cap: "Stație de epurare" },
      { img: M.hallMixed(), cap: "Hală de depozitare cu structură mixtă" },
      { img: M.hallSteel(), cap: "Hală de depozitare cu structură metalică" },
      { img: M.steelBlock(), cap: "Bloc pe structură metalică ușoară" },
      { img: M.mallFoundation(), cap: "Fundație mall" },
      { img: M.steelHouse(), cap: "Casă cu structură metalică ușoară" },
    ];
  if (slug === "proiectare") {
    const duplex = getProject("duplex-ilfov")!;
    return [
      { img: M.radPlan(), cap: "Plan parter · Casa Radu Pipera" },
      { img: M.bragadiruSection(), cap: "Secțiune · Ansamblul Bragadiru" },
      { img: duplex.drawings[0], cap: "Plan · Duplex Ilfov" },
      { img: duplex.renders[0], cap: "Randare · Duplex Ilfov" },
    ];
  }
  const tunari = getProject("ansamblu-rezidential-tunari")!;
  return [
    { img: M.tunariPlan(), cap: "Plan parter · Ansamblul Tunari" },
    { img: tunari.renders[0], cap: "Randare · Ansamblul Tunari" },
  ];
}

export default async function ServicePage({ params }: PageProps<"/servicii/[slug]">) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();
  const v = visuals(s.slug);
  const others = services.filter((x) => x.slug !== s.slug);
  return (
    <>
      <PageHero
        crumbs={[
          { name: "Servicii", path: "/servicii" },
          { name: s.name, path: `/servicii/${s.slug}` },
        ]}
        sheet={`S-0${services.indexOf(s) + 1}`}
        title={
          <>
            {s.name} <em className="text-accent">{s.em}</em>
          </>
        }
        lead={s.lead}
      >
        <span className="axis axis-lg absolute top-[calc(var(--header-h)+3rem)] right-[var(--gutter)] hidden md:inline-grid">{s.axis}</span>
      </PageHero>

      <ServiceTeam codes={s.team.codes} lead={s.team.lead} extra={s.team.extra} />

      {s.slug === "proiectare" ? (
        <Timeline
          phases={PHASES}
          frames={[
            { img: getProject("casa-parter-ranca")!.drawings[0], label: "Plan parter · Casă parter Rânca" },
            { img: M.bragadiruSection(), label: "Secțiune · Ansamblul Bragadiru" },
            { img: M.steelHouse(), label: "Șantier · structură metalică ușoară" },
            { img: getProject("casa-parter-ranca")!.renders[0], label: "Randare · Casă parter Rânca" },
          ]}
        />
      ) : null}
      {s.sections.map((sec, si) => (
        <section key={sec.title} className={si % 2 ? "bg-paper-2 py-20 md:py-28" : "bg-paper py-20 md:py-28"}>
          <div className="mx-auto grid max-w-[110rem] gap-10 px-[var(--gutter)] lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="font-mono text-[0.75rem] text-accent">
                {s.axis}.{si + 1}
              </p>
              <h2 data-split className="font-display t-2 mt-4 max-w-[14ch]">
                {sec.title}
              </h2>
            </div>
            <ol className="grid border-t border-[var(--line-soft)] lg:col-span-8" data-reveal-group>
              {sec.items.map((it, i) => (
                <li key={it.t} className="grid gap-2 border-b border-[var(--line-soft)] py-6 md:grid-cols-[3rem_1fr]">
                  <span className="font-mono text-[0.75rem] text-ink-soft">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 className="text-[1.15rem] font-semibold">{it.t}</h3>
                    {it.d ? <p className="mt-2 max-w-[70ch] leading-relaxed text-ink-soft">{it.d}</p> : null}
                    {it.sub ? (
                      <ul className="prose-arhon mt-3 text-[0.97rem] text-ink-soft">
                        {it.sub.map((x) => (
                          <li key={x}>{x}</li>
                        ))}
                      </ul>
                    ) : null}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>
      ))}

      <section className="ground-graphite on-graphite py-20 md:py-28">
        <div className="mx-auto max-w-[110rem] px-[var(--gutter)]">
          <p data-reveal className="max-w-[40ch] font-display text-[clamp(1.4rem,2.4vw,2.2rem)] leading-[1.3] font-medium text-fog">
            {s.closing}
          </p>
          <div className={`mt-14 grid gap-3 ${v.length > 4 ? "sm:grid-cols-2 lg:grid-cols-3" : v.length > 2 ? "sm:grid-cols-2" : "sm:grid-cols-2"}`}>
            {v.map(({ img, cap }) => (
              <figure key={img.src}>
                <div className={`relative aspect-[4/3] w-full overflow-hidden ${img.kind === "plan" || img.kind === "section" ? "bg-paper" : ""}`}>
                  <Picture img={img} alt={cap} sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" className="h-full w-full" fit={img.kind === "plan" || img.kind === "section" ? "contain" : "cover"} imgClassName={img.kind === "plan" || img.kind === "section" ? "p-4 mix-blend-multiply" : ""} reveal crosshair />
                </div>
                <figcaption className="label mt-3 text-fog-soft">{cap}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-paper py-16">
        <div className="mx-auto flex max-w-[110rem] flex-wrap gap-3 px-[var(--gutter)]">
          <Link href="/preturi" className="btn btn-primary">
            Vezi prețurile <span className="arrow">→</span>
          </Link>
          {others.map((o) => (
            <Link key={o.slug} href={`/servicii/${o.slug}`} className="btn">
              {o.axis} · {o.name}
            </Link>
          ))}
        </div>
      </section>
      <CtaFinal />
      <PageMotion />
    </>
  );
}
