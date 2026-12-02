"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import pricing from "@/content/pricing.json";
import { loadMotion, MOTION_OK } from "@/lib/motion";

const eur = new Intl.NumberFormat("ro-RO", { style: "currency", currency: "EUR", maximumFractionDigits: 0 });
type Pkg = "DTAC" | "PTh" | "DDE";
const HOUSE = Object.fromEntries(pricing.houses.packages.map((p) => [p.id, p])) as Record<Pkg, (typeof pricing.houses.packages)[number]>;
const MIN = pricing.houses.minimumProject.amount;

/** Number that counts to its new value (ro-RO, EUR). */
function Counter({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const shown = useRef(value);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!window.matchMedia(MOTION_OK).matches) {
      el.textContent = eur.format(value);
      shown.current = value;
      return;
    }
    let dead = false;
    let kill = () => {};
    loadMotion().then(({ gsap }) => {
      if (dead) return;
      const s = { v: shown.current };
      const t = gsap.to(s, {
        v: value,
        duration: 0.7,
        ease: "power3.out",
        onUpdate: () => {
          el.textContent = eur.format(Math.round(s.v));
          shown.current = s.v;
        },
      });
      kill = () => void t.kill();
    });
    return () => {
      dead = true;
      kill();
    };
  }, [value]);
  return <span ref={ref}>{eur.format(value)}</span>;
}

