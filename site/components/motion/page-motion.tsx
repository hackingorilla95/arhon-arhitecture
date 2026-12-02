"use client";

import { INTRO_DELAY, MOTION_OK, useMotion } from "@/lib/motion";

/**
 * The page's motion director. Server components only declare intent with data
 * attributes; this scans the page once and wires every effect:
 *
 *  data-split / data-split-now   lines rise out of masks (on scroll / on load after the sheet lifts)
 *  data-split-delay="s"          extra delay for either
 *  data-reveal / data-reveal-group   block (or its children, staggered) fades and rises
 *  data-parallax="0.2"           moves against the scroll by that fraction of its height
 *  data-img-reveal               frame unrolls like a sheet off the roll, image settles 1.25 → 1
 *  data-draw                     every stroke inside (path, line, polyline, rect, circle) draws with the scroll
 *  data-draw="once"              same, played once on entry instead of scrubbed
 *  data-dimension                a dimension line: rule extends, end ticks and label pop in
 *  data-count="15"               number counts up once (ro-RO formatting)
 *  data-scrub-words              words light up one by one with the scroll
 *  data-chars-rise               big display word: letters rise from the baseline on scrub
 *  data-wdth                     variable-font width 75 → 125 on scrub
 *  data-card-expand              section sheet grows from an inset card to full bleed on arrival
 *  data-explode                  children [data-layer] separate along an axis and come back on scrub
 *
 * Mount once per page, at the end. Reduced motion: nothing runs, all content is visible.
 * Everything is created inside useMotion (lazy GSAP) + matchMedia, so a route change reverts it all.
 */
