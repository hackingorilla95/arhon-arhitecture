import Link from "next/link";
import { Symbol } from "@/components/brand/logo";
import { nav, site } from "@/lib/site";

const LEGAL = [
  { href: "/confidentialitate", label: "Confidențialitate" },
  { href: "/cookies", label: "Cookies" },
  { href: "/termeni", label: "Termeni" },
];

/**
 * Footer laid out as the title block (cartuș) of the last sheet in the set:
 * a ruled grid of fields, and the giant ARHON rising from its baseline.
 */
export function Footer() {
  const year = new Date().getFullYear();
  const social = site.social.filter((s) => s.href);
  return (
    <footer className="ground-graphite on-graphite relative overflow-hidden pt-20 pb-28 md:pb-10" aria-labelledby="footer-title">
      <div className="grid-dark absolute inset-0 opacity-60" />
      <div className="relative mx-auto max-w-[110rem] px-[var(--gutter)]">
        <h2 id="footer-title" className="sr-only">
          Arhon Arhitectură — date de contact
        </h2>
        <div className="grid border border-[var(--line-dark)] font-mono text-[0.78rem] md:grid-cols-12">
          <div className="border-b border-[var(--line-dark)] p-5 md:col-span-4 md:border-r md:border-b-0">
            <span className="label block text-fog-soft">Proiect</span>
            <p className="font-display mt-3 text-2xl leading-tight font-semibold tracking-tight text-fog">
              Pe primul loc sunt <span className="serif-i text-[1.15em]">oamenii.</span>
            </p>
            <p className="mt-3 max-w-xs font-sans text-[0.95rem] leading-relaxed text-fog-soft">
              Proiectăm împreună cu beneficiarii noștri, în toată țara și în străinătate.
            </p>
          </div>
          <div className="grid border-b border-[var(--line-dark)] sm:grid-cols-2 md:col-span-5 md:border-r md:border-b-0">
            <div className="border-b border-[var(--line-dark)] p-5 sm:border-r">
              <span className="label block text-fog-soft">Telefon</span>
              <a href={`tel:${site.phoneIntl}`} className="link-line mt-2 inline-block text-base text-fog">
                {site.phone}
              </a>
            </div>
            <div className="border-b border-[var(--line-dark)] p-5">
              <span className="label block text-fog-soft">E-mail</span>
              <a href={`mailto:${site.email}`} className="link-line mt-2 inline-block break-all text-fog">
                {site.email}
              </a>
            </div>
            <div className="border-b border-[var(--line-dark)] p-5 sm:border-r sm:border-b-0">
              <span className="label block text-fog-soft">Birou</span>
              <p className="mt-2 text-fog">
                {site.address.street}
                <br />
                {site.address.district}, {site.address.city}
              </p>
            </div>
            <div className="p-5">
              <span className="label block text-fog-soft">Program</span>
              <p className="mt-2 text-fog">{site.hours.label}</p>
            </div>
          </div>
          <div className="grid md:col-span-3">
            <nav aria-label="Hartă site" className="border-b border-[var(--line-dark)] p-5">
              <span className="label block text-fog-soft">Planșe</span>
              <ul className="mt-2 grid grid-cols-2 gap-x-4 gap-y-1.5 font-sans text-[0.9rem]">
                {nav.map((n) => (
                  <li key={n.href}>
                    <Link href={n.href} className="link-line text-fog">
                      {n.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="p-5">
              <span className="label block text-fog-soft">Social</span>
              {social.length ? (
                <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
                  {social.map((s) => (
                    <li key={s.name}>
                      <a href={s.href!} target="_blank" rel="noopener noreferrer" className="link-line text-fog">
                        {s.name}
                      </a>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-2 text-fog-soft">Facebook · Instagram · LinkedIn · Pinterest · YouTube — [DE COMPLETAT]</p>
              )}
            </div>
          </div>
          <div className="cartus-row !grid border-t border-[var(--line-dark)] text-[0.68rem] tracking-[0.08em] text-fog-soft uppercase max-md:!grid-flow-row md:col-span-12 [&>*+*]:border-[var(--line-dark)]">
            <span>
              Denumire: {site.legalName ?? "[DE COMPLETAT]"}
            </span>
            <span>CUI: {site.cui ?? "[DE COMPLETAT]"}</span>
            <span>Reg. Com.: {site.regCom ?? "[DE COMPLETAT]"}</span>
            <span>
              Fondat {site.founded} · București
            </span>
            <span className="flex gap-4">
              {LEGAL.map((l) => (
                <Link key={l.href} href={l.href} className="link-line">
                  {l.label}
                </Link>
              ))}
            </span>
          </div>
        </div>

        <div className="relative mt-14 flex items-end justify-between gap-6">
          <p data-chars-rise aria-hidden="true" className="font-display wdth-125 -mb-[0.12em] text-[clamp(4rem,18.5vw,19rem)] leading-[0.8] font-semibold tracking-[0.02em] whitespace-nowrap text-fog">
            ARHON
          </p>
          <Symbol className="mb-[2vw] hidden h-[9vw] w-[9vw] max-w-40 text-fog md:block" />
        </div>
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--line-dark)] pt-4 font-mono text-[0.68rem] tracking-[0.12em] text-fog-soft uppercase">
          <span>© {year} Arhon Arhitectură</span>
          <span>44.4239° N · 26.1305° E</span>
          <span>Planșa finală · Sc. 1:1</span>
        </div>
      </div>
    </footer>
  );
}
