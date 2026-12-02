/*
 * Firm facts, all from the old site (scrape/pages/contact.json + footer), except
 * geo and postcode (OpenStreetMap, B-dul Burebista nr. 1). Anything the old site
 * does not say is null and marked [DE COMPLETAT] in the UI and README.
 */
export const site = {
  name: "Arhon Arhitectură",
  legalName: null as string | null, // [DE COMPLETAT] denumire juridică
  cui: null as string | null, // [DE COMPLETAT]
  regCom: null as string | null, // [DE COMPLETAT]
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.arhon.ro",
  founded: 2019,
  experienceYears: 15,
  phone: "0720 275 679",
  phoneIntl: "+40720275679",
  /* [DE COMPLETAT] WhatsApp number: assumed to be the same mobile until the client confirms. */
  whatsapp: "40720275679",
  email: "arhonarhitectura@gmail.com",
  hours: { label: "Luni – Vineri, 09:00 – 17:00", days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "09:00", closes: "17:00" },
  address: { street: "B-dul Burebista nr. 1", district: "Sector 3", city: "București", postcode: "031108", country: "RO" },
  geo: { lat: 44.42392, lng: 26.13046 },
  /* The old footer shows five social icons with no links: [DE COMPLETAT]. */
  social: [
    { name: "Facebook", href: null },
    { name: "Instagram", href: null },
    { name: "Pinterest", href: null },
    { name: "LinkedIn", href: null },
    { name: "YouTube", href: null },
  ] as { name: string; href: string | null }[],
} as const;

export const nav = [
  { href: "/despre", label: "Despre" },
  { href: "/servicii", label: "Servicii" },
  { href: "/proiecte", label: "Proiecte" },
  { href: "/sustenabilitate", label: "Sustenabilitate" },
  { href: "/preturi", label: "Prețuri" },
  { href: "/ghid-autorizare", label: "Ghid de autorizare" },
  { href: "/jurnal", label: "Jurnal" },
  { href: "/contact", label: "Contact" },
];

export const categories = [
  { id: "case", label: "Case", long: "Case" },
  { id: "rezidentiale", label: "Rezidențiale", long: "Ansambluri rezidențiale" },
  { id: "horeca", label: "HoReCa", long: "HoReCa și agrement" },
  { id: "industriale", label: "Industriale & hale", long: "Industriale și hale" },
  { id: "scoli", label: "Școli", long: "Școli și grădinițe" },
] as const;
export type CategoryId = (typeof categories)[number]["id"];
export const categoryLabel = (id: string) => categories.find((c) => c.id === id)?.long ?? id;