export function PageMotion() {
  useMotion(({ gsap, ScrollTrigger, SplitText }, contextSafe) => {
    /*
     * Wiring waits for the web fonts (so lines split once, at their final width) and
     * for an idle moment after hydration, so it never sits in the first long task.
     */
    let media: ReturnType<typeof gsap.matchMedia> | null = null;
    let cancelled = false;
    const splits: InstanceType<typeof SplitText>[] = [];

    const run = contextSafe(() => {
      if (cancelled) return;
      media = gsap.matchMedia();
    media.add(MOTION_OK, (context) => {
      /* One short task per effect group (context.add keeps them revertible), so setup never blocks input. */
      const steps: (() => void)[] = [
        () => {
          /* Section sheets grow from an inset rounded card to full bleed as they arrive. */
          gsap.utils.toArray<HTMLElement>("[data-card-expand]").forEach((el) => {
            const st = { trigger: el, start: "top bottom", end: "top 35%", scrub: 0.6 };
            gsap.fromTo(el, { clipPath: "inset(7% 3% 0% 3% round 22px)" }, { clipPath: "inset(0% 0% 0% 0% round 0px)", ease: "none", scrollTrigger: st });
            const img = el.querySelector("img");
            if (img) gsap.fromTo(img, { scale: 1.12 }, { scale: 1, ease: "none", scrollTrigger: st });
          });
        },
        () => {
        gsap.utils.toArray<HTMLElement>("[data-split], [data-split-now]").forEach((el) => {
          const now = el.hasAttribute("data-split-now");
          const delay = parseFloat(el.dataset.splitDelay ?? "0") + (now ? INTRO_DELAY : 0);
          const split = SplitText.create(el, {
            type: "lines",
            mask: "lines",
            linesClass: "sl",
            autoSplit: true,
            onSplit(self) {
              gsap.set(el, { visibility: "visible" });
              return gsap.from(self.lines, {
                yPercent: 110,
                rotate: 2,
                transformOrigin: "0% 100%",
                duration: 1.2,
                ease: "settle",
                stagger: 0.08,
                delay,
                scrollTrigger: now ? undefined : { trigger: el, start: "top 88%", once: true },
              });
            },
          });
          splits.push(split);
        });
        },
        () => {
        gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
          gsap.from(el, {
            y: 36,
            autoAlpha: 0,
            duration: 1.1,
            ease: "settle",
            delay: parseFloat(el.dataset.revealDelay ?? "0"),
            scrollTrigger: { trigger: el, start: "top 92%", once: true },
          });
        });
        },
        () => {
        gsap.utils.toArray<HTMLElement>("[data-reveal-group]").forEach((group) => {
          gsap.from(group.children, {
            y: 40,
            autoAlpha: 0,
            duration: 1,
            ease: "settle",
            stagger: 0.07,
            scrollTrigger: { trigger: group, start: "top 90%", once: true },
          });
        });
        },
        () => {
        /* Parallax: the image is oversized (±12 %) by CSS so the drift never shows an edge. */
        gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
          const amount = parseFloat(el.dataset.parallax || "0.2") * 100;
          gsap.fromTo(
            el,
            { yPercent: -amount / 2 },
            {
              yPercent: amount / 2,
              ease: "none",
              scrollTrigger: { trigger: el.parentElement ?? el, start: "top bottom", end: "bottom top", scrub: true },
            },
          );
        });
        },
        () => {
        gsap.utils.toArray<HTMLElement>("[data-img-reveal]").forEach((frame) => {
          const img = frame.querySelector("img");
          const from = frame.dataset.imgReveal === "left" ? "inset(0% 100% 0% 0%)" : "inset(100% 0% 0% 0%)";
          const tl = gsap.timeline({ scrollTrigger: { trigger: frame, start: "top 88%", once: true } });
          tl.fromTo(frame, { clipPath: from }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.3, ease: "draft" });
          if (img) tl.fromTo(img, { scale: 1.25 }, { scale: 1, duration: 1.8, ease: "settle" }, 0);
        });
        },
        () => {
        gsap.utils.toArray<SVGElement>("[data-draw]").forEach((svg) => {
          const strokes = svg.querySelectorAll<SVGGeometryElement>("path, line, polyline, polygon, rect, circle, ellipse");
          if (!strokes.length) return;
          if (svg.dataset.draw === "once") {
            gsap.fromTo(
              strokes,
              { drawSVG: "0%" },
              { drawSVG: "100%", duration: 1.4, ease: "draft", stagger: 0.04, scrollTrigger: { trigger: svg, start: "top 85%", once: true } },
            );
            return;
          }
          gsap.fromTo(
            strokes,
            { drawSVG: "0%" },
            {
              drawSVG: "100%",
              ease: "none",
              stagger: 0.05,
              scrollTrigger: { trigger: svg, start: svg.dataset.drawStart ?? "top 85%", end: svg.dataset.drawEnd ?? "bottom 45%", scrub: 0.6 },
            },
          );
        });
        },
        () => {
        /* Dimension line: <div data-dimension> with [data-dim-rule], [data-dim-tick] x2, [data-dim-label]. */
        gsap.utils.toArray<HTMLElement>("[data-dimension]").forEach((el) => {
          const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: "top 90%", once: true } });
          tl.fromTo(el.querySelectorAll("[data-dim-rule]"), { scaleX: 0 }, { scaleX: 1, duration: 0.9, ease: "draft", transformOrigin: "50% 50%" })
            .fromTo(el.querySelectorAll("[data-dim-tick]"), { scaleY: 0 }, { scaleY: 1, duration: 0.35, ease: "back.out(3)", stagger: 0.05 }, 0.55)
            .fromTo(el.querySelectorAll("[data-dim-label]"), { autoAlpha: 0, y: 6 }, { autoAlpha: 1, y: 0, duration: 0.45, ease: "settle" }, 0.6);
        });
        },
        () => {
        gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
          const target = parseFloat(el.dataset.count ?? "0");
          const decimals = Number.isInteger(target) ? 0 : 1;
          const fmt = new Intl.NumberFormat("ro-RO", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
          const suffix = el.dataset.countSuffix ?? "";
          const state = { value: 0 };
          el.textContent = fmt.format(0) + suffix;
          gsap.to(state, {
            value: target,
            duration: target > 5 ? 1.8 : 1.1,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 90%", once: true },
            onUpdate: () => {
              el.textContent = fmt.format(decimals ? state.value : Math.round(state.value)) + suffix;
            },
          });
        });
        },
        () => {
        gsap.utils.toArray<HTMLElement>("[data-chars-rise]").forEach((el) => {
          const split = SplitText.create(el, { type: "chars", charsClass: "sc", mask: "chars" });
          splits.push(split);
          gsap.from(split.chars, {
            yPercent: 100,
            ease: "none",
            stagger: 0.08,
            scrollTrigger: { trigger: el, start: "top 98%", end: "bottom 80%", scrub: 0.6 },
          });
        });
        },
        () => {
        gsap.utils.toArray<HTMLElement>("[data-scrub-words]").forEach((el) => {
          const split = SplitText.create(el, {
            type: "words",
            wordsClass: "sw",
            /* the words stay real text; no aria-label on a <p> (prohibited) */
            aria: "none",
            autoSplit: true,
            onSplit(self) {
              return gsap.fromTo(
                self.words,
                { opacity: 0.14 },
                {
                  opacity: 1,
                  ease: "none",
                  stagger: 0.1,
                  scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 50%", scrub: 0.5 },
                },
              );
            },
          });
          splits.push(split);
        });
        },
        () => {
        /* Variable width axis: condensed when it enters, expanded as it reaches the middle of the screen. */
        gsap.utils.toArray<HTMLElement>("[data-wdth]").forEach((el) => {
          const state = { w: 75 };
          gsap.to(state, {
            w: 125,
            ease: "none",
            scrollTrigger: { trigger: el, start: "top 95%", end: "top 35%", scrub: 0.5 },
            onUpdate: () => el.style.setProperty("--wdth", state.w.toFixed(1)),
          });
        });
        },
        () => {
        /* Exploded axonometric: layers fly apart along --ex/--ey, hold, then reassemble. */
        gsap.utils.toArray<HTMLElement>("[data-explode]").forEach((el) => {
          const layers = gsap.utils.toArray<HTMLElement>(el.querySelectorAll("[data-layer]"));
          const labels = el.querySelectorAll("[data-layer-label]");
          const n = layers.length;
          const tl = gsap.timeline({
            scrollTrigger: { trigger: el.closest("section") ?? el, start: "top 70%", end: "bottom 30%", scrub: 0.8 },
          });
          layers.forEach((layer, i) => {
            const k = i - (n - 1) / 2;
            /* along the wall normal in the isometric: front layers come toward the viewer (down-right) */
            tl.fromTo(layer, { x: 0, y: 0 }, { x: -k * 52, y: -k * 30, ease: "settle", duration: 1 }, i * 0.05);
          });
          tl.fromTo(labels, { autoAlpha: 0, x: -8 }, { autoAlpha: 1, x: 0, stagger: 0.06, duration: 0.4 }, 0.5);
          tl.to({}, { duration: 0.8 });
          layers.forEach((layer, i) => tl.to(layer, { x: 0, y: 0, ease: "settle", duration: 1 }, 1.9 + i * 0.04));
          tl.to(labels, { autoAlpha: 0, duration: 0.3 }, 1.9);
        });
        }
      ];
      let i = 0;
      const next = () => {
        if (cancelled || i >= steps.length) {
          if (!cancelled) ScrollTrigger.refresh();
          return;
        }
        context.add(steps[i++]);
        setTimeout(next, 0);
      };
      next();
      return () => {
        splits.forEach((split) => split.revert());
      };
    });
    });

    const go = () => {
      const w = window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number };
      if (w.requestIdleCallback) w.requestIdleCallback(() => run(), { timeout: 500 });
      else setTimeout(run, 100);
    };
    if (document.fonts?.status === "loaded") go();
    else document.fonts.ready.then(go);
    return () => {
      cancelled = true;
      media?.revert();
    };
  });

  return null;
}

