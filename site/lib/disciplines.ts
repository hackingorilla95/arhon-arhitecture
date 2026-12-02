/*
 * The studio's disciplines. Every discipline and deliverable is named on the old
 * site (/despre-noi-2/, /etape-proiectare/, /consultanta/, /executie/); no
 * headcount and no names are invented — those stay [DE COMPLETAT] on /despre.
 */
/* refs: two projects per discipline, each chosen for a fact in its own data or text (the note says which). */
export const DISCIPLINES = [
  {
    code: "A",
    name: "Arhitectură",
    line: "Concept, autorizare, proiect tehnic, detalii de execuție și as-built.",
    refs: [
      { slug: "casa-bedburg", note: "Germania · planuri, secțiuni, fațade" },
      { slug: "casa-prejmer", note: "Tradițional reinterpretat" },
    ],
  },
  {
    code: "S",
    name: "Structură",
    line: "Ingineri structuriști; structura predată mereu la nivel de proiect tehnic.",
    refs: [
      { slug: "bloc-p2-reykjavik", note: "Structură metalică ușoară · P+2" },
      { slug: "ansamblu-rezidential-bragadiru", note: "Beton armat · P+5E · 410 ap." },
    ],
  },
  {
    code: "I",
    name: "Instalații",
    line: "Termice, sanitare, electrice, ventilare HRV, pompe de căldură, solar.",
    refs: [
      { slug: "locuinte-colective-islanda", note: "Energie geotermală" },
      { slug: "casa-parter-ranca", note: "Bazin de retenție pluvială" },
    ],
  },
  {
    code: "U",
    name: "Urbanism",
    line: "Analiza zonei, evaluarea terenului, certificat de urbanism, avize.",
    refs: [
      { slug: "ansamblu-rezidential-tunari", note: "Ansamblu rezidențial · P+1" },
      { slug: "imobil-rezidential-mamaia", note: "Context urban pe litoral" },
    ],
  },
  {
    code: "D",
    name: "Design interior",
    line: "Spațiul gândit până la finisaj, mobilier și randări fotorealiste.",
    refs: [
      { slug: "duplex-ilfov", note: "Interioare și randări" },
      { slug: "locuinte-unifamiliale-cluj", note: "Amenajare interioară" },
    ],
  },
  {
    code: "M",
    name: "Management & BIM",
    line: "Coordonare BIM, manager de proiect, asistență pe șantier.",
    refs: [
      { slug: "ansamblu-rezidential-reykjavik", note: "Finalizat · executat în Islanda" },
      { slug: "hotel-spa-maramures", note: "Renovare + extindere · ≈ 5.500 m²" },
    ],
  },
] as const;

export type DisciplineCode = (typeof DISCIPLINES)[number]["code"];
export const discipline = (code: DisciplineCode) => DISCIPLINES.find((d) => d.code === code)!;

/** Disciplines for which this project is one of the two reference projects. */
export const disciplinesFor = (slug: string) => DISCIPLINES.filter((d) => d.refs.some((r) => r.slug === slug));
