"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import type { Project } from "@/lib/content";
import { MOTION_OK, useMotion } from "@/lib/motion";

/* Approximate centres of the localities named in the projects (public geography, not project data). */
const PLACES: Record<string, { lat: number; lng: number; group: string }> = {
  "București": { lat: 44.43, lng: 26.1, group: "bucuresti" },
  "Pipera, Ilfov": { lat: 44.51, lng: 26.13, group: "bucuresti" },
  "Voluntari, Ilfov": { lat: 44.49, lng: 26.17, group: "bucuresti" },
  "Otopeni, Ilfov": { lat: 44.55, lng: 26.07, group: "bucuresti" },
  "Cernica, Ilfov": { lat: 44.42, lng: 26.28, group: "bucuresti" },
  "Ilfov": { lat: 44.5, lng: 26.2, group: "bucuresti" },
  "Bragadiru, Ilfov": { lat: 44.37, lng: 25.98, group: "bucuresti" },
  "Tunari, Ilfov": { lat: 44.55, lng: 26.15, group: "bucuresti" },
  "Vidra, Ilfov": { lat: 44.27, lng: 26.17, group: "bucuresti" },
  "Pantelimon, Ilfov": { lat: 44.45, lng: 26.21, group: "bucuresti" },
  "Snagov, Ilfov": { lat: 44.7, lng: 26.17, group: "bucuresti" },
  "Tâncăbești, Ilfov": { lat: 44.69, lng: 26.12, group: "bucuresti" },
  "Săftica, Ilfov": { lat: 44.64, lng: 26.07, group: "bucuresti" },
  "Danubiana, Ilfov": { lat: 44.39, lng: 26.18, group: "bucuresti" },
  "Măgurele, Ilfov": { lat: 44.35, lng: 26.03, group: "bucuresti" },
  "Mamaia, Constanța": { lat: 44.25, lng: 28.62, group: "litoral" },
  "Eforie Nord, Constanța": { lat: 44.07, lng: 28.63, group: "litoral" },
  "Cluj": { lat: 46.77, lng: 23.59, group: "cluj" },
  "Sibiu": { lat: 45.8, lng: 24.15, group: "sibiu" },
  "Prejmer, Brașov": { lat: 45.72, lng: 25.77, group: "prejmer" },
  "Rânca, Gorj": { lat: 45.29, lng: 23.68, group: "ranca" },
  "Vâlcea": { lat: 45.1, lng: 24.37, group: "valcea" },
  "Voineasa, Vâlcea": { lat: 45.42, lng: 23.95, group: "voineasa" },
  "Maramureș": { lat: 47.7, lng: 24.05, group: "maramures" },
  "Băicoi, Prahova": { lat: 45.04, lng: 25.86, group: "baicoi" },
  "Vaslui": { lat: 46.64, lng: 27.73, group: "vaslui" },
  "Köln, Germania": { lat: 50.94, lng: 6.96, group: "koln" },
  "Bedburg, Germania": { lat: 51.0, lng: 6.57, group: "koln" },
  "Islanda": { lat: 64.13, lng: -21.9, group: "reykjavik" },
  "Reykjavík, Islanda": { lat: 64.13, lng: -21.9, group: "reykjavik" },
  "lângă Reykjavík, Islanda": { lat: 64.13, lng: -21.9, group: "reykjavik" },
};
const GROUP_LABEL: Record<string, string> = {
  bucuresti: "București & Ilfov", litoral: "Litoral", cluj: "Cluj", sibiu: "Sibiu", prejmer: "Prejmer", ranca: "Rânca", valcea: "Vâlcea",
  voineasa: "Voineasa", maramures: "Maramureș", baicoi: "Băicoi", vaslui: "Vaslui", koln: "Köln · Bedburg", reykjavik: "Reykjavík",
};

/* Equirectangular sheets, x scaled by cos(mid-latitude) so shapes keep their proportions. */
type Box = { lng0: number; lng1: number; lat0: number; lat1: number; vw: number };
function sheet(b: Box) {
  const k = Math.cos((((b.lat0 + b.lat1) / 2) * Math.PI) / 180);
  const vh = ((b.lat1 - b.lat0) / ((b.lng1 - b.lng0) * k)) * b.vw;
  const xy = (lat: number, lng: number) => [((lng - b.lng0) / (b.lng1 - b.lng0)) * b.vw, ((b.lat1 - lat) / (b.lat1 - b.lat0)) * vh] as const;
  return { ...b, vh, xy };
}
const EU = sheet({ lng0: -25, lng1: 31, lat0: 42, lat1: 67, vw: 420 });
const RO = sheet({ lng0: 21, lng1: 30, lat0: 43.4, lat1: 48.6, vw: 640 });
const RO_GROUPS = new Set(["bucuresti", "litoral", "cluj", "sibiu", "prejmer", "ranca", "valcea", "voineasa", "maramures", "baicoi", "vaslui"]);

