import Link from "next/link";
import { Icon, type IconName } from "@/components/brand/icons";
import { Picture } from "@/components/ui/picture";
import type { Img } from "@/lib/content";

/* Isometric helpers for the wall panel: x along the wall, z up. */
const C30 = Math.cos(Math.PI / 6);
const S30 = 0.5;
const iso = (x: number, z: number, depth = 0) => [x * C30 - depth * C30 + 40, 300 - x * S30 - z - depth * S30] as const;
const poly = (pts: (readonly [number, number])[]) => pts.map((p, i) => `${i ? "L" : "M"}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join("") + "Z";
const PW = 260;
const PH = 300;
const face = (d: number) => poly([iso(0, 0, d), iso(PW, 0, d), iso(PW, PH, d), iso(0, PH, d)]);
const edge = (d: number, t: number) => poly([iso(0, PH, d), iso(PW, PH, d), iso(PW, PH, d + t), iso(0, PH, d + t)]);

/* Layers named in the firm's own texts (Despre noi, Casa Rânca, projects): nothing added. */
const LAYERS: { id: string; label: string; note: string; draw: (d: number) => React.ReactNode }[] = [
  {
    id: "lemn",
    label: "Finisaj exterior — lemn natural",
    note: "riflaje din lemn, ca la Rânca și Pipera",
    draw: (d) => (
      <>
        <path d={face(d)} fill="#c9a27a" fillOpacity={0.25} />
        {Array.from({ length: 13 }, (_, i) => {
          const x = 10 + i * 20;
          const a = iso(x, 0, d);
          const b = iso(x, PH, d);
          return <path key={i} d={`M${a[0]} ${a[1]}L${b[0]} ${b[1]}`} />;
        })}
      </>
    ),
  },
  {
    id: "osb",
    label: "Placă OSB",
    note: "rigidizează și închide structura",
    draw: (d) => (
      <>
        <path d={face(d)} fill="var(--paper-3)" fillOpacity={0.6} />
        {Array.from({ length: 22 }, (_, i) => {
          const p = iso(20 + ((i * 53) % 230), 20 + ((i * 97) % 260), d);
          return <path key={i} d={`M${p[0]} ${p[1]}l9 -3`} strokeWidth={1} />;
        })}
      </>
    ),
  },
  {
    id: "vata",
    label: "Vată bazaltică / minerală",
    note: "izolația recomandată pentru pereții exteriori",
    draw: (d) => {
      const pts: string[] = [];
      for (let i = 0; i <= 12; i++) {
        const p = iso(i % 2 ? 4 : PW - 4, (i * PH) / 12, d);
        pts.push(`${i ? "L" : "M"}${p[0].toFixed(1)} ${p[1].toFixed(1)}`);
      }
      return (
        <>
          <path d={face(d)} fill="#e3d9b8" fillOpacity={0.45} />
          <path d={pts.join("")} />
        </>
      );
    },
  },
  {
    id: "otel",
    label: "Structură metalică ușoară",
    note: "oțel reciclabil până la 100 %",
    draw: (d) => (
      <>
        {[0, 65, 130, 195, 260].map((x) => {
          const a = iso(x, 0, d);
          const b = iso(x, PH, d);
          return <path key={x} d={`M${a[0]} ${a[1]}L${b[0]} ${b[1]}`} stroke="var(--steel)" strokeWidth={4} />;
        })}
        {[0, PH].map((z) => {
          const a = iso(0, z, d);
          const b = iso(PW, z, d);
          return <path key={z} d={`M${a[0]} ${a[1]}L${b[0]} ${b[1]}`} stroke="var(--steel)" strokeWidth={4} />;
        })}
        <path d={`M${iso(0, 0, d).join(" ")}L${iso(130, PH, d).join(" ")}`} stroke="var(--steel)" strokeWidth={2.5} />
      </>
    ),
  },
];

const SYSTEMS: { icon: IconName; title: string; text: string }[] = [
  { icon: "hrv", title: "Ventilație HRV", text: "Aer proaspăt cu recuperarea căldurii din aerul evacuat." },
  { icon: "pompa", title: "Pompe de căldură", text: "Încălzire eficientă, fără ardere pe amplasament." },
  { icon: "geotermal", title: "Energie geotermală", text: "Acolo unde a fost posibil, pentru apă caldă și căldură." },
  { icon: "solar", title: "Panouri solare", text: "Surse alternative de energie, recomandate constant." },
  { icon: "apa", title: "Ape pluviale", text: "Colectare și reutilizare, de exemplu pentru udarea grădinii." },
  { icon: "izolatie", title: "Izolație minerală", text: "Vată minerală sau bazaltică pentru pereții exteriori." },
];

export function Sustainability({ photos, steelCount }: { photos: Img[]; steelCount: number }) {
  return (
    <section className="ground-graphite on-graphite relative overflow-hidden py-28 md:py-40" aria-labelledby="sust-title">
      <div className="grid-dark absolute inset-0" />
      <div className="relative mx-auto max-w-[110rem] px-[var(--gutter)]">
        <div className="flex items-center gap-4 text-fog-soft">
          <span className="axis">05</span>
          <span className="label">Sustenabilitate & tehnologie</span>
          <span className="h-px flex-1 bg-[var(--line-dark)]" />
        </div>

        <div className="mt-10 grid gap-16 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <h2 id="sust-title" data-split className="font-display t-1 max-w-[12ch]">
              Structură ușoară, <em className="serif-i text-accent-light">consum mic.</em>
            </h2>
            <blockquote data-reveal className="mt-8 border-l border-accent-light pl-6 text-[1.15rem] leading-relaxed text-fog">
              „Am fost printre primii care au integrat structura metalică ușoară în proiectele noastre. Oțelul, unul dintre cele mai reciclate materiale, permite o reciclare de până la 100%.”
            </blockquote>
            <p data-reveal className="mt-6 max-w-[48ch] text-fog-soft">
              {steelCount} dintre proiectele din portofoliu sunt pe structură metalică — case, blocuri în Islanda, hale. „Structura metalică permite execuție rapidă, costuri controlate” — din proiectul halelor de la Otopeni.
            </p>
            <Link href="/sustenabilitate" className="btn mt-8 border-fog text-fog">
              Povestea structurii metalice <span className="arrow">→</span>
            </Link>
          </div>

          <div className="relative grid gap-8 md:grid-cols-[1fr_14rem] md:items-center lg:col-span-7" data-explode>
            <div className="relative mx-auto aspect-[1.05] w-full max-w-[30rem]">
              {LAYERS.map((l, i) => (
                <svg
                  key={l.id}
                  data-layer
                  viewBox="-60 -40 380 400"
                  className="absolute inset-0 h-full w-full overflow-visible"
                  fill="none"
                  stroke="var(--fog)"
                  strokeWidth={1.4}
                  style={{ zIndex: LAYERS.length - i }}
                  aria-hidden="true"
                >
                  <g transform={`translate(${(LAYERS.length - 1 - i) * 12} ${(LAYERS.length - 1 - i) * 7})`}>
                    {l.draw(0)}
                    <path d={face(0)} />
                    <path d={edge(0, 14)} fill="var(--graphite-2)" />
                  </g>
                </svg>
              ))}
            </div>
            <ol className="grid gap-5">
              {LAYERS.map((l, i) => (
                <li key={l.id} data-layer-label className="border-t border-[var(--line-dark)] pt-3">
                  <span className="font-mono text-[0.7rem] text-accent-light">0{i + 1}</span>
                  <span className="block text-[0.98rem] font-semibold text-fog">{l.label}</span>
                  <span className="block text-[0.85rem] text-fog-soft">{l.note}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <ul className="mt-24 grid border-t border-l border-[var(--line-dark)] sm:grid-cols-2 lg:grid-cols-3" data-reveal-group>
          {SYSTEMS.map((s) => (
            <li key={s.title} className="flex gap-5 border-r border-b border-[var(--line-dark)] p-6 md:p-8">
              <Icon name={s.icon} className="h-12 w-12 shrink-0 text-fog" draw />
              <div>
                <h3 className="text-[1.1rem] font-semibold text-fog">{s.title}</h3>
                <p className="mt-1.5 text-[0.95rem] leading-relaxed text-fog-soft">{s.text}</p>
              </div>
            </li>
          ))}
        </ul>

        {photos.length ? (
        <div className="mt-16 grid gap-3 sm:grid-cols-3">
          {photos.map((ph) => (
            <figure key={ph.src}>
              <Picture img={ph} sizes="(min-width:640px) 33vw, 100vw" className="aspect-[4/3] w-full" reveal crosshair />
              <figcaption className="label mt-3 text-fog-soft">{ph.alt}</figcaption>
            </figure>
          ))}
        </div>
        ) : null}
      </div>
    </section>
  );
}
