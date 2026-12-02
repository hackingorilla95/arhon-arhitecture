import type { Metadata } from "next";
import Link from "next/link";
import { CtaFinal } from "@/components/home/cta-final";
import { PageMotion } from "@/components/motion/page-motion";
import { PageHero } from "@/components/ui/page-hero";
import { posts } from "@/lib/content";

export const metadata: Metadata = {
  title: "Jurnal",
  description: "Note de planșetă de la Arhon Arhitectură: termeni de specialitate, categoria și clasa de importanță, riscul de incendiu la hale.",
  alternates: { canonical: "/jurnal" },
};

export default function Jurnal() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Jurnal", path: "/jurnal" }]}
        sheet="J-00"
        title={
          <>
            Note de <em className="text-accent">planșetă.</em>
          </>
        }
        lead="Explicații scrise de arhitecți, pentru cei care construiesc prima dată și pentru cei care construiesc des."
      />
      <section className="bg-paper pb-28">
        <ol className="mx-auto max-w-[110rem] border-t border-[var(--line-soft)] px-[var(--gutter)]">
          {posts.map((p, i) => (
            <li key={p.slug} className="border-b border-[var(--line-soft)]">
              <Link href={`/jurnal/${p.slug}`} className="group grid gap-4 py-10 md:grid-cols-[4rem_1fr_1fr_8rem] md:items-baseline">
                <span className="axis">{String.fromCharCode(65 + i)}</span>
                <h2 className="font-display text-[clamp(1.5rem,2.6vw,2.4rem)] leading-tight font-semibold group-hover:text-accent">{p.title}</h2>
                <p className="text-ink-soft">{p.excerpt}</p>
                <span className="font-mono text-[0.75rem] text-ink-soft md:text-right">{p.date ? new Date(p.date).toLocaleDateString("ro-RO", { day: "numeric", month: "long", year: "numeric" }) : ""}</span>
              </Link>
            </li>
          ))}
        </ol>
      </section>
      <CtaFinal />
      <PageMotion />
    </>
  );
}
