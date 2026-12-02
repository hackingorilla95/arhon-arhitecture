import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaFinal } from "@/components/home/cta-final";
import { PageMotion } from "@/components/motion/page-motion";
import { JsonLd } from "@/components/seo/json-ld";
import { PageHero } from "@/components/ui/page-hero";
import { Prose } from "@/components/ui/prose";
import { getPost, posts } from "@/lib/content";
import { postLd } from "@/lib/seo";

export const dynamicParams = false;
export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/jurnal/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = getPost(slug);
  if (!p) return {};
  return { title: p.title, description: p.excerpt, alternates: { canonical: `/jurnal/${p.slug}` }, openGraph: { type: "article", title: p.title, description: p.excerpt, publishedTime: p.date ?? undefined } };
}

export default async function PostPage({ params }: PageProps<"/jurnal/[slug]">) {
  const { slug } = await params;
  const p = getPost(slug);
  if (!p) notFound();
  const others = posts.filter((x) => x.slug !== p.slug);
  return (
    <>
      <JsonLd data={postLd(p)} />
      <PageHero
        crumbs={[
          { name: "Jurnal", path: "/jurnal" },
          { name: p.title, path: `/jurnal/${p.slug}` },
        ]}
        title={p.title}
        lead={p.excerpt}
      >
        <p className="font-mono mt-8 text-[0.75rem] tracking-[0.1em] text-ink-soft uppercase">
          Arhon Arhitectură {p.date ? `· ${new Date(p.date).toLocaleDateString("ro-RO", { day: "numeric", month: "long", year: "numeric" })}` : ""}
        </p>
      </PageHero>
      <article className="bg-paper pb-24">
        <div className="mx-auto max-w-[110rem] px-[var(--gutter)]">
          <Prose source={p.body} className="mx-auto text-[1.06rem] lg:ml-[calc(100%/12*3)]" />
        </div>
      </article>
      <section className="bg-paper-2 py-16">
        <div className="mx-auto grid max-w-[110rem] gap-3 px-[var(--gutter)] md:grid-cols-2">
          {others.map((o) => (
            <Link key={o.slug} href={`/jurnal/${o.slug}`} className="group border border-[var(--line-soft)] bg-paper p-6">
              <span className="label text-ink-soft">Citește și</span>
              <span className="mt-3 block text-[1.2rem] font-semibold group-hover:text-accent">{o.title}</span>
            </Link>
          ))}
        </div>
      </section>
      <CtaFinal />
      <PageMotion />
    </>
  );
}
