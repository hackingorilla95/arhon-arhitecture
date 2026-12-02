"use client";

import type Lenis from "lenis";
import { usePathname } from "next/navigation";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { loadMotion, motionNow } from "@/lib/motion";

const LenisContext = createContext<Lenis | null>(null);
export const useLenis = () => useContext(LenisContext);

/**
 * Lenis inertia scroll on wheel / trackpad only; touch keeps native scroll (phones keep
 * their own physics, which feels right and costs nothing). One clock: Lenis is
 * driven by the GSAP ticker so ScrollTrigger and Lenis never drift.
 * Lenis and GSAP are both fetched after hydration (not in the first-load bundle).
 */
export function SmoothScroll({ children }: { children: ReactNode }) {
  const [lenis, setLenis] = useState<Lenis | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let dead = false;
    let cleanup = () => {};
    Promise.all([import("lenis"), loadMotion()]).then(([{ default: LenisCtor }, { gsap, ScrollTrigger }]) => {
      if (dead) return;
      const instance = new LenisCtor({ lerp: 0.085, anchors: { offset: -80 } });
      instance.on("scroll", ScrollTrigger.update);
      const tick = (time: number) => instance.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      setLenis(instance);
      cleanup = () => {
        gsap.ticker.remove(tick);
        instance.destroy();
        setLenis(null);
      };
    });
    return () => {
      dead = true;
      cleanup();
    };
  }, []);

  /* New page: start at the top, then re-measure once fonts and images settle. */
  useEffect(() => {
    if (!window.location.hash) lenis?.scrollTo(0, { immediate: true, force: true });
    const refresh = () => motionNow()?.ScrollTrigger.refresh();
    document.fonts?.ready.then(refresh);
    window.addEventListener("load", refresh, { once: true });
    const late = window.setTimeout(refresh, 1200);
    return () => {
      window.clearTimeout(late);
      window.removeEventListener("load", refresh);
    };
  }, [pathname, lenis]);

  return <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>;
}
