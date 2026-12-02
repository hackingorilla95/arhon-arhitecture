import Image from "next/image";
import Link from "next/link";
import { getProject } from "@/lib/content";
import type { DISCIPLINES } from "@/lib/disciplines";

type Refs = (typeof DISCIPLINES)[number]["refs"];

/**
 * A discipline's reference projects as link rows: thumbnail, title, why it is
 * the example. `tone` picks colours for graphite or paper grounds.
 */
export function DisciplineRefs({ refs, tone = "dark", label }: { refs: Refs; tone?: "dark" | "light"; label: string }) {
  const dark = tone === "dark";
  return (
    <ul className="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-2" aria-label={label}>
      {refs.map((r) => {
        const p = getProject(r.slug);
        if (!p) return null;
        const img = p.cover ?? p.renders[0];
        return (
          <li key={r.slug} className="min-w-0">
            <Link
              href={`/proiecte/${p.slug}`}
              className={`group/ref flex items-center gap-4 border p-2 pr-4 transition-colors ${dark ? "border-[var(--line-dark)] hover:border-accent-light hover:bg-graphite-0" : "border-[var(--line-soft)] bg-paper hover:border-accent"}`}
            >
              <span className="relative h-12 w-16 shrink-0 overflow-hidden bg-graphite-2">
                {img ? <Image src={img.src} alt="" fill sizes="64px" placeholder="blur" blurDataURL={img.blur} className="object-cover transition-transform duration-500 group-hover/ref:scale-110" /> : null}
              </span>
              <span className="min-w-0 flex-1">
                <span className={`block truncate text-[0.95rem] font-semibold ${dark ? "text-fog" : "text-ink"}`}>{p.title}</span>
                <span className={`font-mono block truncate text-[0.66rem] tracking-[0.1em] uppercase ${dark ? "text-fog-soft" : "text-ink-soft"}`}>{r.note}</span>
              </span>
              <span aria-hidden="true" className={`transition-transform group-hover/ref:translate-x-1 ${dark ? "text-accent-light" : "text-accent"}`}>
                →
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
