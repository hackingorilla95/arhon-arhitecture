import type { Metadata } from "next";
import Link from "next/link";
import { CtaFinal } from "@/components/home/cta-final";
import { PageMotion } from "@/components/motion/page-motion";
import { Dimension } from "@/components/ui/dimension";
import { PageHero } from "@/components/ui/page-hero";
import { Picture } from "@/components/ui/picture";
import { SectionHead } from "@/components/ui/section-head";
import { getProject, projects } from "@/lib/content";
import { M } from "@/lib/media";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Despre noi",
  description: "Arhon Arhitectură: studio de arhitectură și inginerie fondat în 2019 în București, arhitecți cu peste 15 ani de experiență, proiectare integrată și construcții sustenabile pe structură metalică ușoară.",
  alternates: { canonical: "/despre" },
};

/* Copy rewritten from /despre-noi-2/ in the new voice; every fact is from that page. */
export default function Despre() {
  const water = getProject("water-residence-koln")!;
  return (
    <>
      <PageHero
        crumbs={[{ name: "Despre", path: "/despre" }]}
        sheet="A-01"
        title={
          <>
            O echipă completă de proiectare, sub un singur <em className="text-accent">acoperiș.</em>
          </>
        }
        lead="Arhitecți, ingineri structuriști, specialiști în instalații, urbaniști și designeri, coordonați de la primul desen până la recepție. Un proces complicat, dus de un singur interlocutor."
      />

      <section className="bg-paper pb-24">
        <div className="mx-auto grid max-w-[110rem] gap-14 px-[var(--gutter)] lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Picture img={water.renders[1] ?? water.renders[0]} alt={`${water.title} — randare`} sizes="(min-width:1024px) 50vw, 100vw" className="aspect-[4/3] w-full" reveal parallax={0.15} crosshair />
            <p className="label mt-3 text-ink-soft">{water.title} · {water.location}</p>
          </div>
          <div className="prose-arhon text-[1.08rem] lg:col-span-5 lg:col-start-8">
            <p>
              Biroul a fost fondat în <strong>{site.founded}, în București</strong>, și se sprijină pe experiența de peste {site.experienceYears} ani a arhitecților noștri. Proiectăm atent și funcțional, pentru cerințele fiecărui utilizator, și construim încredere între client și echipa de proiectare.
            </p>
            <p>În studio lucrează împreună <strong>arhitecți, ingineri structuriști, specialiști în instalații, urbaniști și designeri</strong>. Proiectul trece prin toate specialitățile în același birou, cu coordonare BIM și un manager de proiect care ține conceptul până la recepție.</p>
            <p>
              Misiunea noastră este să creăm clădiri și spații care inspiră, fie că sunt pentru locuit, lucru sau recreere. Prin fiecare proiect vrem să contribuim la <em>calitatea vieții</em> clientului și să-i dăm un loc în care se simte cu adevărat acasă.
            </p>
            <Dimension className="mt-10 text-ink-soft" label={`Din ${site.founded} · ${projects.length} proiecte`} />
          </div>
        </div>
      </section>

      <section className="ground-graphite on-graphite py-24 md:py-32">
        <div className="mx-auto grid max-w-[110rem] gap-14 px-[var(--gutter)] lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHead axis="A" eyebrow="Clădiri mai sustenabile" dark>
              Printre primii, pe <em className="text-accent-light">oțel ușor.</em>
            </SectionHead>
          </div>
          <div className="grid gap-6 text-fog-soft lg:col-span-6 lg:col-start-7">
            <p className="text-[1.15rem] leading-relaxed text-fog">
              Am fost printre primii care au integrat structura metalică ușoară în proiectele noastre, pentru siguranță sporită și compatibilitate ecologică. Oțelul este unul dintre cele mai reciclate materiale: se poate recicla până la 100 %.
            </p>
            <p>Pentru pereții exteriori recomandăm vată minerală sau bazaltică. Folosim ventilare HRV cu recuperare de căldură și încălzire cu pompe de căldură; acolo unde a fost posibil, am folosit energia geotermală pentru apă caldă și căldură.</p>
            <p>Recomandăm constant surse alternative de energie, ca panourile solare, și includem sisteme de colectare și reutilizare a apelor pluviale.</p>
            <Link href="/sustenabilitate" className="btn mt-4 self-start border-fog text-fog">
              Sustenabilitate & tehnologie <span className="arrow">→</span>
            </Link>
          </div>
        </div>
        <div className="mx-auto mt-16 grid max-w-[110rem] gap-3 px-[var(--gutter)] sm:grid-cols-3">
          {[M.steelBlock(), M.icelandSite2(), M.otopeniSite()].map((ph) => (
            <figure key={ph.src}>
              <Picture img={ph} sizes="(min-width:640px) 33vw, 100vw" className="aspect-[4/3] w-full" reveal crosshair />
              <figcaption className="label mt-3 text-fog-soft">{ph.alt}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="bg-paper py-24 md:py-32">
        <div className="mx-auto max-w-[110rem] px-[var(--gutter)]">
          <SectionHead axis="B" eyebrow="Cum lucrăm">
            Trei roluri, <em className="text-accent">un proiect.</em>
          </SectionHead>
          <div className="mt-14 grid border-t border-l border-[var(--line-soft)] md:grid-cols-3" data-reveal-group>
            {[
              { k: "01", t: "Beneficiarul", d: "Cel mai important membru al echipei: fără el nu există proiect. Rămâne implicat tot timpul și aduce informațiile, documentele, deciziile și finanțarea." },
              { k: "02", t: "Arhitectul", d: "Transpune ideile beneficiarului în proiect, ținând cont de legislație și de regulamentul local. Coordonează inginerii de structură și instalații pe tot parcursul proiectării." },
              { k: "03", t: "Constructorul", d: "Construiește după desenele arhitectului și ale inginerilor. Un constructor bun îți economisește timp și bani: el face visul tangibil." },
            ].map((r) => (
              <div key={r.k} className="border-r border-b border-[var(--line-soft)] p-6 md:p-10">
                <span className="font-mono text-[0.72rem] text-accent">{r.k}</span>
                <h3 className="font-display mt-4 text-[1.7rem] font-semibold">{r.t}</h3>
                <p className="mt-4 leading-relaxed text-ink-soft">{r.d}</p>
              </div>
            ))}
          </div>
          <p data-reveal className="mt-16 max-w-[48ch] font-display text-[clamp(1.5rem,2.6vw,2.3rem)] leading-[1.25] font-medium">
            Când am fondat Arhon ne-am luat un angajament: să îmbunătățim calitatea vieții clienților noștri, cu proiecte <em className="text-accent">inovatoare, sustenabile și accesibile.</em>
          </p>
        </div>
      </section>

      <section className="bg-paper-2 py-20">
        <div className="mx-auto grid max-w-[110rem] gap-8 px-[var(--gutter)] md:grid-cols-[1fr_2fr] md:items-center">
          <SectionHead axis="C" eyebrow="Echipa">
            Toate numele din <em className="text-accent">cartuș.</em>
          </SectionHead>
          <div className="cartus">
            <div>
              <span className="k">Arhitect-șef · drept de semnătură OAR</span>[DE COMPLETAT] — nume, fotografie, număr OAR
            </div>
            <div>
              <span className="k">Departamente</span>Arhitectură · Structură · Instalații · Urbanism · Design interior · Management & BIM
            </div>
            <div className="cartus-row">
              <span>
                <span className="k">Fondat</span>
                {site.founded}
              </span>
              <span>
                <span className="k">Experiență</span>
                {site.experienceYears}+ ani
              </span>
              <span>
                <span className="k">Proiecte</span>
                {projects.length}
              </span>
            </div>
          </div>
        </div>
      </section>

      <CtaFinal />
      <PageMotion />
    </>
  );
}
