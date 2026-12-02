"use client";

import { DESKTOP, MOTION_OK, useMotion } from "@/lib/motion";

/** Motion for the server-rendered timeline (#timeline). Renders nothing. */
export function TimelineMotion() {
  useMotion(
    ({ gsap }) => {
      const root = document.getElementById("timeline");
      if (!root) return;
      const media = gsap.matchMedia();
      media.add(MOTION_OK, () => {
        gsap.fromTo("[data-tl-fill]", { scaleY: 0 }, { scaleY: 1, ease: "none", scrollTrigger: { trigger: "[data-tl-list]", start: "top 60%", end: "bottom 60%", scrub: 0.5 } });
        gsap.utils.toArray<HTMLElement>("[data-tl-phase]").forEach((el) => {
          gsap
            .timeline({ scrollTrigger: { trigger: el, start: "top 68%", toggleActions: "play none none reverse" } })
            .fromTo(el.querySelector("[data-tl-mark]"), { scale: 0, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 0.45, ease: "back.out(2.4)" })
            .fromTo(el.querySelector("[data-tl-body]"), { autoAlpha: 0.15, x: 24 }, { autoAlpha: 1, x: 0, duration: 0.7, ease: "settle" }, 0.05)
            .to(el.querySelector("[data-tl-code]"), { color: "var(--accent-light)", duration: 0.3 }, 0);
        });
      });
      media.add(`${MOTION_OK} and ${DESKTOP}`, () => {
        const sheets = gsap.utils.toArray<HTMLElement>("[data-tl-frame]");
        const phasesEls = gsap.utils.toArray<HTMLElement>("[data-tl-phase]");
        sheets.forEach((sheet, i) => {
          if (i === 0) return;
          const first = phasesEls.find((p) => Number(p.dataset.frame) === i);
          if (!first) return;
          gsap.fromTo(
            sheet,
            { clipPath: "inset(100% 0% 0% 0%)" },
            { clipPath: "inset(0% 0% 0% 0%)", ease: "none", scrollTrigger: { trigger: first, start: "top 85%", end: "top 45%", scrub: true } },
          );
        });
      });
    },
  );

  return null;
}
