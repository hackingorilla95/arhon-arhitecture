import type { Metadata } from "next";
import { LegalPage } from "@/components/ui/legal";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Politica de confidențialitate", alternates: { canonical: "/confidentialitate" } };

const body = `
## Cine prelucrează datele

Operatorul datelor este ${site.legalName ?? "[DE COMPLETAT] — denumirea juridică"}, CUI ${site.cui ?? "[DE COMPLETAT]"}, cu sediul în ${site.address.street}, ${site.address.district}, ${site.address.city}. Ne poți scrie la [${site.email}](mailto:${site.email}) sau ne poți suna la ${site.phone}.

## Ce date colectăm

Doar datele pe care ni le trimiți tu prin formularul de contact, telefonic, pe e-mail sau WhatsApp: nume, telefon, e-mail, localitate, tipul proiectului și mesajul.

## De ce

Ca să-ți răspundem și, dacă decizi să lucrăm împreună, ca să pregătim oferta și contractul. Temeiul legal este consimțământul tău (formularul) și demersurile pentru încheierea unui contract (art. 6 alin. (1) lit. a) și b) din GDPR).

## Cât timp

Mesajele la care nu urmează un contract se șterg după [DE COMPLETAT] luni. Datele din contracte se păstrează cât cere legislația financiar-contabilă.

## Cui le dăm

Nu vindem și nu cedăm datele. Le pot vedea doar furnizorii care ne ajută tehnic (găzduirea site-ului, serviciul de e-mail: [DE COMPLETAT]), pe bază de contract.

## Drepturile tale

Acces, rectificare, ștergere, restricționare, portabilitate, opoziție și retragerea consimțământului, oricând, scriindu-ne la adresa de mai sus. Poți depune plângere la Autoritatea Națională de Supraveghere a Prelucrării Datelor cu Caracter Personal (ANSPDCP).
`;

export default function Page() {
  return (
    <LegalPage
      path="/confidentialitate"
      name="Confidențialitate"
      title={
        <>
          Datele tale, <em className="text-accent">pe scurt.</em>
        </>
      }
      body={body}
    />
  );
}
