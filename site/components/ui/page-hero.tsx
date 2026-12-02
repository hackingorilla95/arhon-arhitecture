import Link from "next/link";
import type { ReactNode } from "react";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbLd } from "@/lib/seo";

/**
 * Inner-page header: breadcrumb in mono, sheet number, a display title with one
 * serif italic word, an optional lead. Paper ground with the drawing grid.
 */
export function PageHero({
  crumbs,
  sheet,
  title,
  lead,
  children,
  dark,
}: {
  crumbs: { name: string; path: string }[];
  sheet?: string;
  title: ReactNode;
  lead?: ReactNode;
  children?: ReactNode;
  dark?: boolean;
}) {
  return (
    <section data-header={dark ? "dark" : "light"} className={`relative overflow-hidden pt-[calc(var(--header-h)+4rem)] pb-16 md:pb-24 ${dark ? "ground-graphite on-graphite" : "bg-paper"}`}>
      <JsonLd data={breadcrumbLd(crumbs)} />
      <div className={`${dark ? "grid-dark" : "grid-paper"} grid-mask-right absolute inset-0`} />
      <div className="relative mx-auto max-w-[110rem] px-[var(--gutter)]">
        <nav aria-label="Breadcrumb" className={`font-mono flex flex-wrap items-center gap-2 text-[0.7rem] tracking-[0.12em] uppercase ${dark ? "text-fog-soft" : "text-ink-soft"}`}>
          <Link href="/" className="link-line">
            Acasă
          </Link>
          {crumbs.map((c, i) => (
            <span key={c.path} className="flex items-center gap-2">
              <span aria-hidden="true">/</span>
              {i === crumbs.length - 1 ? (
                <span aria-current="page">{c.name}</span>
              ) : (
                <Link href={c.path} className="link-line">
                  {c.name}
                </Link>
              )}
            </span>
          ))}
          {sheet ? <span className="ml-auto hidden md:inline">Planșa {sheet}</span> : null}
        </nav>
        <h1 data-split-now className="font-display t-1 mt-10 max-w-[16ch] text-balance">
          {title}
        </h1>
        {lead ? (
          <div data-reveal className={`lead mt-8 max-w-[58ch] ${dark ? "text-fog-soft" : "text-ink-soft"}`}>
            {lead}
          </div>
        ) : null}
        {children}
      </div>
    </section>
  );
}
