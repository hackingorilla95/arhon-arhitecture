import type { Metadata } from "next";
import { PageMotion } from "@/components/motion/page-motion";
import { ContactForm } from "@/components/ui/contact-form";
import { MapEmbed } from "@/components/ui/map-embed";
import { PageHero } from "@/components/ui/page-hero";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact — programează o consultanță",
  description: `Arhon Arhitectură, ${site.address.street}, ${site.address.district}, București. Telefon ${site.phone}, ${site.hours.label}.`,
  alternates: { canonical: "/contact" },
};

export default function Contact() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Contact", path: "/contact" }]}
        sheet="C-01"
        title={
          <>
            Povestea începe <em className="text-accent">cu noi.</em>
          </>
        }
        lead="Ai o întrebare sau un proiect? Scrie-ne în formular sau sună-ne — îți răspundem în programul de lucru."
      />
      <section className="bg-paper pb-28">
        <div className="mx-auto grid max-w-[110rem] gap-14 px-[var(--gutter)] lg:grid-cols-12">
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
          <div className="grid content-start gap-6 lg:col-span-4 lg:col-start-9">
            <div className="cartus">
              <div>
                <span className="k">Telefon</span>
                <a href={`tel:${site.phoneIntl}`} className="text-lg">
                  {site.phone}
                </a>
              </div>
              <div>
                <span className="k">E-mail</span>
                <a href={`mailto:${site.email}`} className="break-all normal-case">
                  {site.email}
                </a>
              </div>
              <div>
                <span className="k">WhatsApp</span>
                <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer">
                  Scrie-ne pe WhatsApp →
                </a>
              </div>
              <div>
                <span className="k">Birou</span>
                {site.address.street}, {site.address.district}, {site.address.city}
              </div>
              <div>
                <span className="k">Program</span>
                {site.hours.label}
              </div>
            </div>
            <MapEmbed />
          </div>
        </div>
      </section>
      <PageMotion />
    </>
  );
}
