"use client";

import { useRef, useState } from "react";
import { loadMotion, MOTION_OK } from "@/lib/motion";

/** Accordion with a height tween; one open at a time; native buttons + aria for keyboards. */
export function Faq({ items, dark }: { items: { q: string; a: string }[]; dark?: boolean }) {
  const root = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState<number | null>(0);

  const toggle = (i: number) => {
    const next = open === i ? null : i;
    const panels = [...(root.current?.querySelectorAll<HTMLElement>("[data-faq-panel]") ?? [])];
    setOpen(next);
    if (!window.matchMedia(MOTION_OK).matches) {
      panels.forEach((el, k) => (el.style.height = k === next ? "auto" : "0px"));
      return;
    }
    loadMotion().then(({ gsap }) =>
      panels.forEach((el, k) => gsap.to(el, { height: k === next ? "auto" : 0, duration: 0.55, ease: "settle", overwrite: true })),
    );
  };

  return (
    <div ref={root} className={`border-t ${dark ? "border-[var(--line-dark)]" : "border-[var(--line-soft)]"}`}>
      {items.map((it, i) => (
        <div key={it.q} className={`border-b ${dark ? "border-[var(--line-dark)]" : "border-[var(--line-soft)]"}`}>
          <h3>
            <button
              type="button"
              id={`faq-q-${i}`}
              aria-expanded={open === i}
              aria-controls={`faq-a-${i}`}
              onClick={() => toggle(i)}
              className="group flex min-h-16 w-full items-center gap-5 py-5 text-left"
            >
              <span className={`font-mono text-[0.72rem] ${dark ? "text-fog-soft" : "text-ink-soft"}`}>{String(i + 1).padStart(2, "0")}</span>
              <span className="flex-1 text-[clamp(1.1rem,1.7vw,1.45rem)] font-semibold tracking-[-0.01em] group-hover:text-accent">{it.q}</span>
              <span className={`relative h-4 w-4 shrink-0 transition-transform duration-500 ${open === i ? "rotate-45" : ""}`} aria-hidden="true">
                <span className="absolute top-1/2 left-0 h-px w-full bg-current" />
                <span className="absolute top-0 left-1/2 h-full w-px bg-current" />
              </span>
            </button>
          </h3>
          <div
            id={`faq-a-${i}`}
            role="region"
            aria-labelledby={`faq-q-${i}`}
            data-faq-panel
            className="overflow-hidden"
            style={{ height: i === 0 ? "auto" : 0 }}
          >
            <p className={`max-w-[68ch] pb-6 pl-10 leading-relaxed ${dark ? "text-fog-soft" : "text-ink-soft"}`}>{it.a}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
