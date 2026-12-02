import type { Metadata } from "next";
import { LegalPage } from "@/components/ui/legal";
import { CookieReset } from "@/components/ui/cookie-reset";

export const metadata: Metadata = { title: "Politica de cookies", alternates: { canonical: "/cookies" } };

const body = `
## Ce folosim acum

Site-ul folosește doar stocare locală strict necesară: îți ține minte alegerea din bannerul de cookies (cheia \`arhon-consent-v1\`). Nu folosim, în acest moment, cookie-uri de analiză sau de marketing.

## Conținut terț

Harta Google de pe pagina de contact se încarcă doar după ce apeși „Afișează harta”; atunci Google poate seta propriile cookie-uri. Linkurile spre WhatsApp, Google Maps sau OpenStreetMap te duc pe site-urile acelor servicii.

## Dacă adăugăm analiză

Instrumentele de analiză (de exemplu Google Analytics) vor porni doar dacă alegi „Accept” în banner. Lista lor: [DE COMPLETAT].

## Schimbă-ți alegerea
`;

export default function Page() {
  return (
    <>
      <LegalPage
        path="/cookies"
        name="Cookies"
        title={
          <>
            Cookies, <em className="text-accent">fără surprize.</em>
          </>
        }
        body={body}
      />
      <div className="-mt-20 bg-paper pb-28">
        <div className="mx-auto max-w-[110rem] px-[var(--gutter)] lg:pl-[calc((100%-2*var(--gutter))/12*3+var(--gutter))]">
          <CookieReset />
        </div>
      </div>
    </>
  );
}
