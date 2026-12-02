import { PageMotion } from "@/components/motion/page-motion";
import { PageHero } from "@/components/ui/page-hero";
import { Prose } from "@/components/ui/prose";

/** Legal pages. Operator data the client has not given yet stays [DE COMPLETAT]; a lawyer should review before launch. */
export function LegalPage({ path, name, title, body }: { path: string; name: string; title: React.ReactNode; body: string }) {
  return (
    <>
      <PageHero crumbs={[{ name, path }]} title={title} lead="Ultima actualizare: [DE COMPLETAT] — de revizuit juridic înainte de publicare." />
      <section className="bg-paper pb-28">
        <div className="mx-auto max-w-[110rem] px-[var(--gutter)]">
          <Prose source={body} className="lg:ml-[calc(100%/12*3)]" />
        </div>
      </section>
      <PageMotion />
    </>
  );
}
