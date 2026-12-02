import Link from "next/link";
import { Icon } from "@/components/brand/icons";
import { Symbol } from "@/components/brand/logo";
import { site } from "@/lib/site";

/** The close: no form on the homepage, three direct actions. Graphite; the consultation is lit. */
export function QuickCta() {
  const actions = [
    { label: "Programează o consultanță", sub: site.hours.label, href: "/contact", icon: "calendar" as const, primary: true },
    { label: "Scrie-ne pe WhatsApp", sub: "Trimite schița sau fotografia terenului", href: `https://wa.me/${site.whatsapp}`, icon: "chat" as const },
    { label: "Sună acum", sub: site.phone, href: `tel:${site.phoneIntl}`, icon: "phone" as const },
  ];
  return (
    <section className="ground-graphite on-graphite relative overflow-hidden py-24 md:py-36" aria-labelledby="start-title">
      <div className="grid-dark absolute inset-0" />
      <div className="relative mx-auto max-w-[110rem] px-[var(--gutter)]">
        <Symbol className="h-16 w-16 text-fog" />
        <h2 id="start-title" data-split className="font-display t-hero mt-8 max-w-[14ch]">
          Pune un studio întreg pe <em className="text-accent-light">proiectul tău.</em>
        </h2>
        <ul data-reveal-group className="mt-14 grid gap-3 lg:grid-cols-3">
          {actions.map((a) => {
            const cls = `group relative flex min-h-36 flex-col justify-between gap-6 border p-6 transition-colors md:p-8 ${a.primary ? "border-accent bg-accent text-paper hover:bg-paper hover:text-ink" : "border-[var(--line-dark)] hover:border-fog"}`;
            const inner = (
              <>
                <span className="flex items-center justify-between">
                  <Icon name={a.icon} className="h-8 w-8" />
                  <span aria-hidden="true" className="text-2xl transition-transform group-hover:translate-x-1">
                    →
                  </span>
                </span>
                <span>
                  <span className="block text-[clamp(1.25rem,1.6vw,1.6rem)] leading-tight font-semibold">{a.label}</span>
                  <span className={`font-mono mt-2 block text-[0.75rem] tracking-[0.06em] ${a.primary ? "opacity-90" : "text-fog-soft"}`}>{a.sub}</span>
                </span>
              </>
            );
            return (
              <li key={a.label}>
                {a.href.startsWith("/") ? (
                  <Link href={a.href} className={cls}>
                    {inner}
                  </Link>
                ) : (
                  <a href={a.href} className={cls} {...(a.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                    {inner}
                  </a>
                )}
              </li>
            );
          })}
        </ul>
        <p className="font-mono mt-10 text-[0.75rem] tracking-[0.08em] text-fog-soft uppercase">
          {site.address.street}, {site.address.district}, {site.address.city} · <span className="normal-case">{site.email}</span>
        </p>
      </div>
    </section>
  );
}
