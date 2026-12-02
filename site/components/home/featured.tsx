import Link from "next/link";
import { Cartus } from "@/components/ui/cartus";
import { Picture } from "@/components/ui/picture";
import { area, type Project, projectFacts } from "@/lib/content";
import { categoryLabel } from "@/lib/site";

/** Mono strip under each feature: location · category · surface (only what we know). */
function Strip({ p, dark }: { p: Project; dark?: boolean }) {
  const surf = area(p.data.areaGross ?? p.data.areaBuilt);
  return (
    <p className={`font-mono flex flex-wrap gap-x-3 gap-y-1 text-[0.72rem] tracking-[0.1em] uppercase ${dark ? "text-fog-soft" : "text-ink-soft"}`}>
      <span>{p.location}</span>
      <span aria-hidden="true">·</span>
      <span>{categoryLabel(p.category)}</span>
      {surf ? (
        <>
          <span aria-hidden="true">·</span>
          <span>{surf}</span>
        </>
      ) : null}
    </p>
  );
}

function Title({ p, n, dark }: { p: Project; n: number; dark?: boolean }) {
  return (
    <div>
      <p className={`label ${dark ? "text-fog-soft" : "text-ink-soft"}`}>Proiect {String(n).padStart(2, "0")}</p>
      <h3 data-split className="font-display t-2 mt-3 max-w-[16ch]">
        <Link href={`/proiecte/${p.slug}`} className="hover:text-accent">
          {p.title}
        </Link>
      </h3>
      <div className="mt-4">
        <Strip p={p} dark={dark} />
      </div>
    </div>
  );
}

/**
 * Featured projects — every one in a different layout, so no two consecutive
 * features look alike: full-bleed parallax · split with sticky image · diptych
 * render + plan · tall portrait with title block · wide night render on graphite · mosaic.
 */
