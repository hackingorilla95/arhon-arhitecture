import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaFinal } from "@/components/home/cta-final";
import { PageMotion } from "@/components/motion/page-motion";
import { Gallery } from "@/components/project/gallery";
import { NextProject } from "@/components/project/next-project";
import { JsonLd } from "@/components/seo/json-ld";
import { Cartus } from "@/components/ui/cartus";
import { Picture } from "@/components/ui/picture";
import { Prose } from "@/components/ui/prose";
import { DISCIPLINES, disciplinesFor } from "@/lib/disciplines";
import { adjacentProject, getProject, projectFacts, projects } from "@/lib/content";
import { breadcrumbLd, projectLd } from "@/lib/seo";
import { categoryLabel } from "@/lib/site";

export const dynamicParams = false;
export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/proiecte/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  const desc = p.subtitle ? `${p.subtitle}. ${categoryLabel(p.category)}, ${p.location}.` : `${p.title} — ${categoryLabel(p.category)}, ${p.location}. Proiect Arhon Arhitectură.`;
  return {
    title: `${p.title} — ${p.location}`,
    description: desc.slice(0, 160),
    alternates: { canonical: `/proiecte/${p.slug}` },
    openGraph: { title: p.title, description: desc.slice(0, 200), images: [{ url: `/og/${p.slug}.jpg`, width: 1200, height: 630, alt: p.title }] },
  };
}

