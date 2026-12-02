import Link from "next/link";
import { site } from "@/lib/site";

/** Closing CTA on graphite; a dimension frame draws around the block as it scrolls in. */
export function CtaFinal() {
  return (
    <section className="ground-graphite on-graphite relative overflow-hidden py-28 md:py-40" aria-labelledby="cta-title">
      <div className="grid-dark absolute inset-0" />
      <div className="relative mx-auto max-w-[110rem] px-[var(--gutter)]">
        <div className="relative p-6 md:p-14">
          <div data-img-reveal="left" className="pointer-events-none absolute inset-0 border border-accent-light" aria-hidden="true" />
          <span className="font-mono absolute -top-3 left-8 bg-graphite-0 px-2 text-[0.7rem] tracking-[0.14em] text-fog-soft">L = proiectul tău</span>
          <span className="font-mono absolute top-1/2 -right-3 hidden -translate-y-1/2 rotate-90 bg-graphite-0 px-2 text-[0.7rem] tracking-[0.14em] text-fog-soft md:block">H = de la idee la chei</span>
          <p className="label text-fog-soft">Contact</p>
          <h2 id="cta-title" data-split className="font-display t-hero mt-6 max-w-[14ch]">
            Pune un studio întreg pe <em className="serif-i text-accent-light">proiectul tău.</em>
          </h2>
          <div className="mt-12 grid gap-10 md:grid-cols-2 md:items-end">
            <div className="grid gap-4">
              <a href={`tel:${site.phoneIntl}`} className="font-mono link-line w-fit text-[clamp(1.8rem,4.6vw,4rem)] leading-none tracking-tight">
                {site.phone}
              </a>
              <a href={`mailto:${site.email}`} className="link-line w-fit text-[clamp(1rem,1.8vw,1.5rem)] break-all text-fog">
                {site.email}
              </a>
              <p className="label text-fog-soft">{site.hours.label} · {site.address.street}, {site.address.district}</p>
            </div>
            <div className="flex flex-wrap gap-3 md:justify-end">
              <a href={`tel:${site.phoneIntl}`} className="btn btn-primary">
                Sună acum
              </a>
              <Link href="/contact" className="btn border-fog text-fog">
                Scrie-ne
              </Link>
              <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer" className="btn border-fog text-fog">
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