export function ProjectMap({ projects }: { projects: Pick<Project, "slug" | "title" | "location">[] }) {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState<string | null>(null);
  const groups = new Map<string, { lat: number; lng: number; items: typeof projects }>();
  for (const p of projects) {
    const pl = PLACES[p.location];
    if (!pl) continue;
    const g = groups.get(pl.group) ?? { lat: 0, lng: 0, items: [] };
    g.items.push(p);
    g.lat += pl.lat;
    g.lng += pl.lng;
    groups.set(pl.group, g);
  }
  const pins = [...groups.entries()].map(([id, g]) => ({ id, label: GROUP_LABEL[id], items: g.items, lat: g.lat / g.items.length, lng: g.lng / g.items.length }));
  const roCount = pins.filter((p) => RO_GROUPS.has(p.id)).reduce((a, p) => a + p.items.length, 0);

  useMotion(
    ({ gsap }) => {
      const media = gsap.matchMedia();
      media.add(MOTION_OK, () => {
        const tl = gsap.timeline({ scrollTrigger: { trigger: root.current, start: "top 65%", once: true } });
        tl.fromTo("[data-grat]", { drawSVG: "0%" }, { drawSVG: "100%", duration: 1.2, ease: "draft", stagger: 0.015 })
          .from("[data-pin]", { y: -40, autoAlpha: 0, duration: 0.7, ease: "back.out(2)", stagger: 0.06 }, 0.5)
          .fromTo("[data-arc]", { drawSVG: "0%" }, { drawSVG: "100%", duration: 1, ease: "draft", stagger: 0.05 }, 0.9);
      });
    },
    { scope: root },
  );

  const sel =
    active === "ro-all"
      ? { label: "România", items: pins.filter((p) => RO_GROUPS.has(p.id)).flatMap((p) => p.items) }
      : pins.find((p) => p.id === active);
  return (
    <section ref={root} className="relative bg-paper py-28 md:py-36" aria-labelledby="map-title">
      <div className="mx-auto max-w-[110rem] px-[var(--gutter)]">
        <div className="flex items-center gap-4 text-ink-soft">
          <span className="axis">07</span>
          <span className="label">Dincolo de granițe</span>
          <span className="h-px flex-1 bg-[var(--line-soft)]" />
        </div>
        <div className="mt-8 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 id="map-title" data-split className="font-display t-1 max-w-[11ch]">
              Din București până în <em className="serif-i text-accent">Islanda.</em>
            </h2>
            <p data-reveal className="lead mt-6 text-ink-soft">
              Proiecte în {pins.length} zone din România, la Köln și Bedburg, în Germania, și lângă Reykjavík, în Islanda. Alege un punct de pe planșă.
            </p>
            <div className="mt-8 min-h-48 border-t border-[var(--line-soft)] pt-5" aria-live="polite">
              {sel ? (
                <>
                  <p className="label text-ink-soft">{sel.label}</p>
                  <ul className="mt-3 grid gap-1.5">
                    {sel.items.map((p) => (
                      <li key={p.slug}>
                        <Link href={`/proiecte/${p.slug}`} className="link-line font-medium">
                          {p.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </>
              ) : (
                <p className="text-ink-soft">Selectează o zonă pentru a vedea proiectele.</p>
              )}
            </div>
          </div>
          <div className="relative lg:col-span-8">
            <div className="grid gap-3 md:grid-cols-[0.62fr_1fr]">
              <Sheet box={EU} title="Europa · 1:25 000 000" pins={pins.filter((p) => !RO_GROUPS.has(p.id)).concat([{ id: "bucuresti-eu", label: "România", items: [], lat: 45.9, lng: 25 }])} home={[44.4239, 26.1305]} step={[10, 5]} active={active} onPick={setActive} roCount={roCount} labels={[["ISLANDA", 65.6, -23], ["GERMANIA", 53.2, 3], ["ROMÂNIA", 47.4, 21.5]]} />
              <Sheet box={RO} title="România · 1:5 000 000" pins={pins.filter((p) => RO_GROUPS.has(p.id))} home={[44.4239, 26.1305]} step={[2, 1]} active={active} onPick={setActive} />
            </div>
            <p className="font-mono mt-3 text-[0.7rem] tracking-[0.08em] text-ink-soft uppercase">Proiecție echirectangulară · punctele marchează localitatea, nu amplasamentul exact</p>
          </div>
        </div>
      </div>
    </section>
  );
}

type Pin = { id: string; label: string; items: { slug: string }[]; lat: number; lng: number };
function Sheet({
  box,
  title,
  pins,
  home,
  step,
  active,
  onPick,
  roCount,
  labels = [],
}: {
  box: ReturnType<typeof sheet>;
  title: string;
  pins: Pin[];
  home: [number, number];
  step: [number, number];
  active: string | null;
  onPick: (id: string) => void;
  roCount?: number;
  labels?: [string, number, number][];
}) {
  const h = box.xy(home[0], home[1]);
  const lngs: number[] = [];
  for (let l = Math.ceil(box.lng0 / step[0]) * step[0]; l <= box.lng1; l += step[0]) lngs.push(l);
  const lats: number[] = [];
  for (let l = Math.ceil(box.lat0 / step[1]) * step[1]; l <= box.lat1; l += step[1]) lats.push(l);
  return (
    <figure className="border border-[var(--line-soft)] bg-paper-2/40">
      <svg viewBox={`0 0 ${box.vw} ${box.vh.toFixed(0)}`} className="block h-auto w-full overflow-visible" role="group" aria-label={title}>
        <g stroke="var(--line-soft)" strokeWidth={0.8} fill="none">
          {lngs.map((l) => (
            <path key={`v${l}`} data-grat d={`M${box.xy(0, l)[0]} 0V${box.vh}`} />
          ))}
          {lats.map((l) => (
            <path key={`h${l}`} data-grat d={`M0 ${box.xy(l, 0)[1]}H${box.vw}`} />
          ))}
        </g>
        <g className="font-mono" fill="var(--ink-soft)" fontSize={9} letterSpacing={0.6}>
          {lats.map((l) => (
            <text key={l} x={4} y={box.xy(l, 0)[1] - 4}>
              {l}° N
            </text>
          ))}
          {lngs.map((l) => (
            <text key={l} x={box.xy(0, l)[0] + 3} y={box.vh - 5}>
              {Math.abs(l)}° {l < 0 ? "V" : "E"}
            </text>
          ))}
        </g>
        <g className="font-display" fill="var(--ink)" fillOpacity={0.13} fontSize={22} fontWeight={600} letterSpacing={3}>
          {labels.map(([t, lat, lng]) => (
            <text key={t} x={box.xy(lat, lng)[0]} y={box.xy(lat, lng)[1]}>
              {t}
            </text>
          ))}
        </g>
        <g fill="none" stroke="var(--accent)" strokeWidth={1.1}>
          {pins
            .filter((p) => p.id !== "bucuresti" && p.id !== "bucuresti-eu")
            .map((p) => {
              const q = box.xy(p.lat, p.lng);
              const mx = (q[0] + h[0]) / 2;
              const my = Math.min(q[1], h[1]) - Math.hypot(q[0] - h[0], q[1] - h[1]) * 0.25;
              return <path key={p.id} data-arc d={`M${h[0]} ${h[1]}Q${mx} ${my} ${q[0]} ${q[1]}`} />;
            })}
        </g>
        {pins.map((p) => {
          const [x, y] = box.xy(p.lat, p.lng);
          const isRo = p.id === "bucuresti-eu";
          const n = isRo ? roCount ?? 0 : p.items.length;
          const id = isRo ? "ro-all" : p.id;
          return (
            <g key={p.id} data-pin transform={`translate(${x} ${y})`}>
              <a
                href="#"
                role="button"
                aria-pressed={active === id}
                aria-label={`${p.label}: ${n} ${n === 1 ? "proiect" : "proiecte"}`}
                onClick={(e) => {
                  e.preventDefault();
                  onPick(id);
                }}
                data-no-sheet
                className="cursor-pointer outline-none [&:focus-visible_circle:last-of-type]:stroke-accent"
              >
                <circle r={16} fill="transparent" />
                <circle r={p.id.startsWith("bucuresti") ? 6.5 : 4.5} fill={active === id ? "var(--accent)" : "var(--ink)"} stroke="var(--paper)" strokeWidth={1.5} />
                <text className="font-mono" x={9} y={-7} fontSize={9.5} fill="var(--ink)">
                  {p.label}
                  {n > 1 ? ` ×${n}` : ""}
                </text>
              </a>
            </g>
          );
        })}
      </svg>
      <figcaption className="label border-t border-[var(--line-soft)] px-3 py-2 text-ink-soft">{title}</figcaption>
    </figure>
  );
}