export default async function ProjectPage({ params }: PageProps<"/proiecte/[slug]">) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();
  const next = adjacentProject(p.slug);
  const facts = [{ k: "Categorie", v: categoryLabel(p.category) }, ...projectFacts(p)];
  const index = projects.indexOf(p) + 1;
  const cover = p.cover;
  const gallery = p.renders.filter((r) => r.src !== cover?.src);
  const refFor = disciplinesFor(p.slug);

  return (
    <>
      <JsonLd data={projectLd(p)} />
      <JsonLd
        data={breadcrumbLd([
          { name: "Proiecte", path: "/proiecte" },
          { name: p.title, path: `/proiecte/${p.slug}` },
        ])}
      />

      <section data-header="dark" className="relative h-[100svh] min-h-[36rem] overflow-hidden bg-graphite-0 text-paper">
        {cover ? <Image src={cover.src} alt={`${p.title} — randare`} fill priority sizes="100vw" placeholder="blur" blurDataURL={cover.blur} className="object-cover" /> : null}
        <div className="absolute inset-0 bg-gradient-to-t from-graphite-0/85 via-graphite-0/20 to-graphite-0/30" />
        <div className="relative mx-auto flex h-full max-w-[110rem] flex-col justify-end gap-8 px-[var(--gutter)] pb-[max(2.5rem,6svh)] lg:flex-row lg:items-end lg:justify-between">
          <div>
            <nav aria-label="Breadcrumb" className="font-mono flex flex-wrap gap-2 text-[0.7rem] tracking-[0.12em] text-paper/75 uppercase">
              <Link href="/" className="link-line">
                Acasă
              </Link>
              <span aria-hidden="true">/</span>
              <Link href="/proiecte" className="link-line">
                Proiecte
              </Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">{categoryLabel(p.category)}</span>
            </nav>
            <h1 data-split-now className="font-display t-hero mt-5 max-w-[14ch] text-paper">
              {p.title}
            </h1>
          </div>
          <div data-reveal data-reveal-delay="0.9" className="w-full max-w-sm">
            <Cartus className="bg-paper/95 text-ink backdrop-blur-sm" title={p.title} rows={facts} sheet={`${String(index).padStart(2, "0")} / ${projects.length}`} />
          </div>
        </div>
      </section>

      <section className="bg-paper py-24 md:py-32">
        <div className="mx-auto grid max-w-[110rem] gap-14 px-[var(--gutter)] lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="label text-ink-soft">Despre proiect</p>
            {p.subtitle ? (
              <h2 data-split className="font-display t-2 mt-6">
                {p.subtitle}
              </h2>
            ) : null}
            {p.data.systems?.length ? (
              <ul className="mt-8 flex flex-wrap gap-2">
                {p.data.systems.map((s) => (
                  <li key={s} className="font-mono border border-[var(--line-soft)] px-3 py-1.5 text-[0.72rem] tracking-[0.08em] uppercase">
                    {s}
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            {p.body ? (
              <Prose source={p.body} className="text-[1.06rem]" />
            ) : (
              <div className="cartus max-w-xl">
                <div>
                  <span className="k">Descriere</span>[DE COMPLETAT] — {p.issue}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {gallery.length ? <Gallery images={gallery} title={p.title} /> : null}

      {p.drawings.length ? (
        <section className="relative bg-paper py-24 md:py-32" aria-labelledby="plans-title">
          <div className="grid-paper absolute inset-0" />
          <div className="relative mx-auto max-w-[110rem] px-[var(--gutter)]">
            <div className="flex items-center gap-4 text-ink-soft">
              <span className="axis">P</span>
              <span className="label">Planșe</span>
              <span className="h-px flex-1 bg-[var(--line-soft)]" />
            </div>
            <h2 id="plans-title" data-split className="font-display t-2 mt-6">
              Planuri, secțiuni, <em className="text-accent">fațade.</em>
            </h2>
            <div className={`mt-12 grid gap-4 ${p.drawings.length > 1 ? "md:grid-cols-2" : "mx-auto max-w-4xl"}`}>
              {p.drawings.map((d, i) => (
                <figure key={d.src} className="border border-[var(--line-soft)] bg-white">
                  <Picture img={d} alt={`${p.title} — ${d.kind === "section" ? "secțiune" : d.kind === "facade" ? "fațade" : "plan"} ${i + 1}`} sizes="(min-width:768px) 50vw, 100vw" className="w-full" imgClassName="!h-auto max-h-[80svh] !w-auto max-w-full mx-auto p-4 mix-blend-multiply md:p-8" fit="contain" reveal tilt={false} crosshair />
                  <figcaption className="cartus-row cartus !grid border-x-0 border-b-0">
                    <span>
                      <span className="k">Planșa</span>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="col-span-2">
                      <span className="k">Conținut</span>
                      {d.kind === "section" ? "Secțiune" : d.kind === "facade" ? "Fațade" : "Plan"} · {p.title}
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {refFor.length ? (
        <section className="ground-graphite on-graphite py-16 md:py-20" aria-labelledby="ref-title">
          <div className="mx-auto grid max-w-[110rem] gap-8 px-[var(--gutter)] lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <p className="label text-fog-soft">Proiect de referință</p>
              <h2 id="ref-title" className="font-display t-3 mt-4">
                Studioul arată pe acest proiect ce face departamentul de <em className="serif-i text-accent-light">{refFor.map((d) => d.name.toLowerCase()).join(" și ")}.</em>
              </h2>
            </div>
            <ul className="grid gap-3 lg:col-span-6 lg:col-start-7">
              {refFor.map((d) => {
                const r = d.refs.find((x) => x.slug === p.slug)!;
                return (
                  <li key={d.code} className="flex items-center gap-5 border border-[var(--line-dark)] p-5">
                    <span className="axis border-accent-light text-accent-light">{d.code}</span>
                    <span className="flex-1">
                      <span className="block font-semibold text-fog">{d.name}</span>
                      <span className="font-mono block text-[0.7rem] tracking-[0.1em] text-fog-soft uppercase">{r.note}</span>
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      ) : null}

      <section className="bg-paper-2 py-16">
        <div className="mx-auto flex max-w-[110rem] flex-wrap items-center justify-between gap-6 px-[var(--gutter)]">
          <div>
            <p className="font-display text-[clamp(1.3rem,2.2vw,2rem)] font-semibold">
              Ai un proiect asemănător? <em className="text-accent">Pune studioul întreg pe el.</em>
            </p>
            <p className="font-mono mt-2 text-[0.7rem] tracking-[0.12em] text-ink-soft uppercase">
              {DISCIPLINES.map((d) => d.name).join(" · ")}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href={`/contact?subiect=${encodeURIComponent(`Proiect asemănător cu ${p.title}`)}`} className="btn btn-primary">
              Programează o consultanță <span className="arrow">→</span>
            </Link>
            <Link href={`/proiecte?categorie=${p.category}`} className="btn">
              Alte proiecte · {categoryLabel(p.category)}
            </Link>
          </div>
        </div>
      </section>

      <NextProject p={next} />
      <CtaFinal />
      <PageMotion />
    </>
  );
}
