"use client";

import { MOTION_OK, useMotion } from "@/lib/motion";

/** Motion for the server-rendered locations marquee (#marquee). Renders nothing. */
export function MarqueeMotion() {
  useMotion(({ gsap, ScrollTrigger }) => {
    const root = document.getElementById("marquee");
    if (!root) return;
    const media = gsap.matchMedia();
    media.add(MOTION_OK, () => {
      const track = root.querySelector<HTMLElement>("[data-mq-track]")!;
      const loop = gsap.to(track, { xPercent: -50, ease: "none", duration: 40, repeat: -1 });
      const w = { v: 82 };
      const toW = gsap.quickTo(w, "v", { duration: 0.6, ease: "power3.out", onUpdate: () => track.style.setProperty("--wdth", w.v.toFixed(1)) });
      const settle = gsap.delayedCall(0.15, () => toW(82)).pause();
      const st = ScrollTrigger.create({
        trigger: root,
        start: "top bottom",
        end: "bottom top",
        onUpdate: (self) => {
          const v = Math.abs(self.getVelocity());
          toW(gsap.utils.clamp(82, 125, 82 + v / 40));
          settle.restart(true);
          gsap.to(loop, { timeScale: self.direction === 1 ? 1 + v / 900 : -1 - v / 900, duration: 0.3, overwrite: true });
        },
      });
      return () => {
        st.kill();
        settle.kill();
      };
    });
  });
  return null;
}
