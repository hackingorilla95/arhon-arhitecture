import type { Metadata } from "next";
import { LegalPage } from "@/components/ui/legal";

export const metadata: Metadata = { title: "Termeni și condiții", alternates: { canonical: "/termeni" } };

const body = `
## Despre site

Site-ul prezintă serviciile și proiectele Arhon Arhitectură. Imaginile proiectelor sunt randări și planșe din portofoliul biroului, cu excepția fotografiilor de șantier marcate ca atare.

## Prețuri

Prețurile afișate sunt orientative, „de la”, conform listei publicate de Arhon. Oferta finală se face după consultanță și, unde este cazul, după vizita pe teren. Mențiunea privind TVA: [DE COMPLETAT].

## Estimatorul

Estimatorul calculează un preț orientativ din prețurile pe metru pătrat și din prețurile documentelor publicate. Nu este o ofertă și nu creează obligații contractuale.

## Proprietate intelectuală

Proiectele, planșele, randările și textele aparțin Arhon Arhitectură sau beneficiarilor lor și nu pot fi reutilizate fără acord scris.

## Contact

Pentru orice întrebare despre acești termeni, scrie-ne la adresa din pagina de contact.
`;

export default function Page() {
  return (
    <LegalPage
      path="/termeni"
      name="Termeni"
      title={
        <>
          Termeni, <em className="text-accent">clar.</em>
        </>
      }
      body={body}
    />
  );
}
