"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Icon } from "@/components/brand/icons";
import type { Img } from "@/lib/content";
import { DESKTOP, MOTION_OK, useMotion } from "@/lib/motion";

/**
 * Project gallery. Desktop: a pinned horizontal strip slid by the scroll, each
 * frame's image drifting inside it (containerAnimation). Phones / reduced
 * motion: a vertical sequence. Any frame opens the lightbox (keyboard ← → Esc, swipe).
 */
export function Gallery({ images, title }: { images: Img[]; title: string }) {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState<number | null>(null);

  useMotion(
    ({ gsap }) => {
      const media = gsap.matchMedia();
      media.add(`${MOTION_OK} and ${DESKTOP}`, () => {
        const t = track.current!;
        const distance = () => Math.max(0, t.scrollWidth - window.innerWidth);
        if (distance() < 50) return;
        const slide = gsap.to(t, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: () => `+=${distance()}`, pin: true, scrub: 1, anticipatePin: 1, invalidateOnRefresh: true },
        });
        gsap.utils.toArray<HTMLElement>("[data-g-inner]").forEach((el) => {
          gsap.fromTo(el, { xPercent: -6 }, { xPercent: 6, ease: "none", scrollTrigger: { trigger: el.parentElement, containerAnimation: slide, start: "left right", end: "right left", scrub: true } });
        });
      });
      media.add(`${MOTION_OK} and (max-width: 1023px)`, () => {
        gsap.utils.toArray<HTMLElement>("[data-g-frame]").forEach((el) => {
          gsap.fromTo(el, { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.2, ease: "draft", scrollTrigger: { trigger: el, start: "top 90%", once: true } });
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative overflow-hidden bg-graphite-0 text-fog lg:h-[100svh] lg:motion-reduce:h-auto" aria-label={`Galerie — ${title}`}>
      <div ref={track} className="flex flex-col gap-3 px-[var(--gutter)] py-16 lg:h-full lg:w-max lg:flex-row lg:items-center lg:gap-4 lg:py-0 lg:motion-reduce:h-auto lg:motion-reduce:w-auto lg:motion-reduce:flex-col lg:motion-reduce:items-stretch lg:motion-reduce:py-16">
        <div className="flex shrink-0 flex-col justify-center pb-6 lg:w-[22vw] lg:pr-8 lg:pb-0">
          <p className="label text-fog-soft">Galerie · {images.length} imagini</p>
          <p className="font-display mt-4 text-[clamp(1.6rem,2.4vw,2.4rem)] leading-tight font-semibold">
            {title}
          </p>
          <p className="label mt-6 hidden items-center gap-2 text-fog-soft lg:flex">
            Derulează <Icon name="arrow" className="h-3 w-5" />
          </p>
        </div>
        {images.map((img, i) => {
          const portrait = img.height > img.width;
          return (
            <figure key={img.src} data-g-frame className={`relative shrink-0 overflow-hidden ${portrait ? "lg:h-[78svh] lg:w-[calc(78svh*0.75)]" : "lg:h-[78svh] lg:w-[calc(78svh*1.5)]"} lg:motion-reduce:h-auto lg:motion-reduce:w-full`}>
              <button type="button" onClick={() => setOpen(i)} className="group block h-full w-full cursor-zoom-in" aria-label={`Deschide imaginea ${i + 1} din ${images.length}`} data-crosshair>
                <div data-g-inner className="h-full w-full lg:absolute lg:inset-y-0 lg:-inset-x-[8%] lg:motion-reduce:static">
                  <Image src={img.src} alt={img.alt || `${title} — imagine ${i + 1}`} width={img.width} height={img.height} sizes="(min-width:1024px) 70vw, 100vw" placeholder="blur" blurDataURL={img.blur} className="h-auto w-full object-cover lg:h-full" />
                </div>
              </button>
              <figcaption className="font-mono absolute bottom-0 left-0 bg-graphite-0/80 px-2 py-1 text-[0.65rem] tracking-[0.1em] text-fog-soft">
                {String(i + 1).padStart(2, "0")} / {String(images.length).padStart(2, "0")}
              </figcaption>
            </figure>
          );
        })}
        <div className="hidden w-[6vw] shrink-0 lg:block" />
      </div>
      {/* Portal: the pinned section is transformed, which would trap a fixed overlay inside it. */}
      {open !== null ? createPortal(<Lightbox images={images} index={open} title={title} onClose={() => setOpen(null)} onIndex={setOpen} />, document.body) : null}
    </section>
  );
}

function Lightbox({ images, index, title, onClose, onIndex }: { images: Img[]; index: number; title: string; onClose: () => void; onIndex: (i: number) => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const startX = useRef<number | null>(null);
  const go = useCallback((d: number) => onIndex((index + d + images.length) % images.length), [index, images.length, onIndex]);

  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null;
    ref.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
      prev?.focus();
    };
  }, [go, onClose]);

  const img = images[index];
  return (
    <div
      ref={ref}
      role="dialog"
      aria-modal="true"
      aria-label={`${title} — imaginea ${index + 1} din ${images.length}`}
      tabIndex={-1}
      className="fixed inset-0 z-[90] flex flex-col bg-graphite-0/97 text-fog outline-none"
      onPointerDown={(e) => (startX.current = e.clientX)}
      onPointerUp={(e) => {
        if (startX.current === null) return;
        const dx = e.clientX - startX.current;
        if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
        startX.current = null;
      }}
    >
      <div className="flex items-center justify-between px-5 py-4">
        <p className="font-mono text-[0.75rem] tracking-[0.1em]">
          {String(index + 1).padStart(2, "0")} / {String(images.length).padStart(2, "0")} · {title}
        </p>
        <button type="button" onClick={onClose} className="flex h-11 w-11 items-center justify-center" aria-label="Închide galeria">
          <Icon name="close" className="h-6 w-6" />
        </button>
      </div>
      <div className="relative flex-1">
        <Image key={img.src} src={img.src} alt={img.alt || `${title} — imagine ${index + 1}`} fill sizes="100vw" className={`object-contain ${img.kind === "plan" || img.kind === "section" ? "bg-paper" : ""}`} placeholder="blur" blurDataURL={img.blur} />
      </div>
      <div className="flex items-center justify-between gap-4 px-5 py-4">
        <button type="button" onClick={() => go(-1)} className="btn !min-h-11 border-fog text-fog" aria-label="Imaginea anterioară">
          ←
        </button>
        <p className="label text-fog-soft max-sm:hidden">← → pentru navigare · Esc pentru închidere</p>
        <button type="button" onClick={() => go(1)} className="btn !min-h-11 border-fog text-fog" aria-label="Imaginea următoare">
          →
        </button>
      </div>
    </div>
  );
}