export function Featured({ items }: { items: { p: Project; layout: "bleed" | "split" | "diptych" | "portrait" | "night" | "mosaic" }[] }) {
  return (
    <div className="flex flex-col">
      {items.map(({ p, layout }, i) => {
        const n = i + 1;
        const [a, b, c] = p.renders;
        const href = `/proiecte/${p.slug}`;
        if (layout === "bleed")
          return (
            <article key={p.slug} className="relative">
              <Link href={href} aria-label={p.title} className="block">
                <Picture img={a} alt={`${p.title} — randare`} sizes="100vw" className="h-[78svh] w-full md:h-[92svh]" parallax={0.24} reveal crosshair />
              </Link>
              <div className="mx-auto grid max-w-[110rem] gap-6 px-[var(--gutter)] py-10 md:grid-cols-[1fr_auto] md:items-end">
                <Title p={p} n={n} />
                <Link href={href} className="btn self-start md:self-end">
                  Vezi proiectul <span className="arrow">→</span>
                </Link>
              </div>
            </article>
          );
        if (layout === "split")
          return (
            <article key={p.slug} className="mx-auto grid w-full max-w-[110rem] gap-10 px-[var(--gutter)] py-20 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <div className="lg:sticky lg:top-[calc(var(--header-h)+2rem)]">
                  <Link href={href} aria-label={p.title}>
                    <Picture img={a} alt={`${p.title} — randare`} sizes="(min-width:1024px) 58vw, 100vw" className="aspect-[4/3] w-full" reveal="left" crosshair />
                  </Link>
                </div>
              </div>
              <div className="flex flex-col gap-10 lg:col-span-4 lg:col-start-9 lg:pt-24">
                <Title p={p} n={n} />
                {p.subtitle ? <p className="lead text-ink-soft">{p.subtitle}</p> : null}
                {b ? <Picture img={b} alt={`${p.title} — randare`} sizes="(min-width:1024px) 30vw, 100vw" className="aspect-[4/5] w-full" reveal crosshair /> : null}
                {c ? <Picture img={c} alt={`${p.title} — randare`} sizes="(min-width:1024px) 30vw, 100vw" className="aspect-[4/3] w-full" reveal crosshair /> : null}
                <Link href={href} className="btn self-start">
                  Vezi proiectul <span className="arrow">→</span>
                </Link>
              </div>
            </article>
          );
        if (layout === "diptych") {
          const plan = p.drawings[0];
          return (
            <article key={p.slug} className="bg-paper-2 py-20">
              <div className="mx-auto max-w-[110rem] px-[var(--gutter)]">
                <Title p={p} n={n} />
                <div className="mt-10 grid gap-3 md:grid-cols-2">
                  <figure>
                    <Link href={href} aria-label={p.title}>
                      <Picture img={a} alt={`${p.title} — randare`} sizes="(min-width:768px) 50vw, 100vw" className="aspect-[4/3] w-full" reveal crosshair />
                    </Link>
                    <figcaption className="label mt-3 text-ink-soft">Randare</figcaption>
                  </figure>
                  {plan ? (
                    <figure>
                      <div className="relative aspect-[4/3] w-full border border-[var(--line-soft)] bg-white">
                        <div className="grid-paper absolute inset-0 opacity-60" />
                        <Picture img={plan} alt={`${p.title} — plan`} sizes="(min-width:768px) 50vw, 100vw" className="h-full w-full" fit="contain" imgClassName="p-5 mix-blend-multiply" reveal tilt={false} crosshair />
                      </div>
                      <figcaption className="label mt-3 text-ink-soft">Plan · desen tehnic</figcaption>
                    </figure>
                  ) : null}
                </div>
              </div>
            </article>
          );
        }
        if (layout === "portrait")
          return (
            <article key={p.slug} className="mx-auto grid w-full max-w-[110rem] gap-10 px-[var(--gutter)] py-24 md:grid-cols-12 md:items-end">
              <div className="md:col-span-5 md:col-start-2">
                <Link href={href} aria-label={p.title}>
                  <Picture img={a} alt={`${p.title} — randare`} sizes="(min-width:768px) 42vw, 100vw" className="aspect-[3/4] w-full" parallax={0.15} reveal crosshair />
                </Link>
              </div>
              <div className="md:col-span-5 md:col-start-8">
                <Title p={p} n={n} />
                <Cartus className="mt-8" rows={projectFacts(p)} sheet={`${String(n).padStart(2, "0")} / 06`} href={href} />
              </div>
            </article>
          );
        if (layout === "night")
          return (
            <article key={p.slug} className="ground-graphite on-graphite py-20 md:py-28">
              <div className="mx-auto max-w-[110rem] px-[var(--gutter)]">
                <Link href={href} aria-label={p.title}>
                  <Picture img={a} alt={`${p.title} — randare de seară`} sizes="100vw" className="aspect-[16/9] w-full md:aspect-[21/9]" parallax={0.2} reveal="left" crosshair imgClassName="[filter:contrast(1.08)_brightness(0.92)]" />
                </Link>
                <div className="mt-10 grid gap-8 md:grid-cols-2 md:items-end">
                  <Title p={p} n={n} dark />
                  <div className="flex flex-col gap-6 md:items-end">
                    {p.subtitle ? <p className="max-w-[44ch] text-fog-soft md:text-right">{p.subtitle}</p> : null}
                    <Link href={href} className="btn btn-primary">
                      Vezi proiectul <span className="arrow">→</span>
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          );
        /* mosaic */
        return (
          <article key={p.slug} className="mx-auto w-full max-w-[110rem] px-[var(--gutter)] py-24">
            <div className="grid gap-3 md:grid-cols-6 md:grid-rows-[repeat(2,minmax(0,18rem))]">
              <div className="flex flex-col justify-between gap-8 md:col-span-2 md:row-span-2 md:pr-6">
                <Title p={p} n={n} />
                <Link href={href} className="btn self-start">
                  Vezi proiectul <span className="arrow">→</span>
                </Link>
              </div>
              {[a, b, c].filter(Boolean).map((img, k) => (
                <Link key={img!.src} href={href} aria-label={p.title} className={k === 0 ? "md:col-span-4 md:row-span-1" : "md:col-span-2"}>
                  <Picture img={img!} alt={`${p.title} — randare ${k + 1}`} sizes="(min-width:768px) 45vw, 100vw" className="h-64 w-full md:h-full" reveal crosshair />
                </Link>
              ))}
            </div>
          </article>
        );
      })}
    </div>
  );
}
