import imagesJson from "@/content/images.json";
import type { Img } from "@/lib/content";

type Raw = { src: string; width: number; height: number; blur: string; alt: string };
const images = imagesJson as unknown as Record<string, Raw>;

/** An image from the scrape by its scrape/assets path. Throws at build time if it is missing. */
export function media(key: string, alt = "", kind = "photo"): Img {
  const r = images[key];
  if (!r) throw new Error(`media(): missing image ${key}`);
  return { ...r, alt: alt || r.alt, kind, flags: [] };
}

/* Named images used outside project pages (all from scrape/assets, chosen on the contact sheets). */
export const M = {
  steelHouse: () => media("executie/casa-structura-metalica-usoara-executie-nou-1.webp", "Casă pe structură metalică ușoară, în execuție", "photo"),
  steelBlock: () => media("executie/bloc-structura-metalica-usoara-executie-1.jpg", "Bloc pe structură metalică ușoară, în execuție", "photo"),
  hallSteel: () => media("executie/executie-arhon-hala-metalica-1.jpg", "Hală cu structură metalică, în execuție", "photo"),
  hallMixed: () => media("executie/execturie-arhon-hala-depozitare-birouri-structura-mixta-1.jpg", "Hală de depozitare cu structură mixtă, în execuție", "photo"),
  mallFoundation: () => media("executie/executie-arhon-proiecte-civile-1.jpg", "Fundație mall, în execuție", "photo"),
  treatmentPlant: () => media("executie/statie_epurare1-1.jpg", "Stație de epurare, în execuție", "photo"),
  icelandSite1: () => media("ansamblu-blocuri-cu-doua-etaje-structura-metalica-islanda/7-blocuri-un-etaj-islanda-executie-1.jpg", "Ansamblul din Reykjavík: structura metalică ușoară pe șantier", "photo"),
  icelandSite2: () => media("ansamblu-blocuri-cu-doua-etaje-structura-metalica-islanda/8-blocuri-un-etaj-islanda-executie-1.jpg", "Ansamblul din Reykjavík: montajul structurii", "photo"),
  icelandSite3: () => media("ansamblu-locuinte-colective-islanda/8-bloc-locuinte-sociale-un-etaj-islanda-executie-1.jpg", "Bloc în Islanda, pe șantier", "photo"),
  otopeniSite: () => media("hale-metalice-otopeni/2-1.jpg", "Hale metalice Otopeni, pe șantier", "photo"),
  tunariPlan: () => media("ansamblu-rezidential-tunari/Plan-parter-case-Tunari-rotated-e1730195557483-1.jpg", "Ansamblul Tunari — plan parter", "plan"),
  bragadiruSection: () => media("blocuri-bragadiru/sectiune-bloc-modern-subsol-cinci-etaje-apartamente-doua-camere-trei-camere-1.jpg", "Ansamblul Bragadiru — secțiune", "section"),
  bragadiruPlan: () => media("blocuri-bragadiru/plan-etaj-bloc-modern-apartamente-doua-camere-trei-camere-1.jpg", "Ansamblul Bragadiru — plan etaj curent", "plan"),
  radPlan: () => media("casa-radu-pipera/4-casa-moderna-cubica-parter-etaj-terasa-Pipera-plan-parter-1.jpg", "Casa Radu Pipera — plan parter", "plan"),
  oldLogo: () => media("_site/LOGO-FIRMA-1.jpg", "Logo-ul vechi Arhon", "logo"),
};
