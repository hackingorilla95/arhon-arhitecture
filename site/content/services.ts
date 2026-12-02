/*
 * Service pages, rewritten from /consultanta/, /etape-proiectare/ and /executie/
 * (originals in ../scrape/pages/*.md). Diacritics fixed, voice tightened, facts unchanged.
 */
import type { DisciplineCode } from "@/lib/disciplines";

export type ServiceSection = { title: string; items: { t: string; d?: string; sub?: string[] }[] };
export type Service = {
  slug: "consultanta" | "proiectare" | "executie";
  axis: "A" | "B" | "C";
  name: string;
  em: string;
  oldUrl: string;
  description: string;
  lead: string;
  sections: ServiceSection[];
  closing: string;
  /** Studio disciplines this service puts on the project, and one line on how they work together. */
  team: { codes: DisciplineCode[]; lead: string; extra?: { name: string; line: string } };
};

export const services: Service[] = [
  {
    slug: "consultanta",
    axis: "A",
    name: "Consultanță",
    em: "pe tot drumul.",
    oldUrl: "/consultanta/",
    team: { codes: ["A", "U", "I", "D", "M"], lead: "Arhitectul, urbanistul și specialistul în instalații citesc terenul și investiția împreună, înainte de primul desen." },
    description: "Consultanță în arhitectură și proiectare: analiza terenului și a investiției, fezabilitate, evaluare urbanistică, materiale, eficiență energetică, asistență în execuție și după.",
    lead: "Consultanța pune studioul întreg pe decizia ta: arhitect, urbanist, specialist în instalații și designer, de la primul teren vizitat până după predarea la cheie. Consultanța noastră acoperă toate fazele proiectului, până după predarea la cheie — inclusiv când spațiile sunt destinate vânzării. Analizăm zona, evaluăm terenul și investiția, urmărim execuția, identificăm oportunități de investiție și te punem în legătură cu specialiști din domeniu.",
    sections: [
      {
        title: "Consultanță inițială și evaluare",
        items: [
          { t: "Analiza nevoilor și dorințelor", d: "Discutăm cerințele funcționale, estetice și de buget." },
          { t: "Studiu de fezabilitate", d: "Evaluăm terenul sau clădirea existentă și ce este posibil din punct de vedere legal, tehnic și economic." },
          { t: "Evaluare urbanistică", d: "Verificăm reglementările și restricțiile locale: utilizarea terenului, înălțimea clădirilor, retragerile." },
        ],
      },
      {
        title: "Proiectare arhitecturală",
        items: [
          { t: "Conceptul", d: "Schițe și modele 3D cu ideea generală: aspect, distribuția spațiului, funcțiuni." },
          { t: "Proiectul tehnic detaliat", d: "După aprobarea conceptului, desene tehnice și specificații pentru structură, instalații, finisaje." },
          { t: "Documentația pentru autorizații", d: "Documentele pentru avize și autorizația de construire, inclusiv calcule structurale și studii de mediu." },
        ],
      },
      {
        title: "Materiale și soluții tehnice",
        items: [
          { t: "Selecția materialelor", d: "Pentru durabilitate, estetică și sustenabilitate." },
          { t: "Soluții tehnologice", d: "Eficiente energetic sau ecologice: încălzire și răcire, iluminat natural, automatizări inteligente." },
        ],
      },
      {
        title: "Asistență în execuție și management de proiect",
        items: [
          { t: "Coordonarea echipelor", d: "Lucrăm cu ingineri, designeri de interior și alți specialiști ca toate elementele să se potrivească." },
          { t: "Monitorizarea șantierului", d: "Supraveghem respectarea proiectului și calitatea execuției și intervenim la probleme tehnice." },
          { t: "Gestionarea bugetului", d: "Urmărim costurile și căutăm optimizări fără a compromite calitatea." },
        ],
      },
      {
        title: "Design interior și amenajări",
        items: [
          { t: "Amenajare interioară", d: "Mobilier, materiale decorative, iluminat, culori." },
          { t: "Ergonomie", d: "Spații confortabile și funcționale, adaptate nevoilor tale." },
        ],
      },
      {
        title: "Design sustenabil și eficiență energetică",
        items: [
          { t: "Design ecologic", d: "Materiale reciclabile sau ecologice și consum redus de energie." },
          { t: "Eficiență energetică", d: "Izolație, orientarea clădirii, surse regenerabile — panouri solare, sisteme geotermale." },
        ],
      },
      {
        title: "Asistență după proiect",
        items: [
          { t: "Evaluare după construcție", d: "Verificăm că tot ce s-a proiectat funcționează conform planului." },
          { t: "Întreținere", d: "Sfaturi pentru mentenanță și îmbunătățiri ulterioare." },
        ],
      },
    ],
    closing: "O clădire este o investiție majoră și o responsabilitate mare. Consultanța transformă viziunea ta într-o realitate funcțională, estetică și durabilă — cu toate specialitățile studioului alături de tine, nu doar un arhitect.",
  },
  {
    slug: "proiectare",
    axis: "B",
    name: "Proiectare",
    em: "integrată.",
    oldUrl: "/etape-proiectare/",
    team: { codes: ["A", "S", "I", "U", "D", "M"], lead: "Toate cele șase discipline, pe aceeași planșă: arhitectura, structura și instalațiile se proiectează împreună, nu se predau de la un birou la altul." },
    description: "Proiectare integrată de arhitectură, structură și instalații: schiță, DTAC, autorizație, PTh, DDE, aviz ISU, coordonare BIM, asistență tehnică, recepție și as-built.",
    lead: "Proiectarea este un proces complex: arhitecți, ingineri structuriști, ingineri de instalații și consultanți transformă o idee într-o clădire realizabilă, conform legislației. La Arhon toți lucrează în același studio: arhitectură, structură, instalații, urbanism și design interior, sub coordonare BIM și un singur manager de proiect.",
    sections: [
      {
        title: "Etapele proiectării",
        items: [
          { t: "Etapa 1 · Schițarea", d: "Studiem condițiile de pe teren și definitivăm conceptul împreună cu tine, ținând cont de parametrii urbanistici, estetici, funcționali și de buget. Primele două modificări sunt gratuite, dacă proiectul nu se schimbă cu mai mult de 30 %; modificările ulterioare se fac contra cost.", sub: ["Timp estimativ: 1–2 săptămâni"] },
          { t: "Etapa 2 · Dezvoltarea", d: "Pe baza schițelor aprobate detaliem planurile, secțiunile și fațadele, materialele, finisajele, dotările și amenajarea terenului. Este momentul să ceri un preț estimativ unei firme de construcții. După acordul tău scris, proiectul merge la inginerii de structură și instalații, cu care comunicăm permanent. Putem realiza și studiile cerute prin certificatul de urbanism.", sub: ["Timp: în funcție de complexitate"] },
          { t: "Etapa 3 · Autorizația de construire", d: "Pregătim documentația pentru avize și documentația pe specialități pentru autorizație. Proiectul tehnic și detaliile de execuție au un cost separat față de DTAC.", sub: ["Timp: în funcție de complexitate"] },
          { t: "Etapa 4 · Construcția", d: "Ne asigurăm că se respectă proiectul autorizat și exigențele tale. Consultațiile și vizitele pe șantier, precum și eventualele dispoziții de șantier, presupun costuri suplimentare. La final întocmim dosarul de recepție." },
        ],
      },
      {
        title: "Ce cuprinde proiectarea",
        items: [
          { t: "Identificarea necesităților", d: "Tipul clădirii, dimensiuni, buget, destinație." },
          { t: "Analiza sitului și a contextului urbanistic", d: "Teren, accesibilitate, climat, reglementări locale." },
          { t: "Certificatul de urbanism", d: "Ce se poate construi: înălțime maximă, retrageri, densitate, utilizare." },
          { t: "Studiu de fezabilitate", d: "Fezabilitatea tehnică și economică, cu variante alternative." },
          { t: "Soluția arhitecturală", d: "Schițe și modele preliminare, studiul volumetric și funcțional, prezentarea alternativelor." },
          {
            t: "Documentația pentru autorizare — D.T.A.C., D.T.O.E., D.T.A.D.",
            d: "Împreună cu inginerii de structură și instalații:",
            sub: [
              "Arhitectură — planurile cotate ale tuturor nivelurilor, planurile acoperișurilor, secțiuni caracteristice, toate fațadele, desfășurarea stradală când e cazul, planul de organizare de șantier.",
              "Structură — planul și detaliile fundațiilor; pentru clădiri cu mai multe subsoluri și cel puțin 10 niveluri, proiect de structură complet.",
              "Instalații — schemele funcționale ale instalațiilor proiectate.",
            ],
          },
          { t: "Proiectul tehnic de execuție (PTh)", d: "Soluțiile tehnice și economice, baza execuției lucrărilor autorizate." },
          { t: "Detaliile de execuție (DDE)", d: "Instrucțiunile și detaliile pentru realizarea corectă a lucrărilor." },
          { t: "Aviz ISU", d: "Documentația pentru avizul Inspectoratului pentru Situații de Urgență." },
          { t: "Avize și acorduri", d: "Documentațiile pentru toate avizele cerute." },
          { t: "Coordonare BIM", d: "Pentru a eficientiza timpul și costul proiectării și al execuției." },
          { t: "Project management" },
          { t: "Verificarea de către verificatori atestați", d: "Structura și securitatea la incendiu, conform legislației românești." },
          { t: "Asistență tehnică în execuție", d: "Supravegherea execuției, revizii ale proiectului, controlul calității." },
          { t: "Recepția și documentația as-built", d: "Participăm la recepția la terminarea lucrărilor și predăm documentația clădirii așa cum a fost construită." },
          { t: "Design interior" },
        ],
      },
    ],
    closing: "De la concept la detaliu: studii de fezabilitate, autorizații de construire, proiect tehnic și detalii de execuție. La final livrăm și proiectul „as-built”, o documentație completă și conformă.",
  },
  {
    slug: "executie",
    axis: "C",
    name: "Execuție",
    em: "până la chei.",
    oldUrl: "/executie/",
    team: { codes: ["A", "S", "I", "M"], lead: "Managerul de proiect ține conceptul pe șantier; arhitectul și inginerii care l-au desenat răspund la fiecare întrebare a constructorului.", extra: { name: "Constructori parteneri", line: "Firme calificate, peste 10 ani în construcții civile și industriale." } },
    description: "Execuție prin firme de construcții partenere cu peste 10 ani de experiență, în construcții civile și industriale, cu manager de proiect dedicat.",
    lead: "Arhon colaborează cu firme de construcții calificate, cu peste 10 ani de experiență, specializate în construcții civile și industriale. Proiectare și execuție împreună: fiecare proiect primește un manager care păstrează conceptul agreat până la punerea lui în operă.",
    sections: [
      {
        title: "De la analiză la construcție",
        items: [
          { t: "Analiză și cercetare", d: "Pornim de la o analiză aprofundată a obiectivului propus." },
          { t: "Proiectare completă", d: "Arhitectură, structură, instalații — toate specialitățile." },
          { t: "Construcție", d: "Gestionăm procesul complex de construcție pentru proiecte variate, civile și industriale." },
        ],
      },
    ],
    closing: "Un singur interlocutor de la prima schiță până la recepție — iar în spatele lui, studioul care a desenat proiectul. Conceptul ajunge pe șantier așa cum l-ai aprobat.",
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
