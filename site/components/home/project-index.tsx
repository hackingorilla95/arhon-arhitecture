"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import type { Project } from "@/lib/content";
import { area } from "@/lib/format";
import { loadMotion, type Motion, MOTION_OK, motionNow, useMotion } from "@/lib/motion";
import { categories, categoryLabel } from "@/lib/site";

type Item = Pick<Project, "slug" | "title" | "location" | "category" | "data" | "cover">;

/**
 * The full project index as a typographic list. Category filter re-lays the
 * rows with GSAP Flip. Desktop: the cover follows the cursor (quickTo) and the
 * row's rule extends; phones: thumbnails sit inline. The filter is mirrored in
 * ?categorie= so old category URLs (301) land on the right view.
 */
export function ProjectIndex({ items, syncUrl = false }: { items: Item[]; syncUrl?: boolean }) {
  const root = useRef<HTMLDivElement>(null);
  const preview = useRef<HTMLDivElement>(null);
  const [filter, setFilter] = useState<string>("toate");
  const [hover, setHover] = useState<Item | null>(null);
  const flipState = useRef<ReturnType<Motion["Flip"]["getState"]> | null>(null);

  useEffect(() => {
    if (!syncUrl) return;
    const c = new URLSearchParams(window.location.search).get("categorie");
    if (c && categories.some((x) => x.id === c)) setFilter(c);
  }, [syncUrl]);

  const counts = useMemo(() => Object.fromEntries(categories.map((c) => [c.id, items.filter((i) => i.category === c.id).length])), [items]);
  const visible = (i: Item) => filter === "toate" || i.category === filter;

  const choose = (id: string) => {
    if (id === filter) return;
    const m = motionNow();
    if (m && root.current && window.matchMedia(MOTION_OK).matches) flipState.current = m.Flip.getState(root.current.querySelectorAll("[data-row]"));
    setFilter(id);
    if (syncUrl) {
      const url = new URL(window.location.href);
      if (id === "toate") url.searchParams.delete("categorie");
      else url.searchParams.set("categorie", id);
      window.history.replaceState(null, "", url);
    }
  };

  useMotion(
    ({ Flip, gsap }) => {
      const state = flipState.current;
      if (!state) return;
      flipState.current = null;
      Flip.from(state, {
        duration: 0.7,
        ease: "settle",
        stagger: 0.012,
        absolute: true,
        onEnter: (els) => gsap.fromTo(els, { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.6, ease: "settle", stagger: 0.02 }),
        onLeave: (els) => gsap.to(els, { autoAlpha: 0, duration: 0.25 }),
      });
    },
    { dependencies: [filter], scope: root },
  );

  /* Cursor-following cover (fine pointers only). */
  useEffect(() => {
    const el = preview.current;
    const fine = window.matchMedia(`(hover: hover) and (pointer: fine) and ${MOTION_OK}`);
    if (!el || !fine.matches) return;
    let x: ((v: number) => void) | null = null;
    let y: ((v: number) => void) | null = null;
    let dead = false;
    loadMotion().then(({ gsap }) => {
      if (dead) return;
      x = gsap.quickTo(el, "x", { duration: 0.55, ease: "power3.out" });
      y = gsap.quickTo(el, "y", { duration: 0.55, ease: "power3.out" });
    });
    const move = (e: PointerEvent) => {
      x?.(e.clientX + 28);
      y?.(e.clientY - 120);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => {
      dead = true;
      window.removeEventListener("pointermove", move);
    };
  }, []);

  let n = 0;
  return (
    <div ref={root}>
      <div role="group" aria-label="Filtrează după categorie" className="flex flex-wrap gap-2">
        {[{ id: "toate", label: "Toate", count: items.length }, ...categories.map((c) => ({ id: c.id, label: c.label, count: counts[c.id] }))].map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => choose(c.id)}
            aria-pressed={filter === c.id}
            className={`flex min-h-11 items-center gap-2 border px-4 text-[0.9rem] font-medium transition-colors ${filter === c.id ? "border-accent bg-accent text-paper" : "border-[var(--line-soft)] hover:border-ink"}`}
          >
            {c.label}
            <span className="font-mono text-[0.7rem]">{c.count}</span>
          </button>
        ))}
      </div>

      <ul className="relative mt-10 border-t border-[var(--line-soft)]" aria-live="polite">
        {items.map((it) => {
          const show = visible(it);
          if (show) n++;
          const surf = area(it.data.areaGross ?? it.data.areaBuilt);
          return (
            <li key={it.slug} data-row data-flip-id={it.slug} className={show ? "" : "hidden"}>
              <Link
                href={`/proiecte/${it.slug}`}
                onPointerEnter={() => setHover(it)}
                onPointerLeave={() => setHover(null)}
                onFocus={() => setHover(it)}
                onBlur={() => setHover(null)}
                className="group relative grid grid-cols-[3.5rem_1fr_auto] items-center gap-x-4 gap-y-1 border-b border-[var(--line-soft)] py-4 md:grid-cols-[3.5rem_minmax(0,2.2fr)_minmax(0,1.3fr)_minmax(0,1.2fr)_7rem] md:py-5"
              >
                <span className="font-mono text-[0.75rem] text-ink-soft">{String(n).padStart(2, "0")}</span>
                <span className="font-display text-[clamp(1.15rem,1.9vw,1.75rem)] leading-tight font-semibold transition-colors group-hover:text-accent">{it.title}</span>
                {it.cover ? (
                  <span className="relative row-span-2 block h-14 w-20 overflow-hidden md:hidden">
                    {/* fixed size → a short 1x/2x srcset instead of the full responsive list */}
                    <Image src={it.cover.src} alt="" width={80} height={56} className="h-full w-full object-cover" loading="lazy" />
                  </span>
                ) : (
                  <span className="md:hidden" />
                )}
                <span className="font-mono col-start-2 text-[0.72rem] tracking-[0.08em] text-ink-soft uppercase md:col-start-auto">{it.location}</span>
                <span className="font-mono hidden text-[0.72rem] tracking-[0.08em] text-ink-soft uppercase md:block">{categoryLabel(it.category)}</span>
                <span className="font-mono hidden text-right text-[0.78rem] md:block">{surf ?? "—"}</span>
                <span className="absolute bottom-[-1px] left-0 h-px w-full origin-left scale-x-0 bg-accent transition-transform duration-700 ease-[var(--ease-draft)] group-hover:scale-x-100" />
              </Link>
            </li>
          );
        })}
      </ul>

      <div ref={preview} className="pointer-events-none fixed top-0 left-0 z-[55] hidden h-48 w-72 overflow-hidden lg:block" aria-hidden="true">
        {/* only the hovered cover is mounted: 43 hidden responsive images would bloat every page */}
        {hover?.cover ? (
          <div key={hover.slug} className="absolute inset-0 animate-[preview-in_0.5s_var(--ease-draft)_both]">
            <Image src={hover.cover.src} alt="" fill sizes="288px" className="object-cover" placeholder="blur" blurDataURL={hover.cover.blur} />
          </div>
        ) : null}
      </div>
    </div>
  );
}