export function Estimator() {
  const id = useId();
  const [type, setType] = useState<"casa" | "hala">("casa");
  const [pkg, setPkg] = useState<Pkg>("PTh");
  const [m2, setM2] = useState(150);
  const [docs, setDocs] = useState<string[]>(["CU"]);
  const range = type === "casa" ? { min: 40, max: 600, step: 5 } : { min: 200, max: 5000, step: 50 };
  const area = Math.min(Math.max(m2, range.min), range.max);
  const rate = type === "casa" ? HOUSE[pkg].from : pricing.halls.from;
  const base = rate * area;
  const project = type === "casa" ? Math.max(MIN, base) : base;
  const docsTotal = pricing.documents.filter((d) => docs.includes(d.id)).reduce((a, d) => a + d.price, 0);
  const total = project + docsTotal;

  const switchType = (t: "casa" | "hala") => {
    setType(t);
    setM2(t === "casa" ? 150 : 1000);
  };

  return (
    <div className="grid gap-0 border border-[var(--line-soft)] bg-paper lg:grid-cols-[1.2fr_1fr]">
      <form className="grid gap-8 p-6 md:p-10" onSubmit={(e) => e.preventDefault()} aria-label="Estimator preț proiect">
        <fieldset>
          <legend className="label text-ink-soft">01 · Tip proiect</legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {(
              [
                ["casa", "Casă"],
                ["hala", "Hală"],
              ] as const
            ).map(([v, l]) => (
              <label key={v} className={`flex min-h-11 cursor-pointer items-center border px-5 font-medium transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-accent ${type === v ? "border-accent bg-accent text-paper" : "border-[var(--line-soft)] hover:border-ink"}`}>
                <input type="radio" name={`${id}-type`} value={v} checked={type === v} onChange={() => switchType(v)} className="sr-only" />
                {l}
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset disabled={type === "hala"}>
          <legend className="label text-ink-soft">02 · Pachet {type === "hala" ? "(la hale: DTAC)" : ""}</legend>
          <div className="mt-3 grid grid-cols-3 gap-2">
            {(["DTAC", "PTh", "DDE"] as Pkg[]).map((p) => {
              const active = type === "casa" ? pkg === p : p === "DTAC";
              return (
                <label key={p} className={`flex min-h-14 cursor-pointer flex-col justify-center border px-4 py-2 transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-accent ${active ? "border-accent bg-accent text-paper" : "border-[var(--line-soft)] hover:border-ink"} ${type === "hala" && p !== "DTAC" ? "opacity-35" : ""}`}>
                  <input type="radio" name={`${id}-pkg`} value={p} checked={active} onChange={() => setPkg(p)} className="sr-only" />
                  <span className="font-mono text-[1rem] font-medium">{p}</span>
                  <span className="text-[0.75rem]">{type === "casa" ? `${HOUSE[p].from} €/m²` : p === "DTAC" ? `${pricing.halls.from} €/m²` : "—"}</span>
                </label>
              );
            })}
          </div>
        </fieldset>

        <div>
          <label htmlFor={`${id}-m2`} className="label flex items-baseline justify-between text-ink-soft">
            <span>03 · Suprafață</span>
            <span className="font-mono text-[1.4rem] tracking-tight text-ink normal-case">
              {new Intl.NumberFormat("ro-RO").format(area)} m²
            </span>
          </label>
          <input
            id={`${id}-m2`}
            type="range"
            min={range.min}
            max={range.max}
            step={range.step}
            value={area}
            onChange={(e) => setM2(Number(e.target.value))}
            className="mt-4 h-11 w-full cursor-pointer accent-[var(--accent)]"
          />
          <div className="font-mono flex justify-between text-[0.7rem] text-ink-soft">
            <span>{range.min} m²</span>
            <span>{new Intl.NumberFormat("ro-RO").format(range.max)} m²</span>
          </div>
        </div>

        <fieldset>
          <legend className="label text-ink-soft">04 · Documente suplimentare (opțional)</legend>
          <ul className="mt-3 grid gap-1">
            {pricing.documents.map((d) => (
              <li key={d.id}>
                <label className="flex min-h-11 cursor-pointer items-center gap-3 border-b border-[var(--line-faint)] py-2">
                  <input
                    type="checkbox"
                    checked={docs.includes(d.id)}
                    onChange={(e) => setDocs((s) => (e.target.checked ? [...s, d.id] : s.filter((x) => x !== d.id)))}
                    className="h-5 w-5 accent-[var(--accent)]"
                  />
                  <span className="flex-1 text-[0.95rem]">{d.name}</span>
                  <span className="font-mono text-[0.8rem] text-ink-soft">
                    {d.type === "fix" ? "" : d.type === "interval" ? "" : `${d.type} `}
                    {d.type === "interval" ? `${d.price}–${(d as { priceMax?: number }).priceMax} €` : `${d.price} €`}
                  </span>
                </label>
              </li>
            ))}
          </ul>
        </fieldset>
      </form>

      <div className="ground-graphite on-graphite relative flex flex-col justify-between gap-10 p-6 md:p-10">
        <div className="grid-dark absolute inset-0 opacity-70" />
        <div className="relative">
          <p className="label text-fog-soft">Estimare orientativă</p>
          <p className="font-mono mt-4 text-[clamp(2.6rem,5vw,4.4rem)] leading-none tracking-tight text-fog" aria-live="polite">
            <span className="label mr-2 align-middle text-fog-soft">de la</span>
            <Counter value={total} />
          </p>
          <dl className="font-mono mt-8 grid gap-2 text-[0.85rem] text-fog-soft">
            <div className="flex justify-between gap-4 border-b border-[var(--line-dark)] pb-2">
              <dt>
                {type === "casa" ? `Proiect ${pkg}` : "Proiect hală DTAC"} · {rate} €/m² × {new Intl.NumberFormat("ro-RO").format(area)} m²
              </dt>
              <dd className="text-fog">{eur.format(base)}</dd>
            </div>
            {type === "casa" && base < MIN ? (
              <div className="flex justify-between gap-4 border-b border-[var(--line-dark)] pb-2 text-accent-light">
                <dt>Minim proiect casă (DTAC, toate specialitățile)</dt>
                <dd>{eur.format(MIN)}</dd>
              </div>
            ) : null}
            {docsTotal ? (
              <div className="flex justify-between gap-4 border-b border-[var(--line-dark)] pb-2">
                <dt>Documente ({docs.length})</dt>
                <dd className="text-fog">{eur.format(docsTotal)}</dd>
              </div>
            ) : null}
          </dl>
        </div>
        <div className="relative">
          <p className="text-[0.85rem] leading-relaxed text-fog-soft">
            Prețuri orientative, „de la”, după lista publicată de Arhon. Mențiunea TVA: [DE COMPLETAT]. Baza de calcul (suprafață construită sau desfășurată): [DE COMPLETAT]. Oferta finală se face după consultanță și, unde e cazul, vizita pe teren.
          </p>
          <Link href={`/contact?subiect=${encodeURIComponent(`Ofertă ${type === "casa" ? `casă ${pkg}` : "hală DTAC"}, ${area} m²`)}`} className="btn btn-primary mt-6">
            Cere oferta pentru acest proiect <span className="arrow">→</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
