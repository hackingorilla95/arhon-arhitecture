"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useRef } from "react";
import { useLenis } from "@/components/motion/smooth-scroll";
import type { Project } from "@/lib/content";
import { MOTION_OK, motionNow } from "@/lib/motion";
import { categoryLabel } from "@/lib/site";

/**
 * "Proiectul următor": on click the next project's cover expands to fill the
 * screen (GSAP Flip) and becomes the next page's hero — no sheet transition,
 * the image itself is the transition.
 */
export function NextProject({ p }: { p: Project }) {
  const frame = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const lenis = useLenis();
  const href = `/proiecte/${p.slug}`;

  const go = (e: React.MouseEvent) => {
    if (!window.matchMedia(MOTION_OK).matches || e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    const el = frame.current;
    const m = motionNow();
    if (!el || !m) return router.push(href);
    const { Flip, gsap } = m;
    lenis?.stop();
    const state = Flip.getState(el);
    el.classList.add("!fixed", "!inset-0", "!z-[79]", "!h-[100svh]", "!w-full");
    document.documentElement.dataset.flip = "1";
    Flip.from(state, {
      duration: 0.85,
      ease: "draft",
      absolute: true,
      onComplete: () => {
        router.push(href);
        lenis?.start();
      },
    });
    gsap.to(el.querySelectorAll("[data-np-meta]"), { autoAlpha: 0, duration: 0.3 });
  };

  if (!p.cover) return null;
  return (
    <section className="ground-graphite on-graphite py-20" aria-label="Proiectul următor">
      <div className="mx-auto max-w-[110rem] px-[var(--gutter)]">
        <p className="label text-fog-soft">Proiectul următor</p>
        <a href={href} onClick={go} data-no-sheet className="group mt-6 block">
          <div ref={frame} className="relative h-[46svh] w-full overflow-hidden md:h-[62svh]">
            <Image src={p.cover.src} alt={p.title} fill sizes="100vw" placeholder="blur" blurDataURL={p.cover.blur} className="object-cover transition-transform duration-[1.4s] ease-[var(--ease-settle)] group-hover:scale-[1.03]" />
            <div data-np-meta className="absolute inset-0 bg-gradient-to-t from-graphite-0/85 via-transparent to-transparent" />
            <div data-np-meta className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-4 p-6 md:p-10">
              <div>
                <p className="font-mono text-[0.72rem] tracking-[0.12em] text-fog-soft uppercase">
                  {p.location} · {categoryLabel(p.category)}
                </p>
                <p className="font-display t-2 mt-2 text-paper">{p.title}</p>
              </div>
              <span className="btn btn-primary">
                Deschide <span className="arrow">→</span>
              </span>
            </div>
          </div>
        </a>
      </div>
    </section>
  );
}
