import type { Phase } from "@/components/home/timeline";

/* The full design-phase walk-through (from /etape-proiectare/), shown on /servicii/proiectare. */
export const PHASES: Phase[] = [
  { code: "CU", name: "Certificatul de urbanism", text: "Aflăm ce se poate construi pe teren: înălțime maximă, retrageri, densitate, utilizare și ce avize cere autorizarea. Pornim de aici orice proiect.", meta: "Documentație CU · 100 €", frame: 0 },
  { code: "DTAC", name: "Documentația pentru autorizare", text: "Schițăm împreună cu tine (1–2 săptămâni, primele două modificări gratuite), apoi dezvoltăm planurile, secțiunile și fațadele pe toate specialitățile: arhitectură, structură, instalații.", meta: "Pachet DTAC · de la 19 €/m²", frame: 0 },
  { code: "AC", name: "Autorizația de construire", text: "Pregătim avizele și acordurile, inclusiv avizul ISU când e cerut, trecem proiectul prin verificatori atestați și depunem cererea. Autorizația se emite în termen de 30 de zile de la depunere.", frame: 1 },
  { code: "PTh", name: "Proiectul tehnic", text: "Soluțiile tehnice și economice după care se construiește: structură, instalații, finisaje, liste de cantități, tablouri de tâmplărie. E momentul potrivit pentru ofertele constructorilor.", meta: "Pachet PTh · de la 24 €/m²", frame: 1 },
  { code: "DDE", name: "Detaliile de execuție", text: "Desenăm execuția la scară mare — 1:2 până la 1:25: dimensiuni, materiale, prinderi, cote. Așa se construiește exact ce s-a proiectat.", meta: "Pachet DDE · de la 26 €/m²", frame: 1 },
  { code: "EXE", name: "Execuția", text: "Construim prin firme partenere, cu un manager pe proiect. Suntem pe șantier cu asistență tehnică și, dacă e nevoie, dispoziții de șantier.", frame: 2 },
  { code: "REC", name: "Recepția", text: "Participăm la recepția la terminarea lucrărilor și predăm documentația as-built — clădirea așa cum a fost construită.", frame: 3 },
];
