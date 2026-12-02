"use client";

import { DESKTOP, INTRO_DELAY, MOTION_OK, useMotion } from "@/lib/motion";
import { type Camera, partitionSegs, roofSegs, segsToPath, steelSegs, terraceSegs, wallSegs } from "./ranca-model";

/* Three-quarter view from the entrance side, close to the render's camera. */
const END_CAM: Camera = { az: 28, el: 32 };
const H = 270;

/**
 * The hero's two timelines (markup in hero.tsx).
 * Load: the sketch draws itself — line, walls, details, rooms, dimensions (~2 s).
 * Scroll (pinned, scrubbed):
 *  0.00–0.10  copy and annotations step aside
 *  0.04–0.46  the plan turns to a three-quarter view while the walls rise (one eased move)
 *  0.30–0.42  a light-steel frame flashes through the walls
 *  0.40–0.54  the roof settles onto the wall plates
 *  0.56–0.80  the render opens out of the drawing's frame to full bleed; the wire fades
 *  0.62–0.86  a sun sweep crosses the render
 *  0.84–1.00  the title block and actions slide in
 */
export function HeroMotion() {
  useMotion(({ gsap }) => {
    const root = document.getElementById("hero");
    if (!root) return;
    const q = gsap.utils.selector(root);
    const media = gsap.matchMedia();
    media.add({ motion: MOTION_OK, desktop: DESKTOP }, (ctx) => {
      const { motion, desktop } = ctx.conditions as { motion: boolean; desktop: boolean };
      if (!motion) return;
      const L: Record<string, SVGPathElement | undefined> = {};
      root.querySelectorAll<SVGPathElement>("[data-live]").forEach((el) => (L[el.dataset.live!] = el));
      const studs = steelSegs(H, desktop ? 60 : 120);
      const state = { az: 0, el: 90, h: 0, drop: 220 };
      const draw = () => {
        const cam: Camera = { az: state.az, el: state.el };
        L.walls?.setAttribute("d", segsToPath(wallSegs(state.h), cam));
        L.parts?.setAttribute("d", segsToPath(partitionSegs(state.h), cam));
        L.terrace?.setAttribute("d", segsToPath(terraceSegs(state.h), cam));
        L.steel?.setAttribute("d", segsToPath(studs.map(([a, b]) => [a, [b[0], b[1], (b[2] * state.h) / H]]), cam));
        const roof = roofSegs(state.drop);
        L.roof?.setAttribute("d", segsToPath(roof.main, cam));
        L.roofFaint?.setAttribute("d", segsToPath(roof.faint, cam));
      };
      draw();

      /* Load: the sketch. */
      gsap
        .timeline({ delay: INTRO_DELAY, defaults: { ease: "draft" } })
        .set(q("[data-h-plan], [data-h-annot]"), { visibility: "visible" })
        .fromTo(q("[data-h-line]"), { drawSVG: "50% 50%" }, { drawSVG: "0% 100%", duration: 0.6 }, 0)
        .set(q("[data-h-line]"), { autoAlpha: 0 }, 0.6)
        .fromTo(q("[data-h-wall]"), { drawSVG: "0%" }, { drawSVG: "100%", duration: 0.9, stagger: 0.06 }, 0.5)
        .fromTo(q("[data-h-detail]"), { drawSVG: "0%" }, { drawSVG: "100%", duration: 0.5, stagger: 0.03 }, 1.0)
        .fromTo(q("[data-h-room]"), { autoAlpha: 0, y: 8 }, { autoAlpha: 1, y: 0, duration: 0.5, stagger: 0.05, ease: "settle" }, 1.2)
        .fromTo(q("[data-h-dim]"), { drawSVG: "0%" }, { drawSVG: "100%", duration: 0.6 }, 1.4)
        .fromTo(q("[data-h-dimlabel]"), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3 }, 1.8)
        .from(q("[data-h-word]"), { yPercent: 110, rotate: 2, duration: 1.1, stagger: 0.08, ease: "settle" }, 0.1)
        .from(q("[data-h-fade], [data-h-meta]"), { autoAlpha: 0, y: 14, duration: 0.8, ease: "settle" }, 0.5);

      /* The render opens from the drawing's frame: an inset matching the stage box. */
      const frameInset = () => {
        /* the finished volume's footprint on screen: draw the end state once, measure, restore */
        const saved = { ...state };
        Object.assign(state, { az: END_CAM.az, el: END_CAM.el, h: H, drop: 0 });
        draw();
        const live = q("[data-h-live]")[0] as unknown as SVGGElement;
        const vis = live.style.visibility;
        live.style.visibility = "visible";
        const b = live.getBoundingClientRect();
        live.style.visibility = vis;
        Object.assign(state, saved);
        draw();
        const pad = 12;
        const s = { top: b.top - pad, right: b.right + pad, bottom: b.bottom + pad, left: b.left - pad };
        const r = root.getBoundingClientRect();
        const pct = (v: number, total: number) => `${Math.max(0, (v / total) * 100).toFixed(2)}%`;
        return `inset(${pct(s.top - r.top, r.height)} ${pct(r.right - s.right, r.width)} ${pct(r.bottom - s.bottom, r.height)} ${pct(s.left - r.left, r.width)})`;
      };

      gsap.set(q("[data-h-render]"), { autoAlpha: 0 });
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: root, start: "top top", end: desktop ? "+=180%" : "+=130%", pin: true, scrub: 1, anticipatePin: 1, invalidateOnRefresh: true },
      });
      tl.to(q("[data-h-copy], [data-h-meta]"), { autoAlpha: 0, y: 24, duration: 0.08 }, 0)
        .to(q("[data-h-annot]"), { autoAlpha: 0, duration: 0.06 }, 0.02)
        .set(q("[data-h-plan]"), { autoAlpha: 0 }, 0.04)
        .set(q("[data-h-live]"), { autoAlpha: 1 }, 0.04)
        .to(state, { az: END_CAM.az, el: END_CAM.el, h: H, duration: 0.42, ease: "power2.inOut", onUpdate: draw }, 0.04)
        .fromTo(q("[data-h-steel]"), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.04 }, 0.3)
        .to(q("[data-h-steel]"), { autoAlpha: 0, duration: 0.06 }, 0.38)
        .fromTo(q("[data-h-roof]"), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.04 }, 0.4)
        .to(state, { drop: 0, duration: 0.14, ease: "settle", onUpdate: draw }, 0.4)
        .set(q("[data-h-render]"), { autoAlpha: 1 }, 0.56)
        .fromTo(q("[data-h-render]"), { clipPath: frameInset }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.24, ease: "draft" }, 0.56)
        .fromTo(q("[data-h-render-img]"), { scale: 1.16 }, { scale: 1, duration: 0.3, ease: "settle" }, 0.56)
        .to(q("[data-h-stage]"), { autoAlpha: 0, duration: 0.1 }, 0.66)
        .fromTo(q("[data-h-sun]"), { xPercent: -120 }, { xPercent: 120, duration: 0.24, ease: "power1.inOut" }, 0.62)
        .fromTo(q("[data-h-shade]"), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.08 }, 0.78)
        .fromTo(q("[data-h-cartus]"), { autoAlpha: 0, x: 40 }, { autoAlpha: 1, x: 0, duration: 0.1, ease: "settle" }, 0.84)
        .fromTo(q("[data-h-end]"), { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.1, ease: "settle", stagger: 0.02 }, 0.86)
        .to({}, { duration: 0.04 });
    });
  });
  return null;
}
