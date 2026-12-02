"use client";

import { usePathname, useRouter } from "next/navigation";
import { useCallback, useEffect, useRef } from "react";
import { Symbol } from "@/components/brand/logo";
import { useLenis } from "@/components/motion/smooth-scroll";
import { loadMotion, MOTION_OK } from "@/lib/motion";

/**
 * "The sheet" — preloader and page transition, in the house language.
 * Arriving: a sheet of drafting paper covers the page, the symbol draws itself
 * in one line, the dimension line under the wordmark extends with its ticks,
 * and the sheet lifts away (≤ 1 s on first load).
 * Leaving: the sheet slides back up from the bottom and the line redraws
 * while the router navigates underneath.
 *
 * Internal links are intercepted in the capture phase; external, modified,
 * download, same-page and hash links pass straight through.
 * CSS failsafe: if JS never runs the sheet hides itself after 3.5 s.
 * Reduced motion: never shown, links behave natively.
 */
export function PageSheet() {
  const root = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const pathname = usePathname();
  const lenis = useLenis();
  const busy = useRef(false);
  /* GSAP arrives lazily; the CSS failsafe keeps the sheet honest if it never does. */
  const open = useCallback(async () => {
    const { gsap } = await loadMotion();
    const el = root.current;
    if (!el) return;
    const q = gsap.utils.selector(el);
    el.classList.add("sheet-ready");
    /* Arrived through a Flip (next-project cover): the image was the transition. */
    if (!window.matchMedia(MOTION_OK).matches || document.documentElement.dataset.flip) {
      delete document.documentElement.dataset.flip;
      el.dataset.played = "1";
      gsap.set(el, { autoAlpha: 0 });
      return;
    }
    busy.current = true;
    const first = !el.dataset.played;
    el.dataset.played = "1";
    const tl = gsap.timeline({
      defaults: { ease: "draft" },
      onComplete: () => {
        gsap.set(el, { autoAlpha: 0 });
        busy.current = false;
      },
    });
    tl.set(el, { autoAlpha: 1, yPercent: 0 });
    if (first) {
      tl.fromTo(q("[data-sh-stroke]"), { drawSVG: "0%" }, { drawSVG: "100%", duration: 0.55, stagger: 0.05 }, 0)
        .fromTo(q("[data-sh-rule]"), { scaleX: 0 }, { scaleX: 1, duration: 0.4 }, 0.15)
        .fromTo(q("[data-sh-tick]"), { scaleY: 0 }, { scaleY: 1, duration: 0.2, ease: "back.out(3)" }, 0.45)
        .fromTo(q("[data-sh-word]"), { autoAlpha: 0, y: 8 }, { autoAlpha: 1, y: 0, duration: 0.35, ease: "settle" }, 0.1);
    }
    tl.to(el, { yPercent: -100, duration: 0.5, ease: "power3.inOut" }, first ? 0.58 : 0.12);
  }, []);

  const close = useCallback(
    async (done: () => void) => {
    const el = root.current;
    if (!el) return done();
    busy.current = true;
    const { gsap } = await loadMotion();
    const q = gsap.utils.selector(el);
    lenis?.stop();
    gsap
      .timeline({
        defaults: { ease: "draft" },
        onComplete: () => {
          lenis?.start();
          done();
        },
      })
      .set(el, { autoAlpha: 1 })
      .fromTo(el, { yPercent: 100 }, { yPercent: 0, duration: 0.5, ease: "power3.inOut" }, 0)
      .fromTo(q("[data-sh-word]"), { autoAlpha: 1 }, { autoAlpha: 1, duration: 0 }, 0)
      .fromTo(q("[data-sh-stroke]"), { drawSVG: "0%" }, { drawSVG: "100%", duration: 0.55, stagger: 0.05 }, 0.2)
      .fromTo(q("[data-sh-rule]"), { scaleX: 0 }, { scaleX: 1, duration: 0.4 }, 0.3);
    },
    [lenis],
  );

  useEffect(() => {
    void open();
  }, [pathname, open]);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a");
      if (!a || (a.target && a.target !== "_self") || a.hasAttribute("download") || a.dataset.noSheet !== undefined) return;
      const url = new URL(a.href, window.location.href);
      if (url.origin !== window.location.origin) return;
      if (url.pathname === window.location.pathname) return;
      if (/\.[a-z0-9]+$/i.test(url.pathname) || url.pathname.startsWith("/api")) return;
      if (!window.matchMedia(MOTION_OK).matches) return;
      e.preventDefault();
      e.stopPropagation();
      if (busy.current) return;
      void close(() => router.push(url.pathname + url.search + url.hash));
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [close, router]);

  return (
    <div ref={root} className="sheet fixed inset-0 z-[80] overflow-hidden bg-paper" aria-hidden="true">
      <div className="grid-paper absolute inset-0 opacity-70" />
      <div className="absolute inset-0 grid place-items-center">
        <div className="flex flex-col items-center gap-5">
          <Symbol className="h-20 w-20 text-graphite-0 md:h-24 md:w-24" strokeData="data-sh-stroke" />
          <div data-sh-word className="text-center">
            <p className="font-display wdth-125 text-3xl font-semibold tracking-[0.06em] text-graphite-0 md:text-4xl">ARHON</p>
            <div className="relative mt-2 flex items-center justify-center px-3">
              <span data-sh-tick className="absolute top-1/2 left-0 h-3 w-px -translate-y-1/2 bg-graphite-0" />
              <span data-sh-rule className="absolute top-1/2 right-0 left-0 h-px bg-graphite-0" />
              <span data-sh-tick className="absolute top-1/2 right-0 h-3 w-px -translate-y-1/2 bg-graphite-0" />
              <span className="font-mono relative bg-paper px-2 text-[0.6rem] tracking-[0.38em] text-graphite-0">ARHITECTURĂ</span>
            </div>
          </div>
        </div>
      </div>
      <p className="font-mono absolute bottom-5 left-5 text-[0.62rem] tracking-[0.2em] text-graphite-0/60 uppercase">Planșa 01 · Sc. 1:100</p>
      <p className="font-mono absolute right-5 bottom-5 text-[0.62rem] tracking-[0.2em] text-graphite-0/60 uppercase">44.4268° N · 26.1269° E</p>
    </div>
  );
}
