"use client";

import { useRef } from "react";
import { MOTION_OK, useMotion } from "@/lib/motion";

/**
 * Site-wide micro-motion, mounted once in the layout:
 *
 * 1. Tilt: photos ([data-tilt]) lean back very slightly in 3D with scroll speed
 *    and settle, like a sheet lifted off the table. One CSS variable on <html>.
 * 2. Progress: a dimension line across the top, ticks every 10 %, fills as you read.
 * 3. Magnetic buttons (fine pointers only).
 * 4. Crosshair: over project images ([data-crosshair]) the cursor becomes a
 *    drafting crosshair with live coordinates in mono (desktop only).
 */
export function DraftFx() {
  const bar = useRef<HTMLDivElement>(null);
  const cross = useRef<HTMLDivElement>(null);
  const coords = useRef<HTMLSpanElement>(null);

  useMotion(({ gsap, ScrollTrigger }) => {
    const media = gsap.matchMedia();
    media.add(MOTION_OK, () => {
      const html = document.documentElement;
      const state = { tilt: 0 };
      const toTilt = gsap.quickTo(state, "tilt", {
        duration: 0.7,
        ease: "power3.out",
        onUpdate: () => html.style.setProperty("--tilt", `${state.tilt.toFixed(3)}deg`),
      });
      const settle = gsap.delayedCall(0.12, () => toTilt(0)).pause();
      const st = ScrollTrigger.create({
        start: 0,
        end: "max",
        onUpdate: (self) => {
          toTilt(gsap.utils.clamp(-2.4, 2.4, self.getVelocity() / -520));
          settle.restart(true);
          if (bar.current) bar.current.style.transform = `scaleX(${self.progress.toFixed(4)})`;
        },
      });
      return () => {
        st.kill();
        settle.kill();
        html.style.removeProperty("--tilt");
      };
    });
  });

  useMotion(({ gsap }) => {
    const fine = window.matchMedia(`(hover: hover) and (pointer: fine) and ${MOTION_OK}`);
    if (!fine.matches) return;
    const movers = new WeakMap<HTMLElement, { x: (v: number) => void; y: (v: number) => void }>();
    const get = (el: HTMLElement) => {
      let m = movers.get(el);
      if (!m) {
        m = { x: gsap.quickTo(el, "x", { duration: 0.6, ease: "power3.out" }), y: gsap.quickTo(el, "y", { duration: 0.6, ease: "power3.out" }) };
        movers.set(el, m);
      }
      return m;
    };
    const cx = cross.current ? gsap.quickTo(cross.current, "x", { duration: 0.18, ease: "power3.out" }) : null;
    const cy = cross.current ? gsap.quickTo(cross.current, "y", { duration: 0.18, ease: "power3.out" }) : null;
    let current: HTMLElement | null = null;

    const onMove = (e: PointerEvent) => {
      const target = e.target as Element | null;
      const btn = target?.closest?.<HTMLElement>(".btn") ?? null;
      if (current && current !== btn) {
        const m = get(current);
        m.x(0);
        m.y(0);
      }
      current = btn;
      if (btn) {
        const r = btn.getBoundingClientRect();
        const m = get(btn);
        m.x((e.clientX - (r.left + r.width / 2)) * 0.2);
        m.y((e.clientY - (r.top + r.height / 2)) * 0.3);
      }
      const img = target?.closest?.<HTMLElement>("[data-crosshair]") ?? null;
      if (cross.current) {
        cross.current.classList.toggle("is-on", !!img);
        cx?.(e.clientX);
        cy?.(e.clientY);
        if (img && coords.current) {
          const r = img.getBoundingClientRect();
          const x = ((e.clientX - r.left) / r.width) * 100;
          const y = ((e.clientY - r.top) / r.height) * 100;
          coords.current.textContent = `X ${x.toFixed(1).padStart(5, "0")}  Y ${y.toFixed(1).padStart(5, "0")}`;
        }
      }
    };
    const onLeave = () => {
      cross.current?.classList.remove("is-on");
      if (!current) return;
      const m = get(current);
      m.x(0);
      m.y(0);
      current = null;
    };
    document.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      document.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  });

  return (
    <>
      <div aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-0 z-[72] h-2">
        <div ref={bar} className="absolute top-0 left-0 h-[2px] w-full origin-left bg-accent" style={{ transform: "scaleX(0)" }} />
        <div className="absolute inset-x-0 top-0 flex justify-between">
          {Array.from({ length: 11 }, (_, i) => (
            <span key={i} className="block h-1.5 w-px bg-[var(--line-soft)]" />
          ))}
        </div>
      </div>
      <div ref={cross} className="crosshair hidden lg:block" aria-hidden="true">
        <span className="absolute top-0 -left-6 h-px w-12 bg-current" />
        <span className="absolute -top-6 left-0 h-12 w-px bg-current" />
        <span className="absolute -top-2 -left-2 h-4 w-4 rounded-full border border-current" />
        <span ref={coords} className="font-mono absolute top-3 left-4 text-[0.62rem] tracking-[0.08em] whitespace-pre" />
      </div>
    </>
  );
}
