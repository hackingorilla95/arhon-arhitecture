"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Logo } from "@/components/brand/logo";
import { useLenis } from "@/components/motion/smooth-scroll";
import { MOTION_OK, useMotion } from "@/lib/motion";
import { nav, site } from "@/lib/site";

/**
 * Header: hides on scroll down, returns on scroll up, turns to frosted paper
 * once scrolled. The menu opens as a drawing sheet: the sheet drops in, each
 * link rises from its mask and its dimension line draws underneath.
 * Pages with a dark top (data-header="dark" on <main>'s first section) get a light header until scrolled.
 */
export function Header() {
  const ref = useRef<HTMLElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(false);
  const pathname = usePathname();
  const lenis = useLenis();

  useEffect(() => {
    setOpen(false);
    const first = document.querySelector("main > section");
    setDark(first?.getAttribute("data-header") === "dark");
  }, [pathname]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      el.dataset.scrolled = String(y > 40);
      if (!open) el.dataset.hidden = String(y > 240 && y > last + 4 ? true : y < last - 4 ? false : el.dataset.hidden === "true");
      last = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [open]);

  useEffect(() => {
    if (open) lenis?.stop();
    else lenis?.start();
    document.documentElement.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, lenis]);

  useMotion(
    ({ gsap }) => {
      const m = menuRef.current;
      if (!m) return;
      if (!open) {
        gsap.set(m, { autoAlpha: 0 });
        return;
      }
      const reduce = !window.matchMedia(MOTION_OK).matches;
      gsap.set(m, { autoAlpha: 1 });
      if (reduce) return;
      gsap
        .timeline({ defaults: { ease: "settle" } })
        .fromTo(m, { clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0% 0)", duration: 0.7, ease: "draft" })
        .fromTo("[data-menu-link]", { yPercent: 110 }, { yPercent: 0, duration: 0.9, stagger: 0.05 }, 0.25)
        .fromTo("[data-menu-rule]", { scaleX: 0 }, { scaleX: 1, duration: 0.8, stagger: 0.05, ease: "draft" }, 0.35)
        .fromTo("[data-menu-meta]", { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.05 }, 0.5);
      (m.querySelector("a") as HTMLElement | null)?.focus();
    },
    { dependencies: [open], scope: menuRef },
  );

  const light = dark && !open;

  return (
    <>
      <header
        ref={ref}
        data-scrolled="false"
        data-hidden="false"
        className={`site-header fixed inset-x-0 top-0 z-[70] border-b border-transparent ${light ? "text-paper data-[scrolled=true]:text-ink" : "text-ink"}`}
      >
        <div className="mx-auto flex h-[var(--header-h)] max-w-[110rem] items-center justify-between gap-6 px-[var(--gutter)]">
          <Link href="/" className="text-[0.95rem] md:text-[1.05rem]">
            <Logo bg="transparent" />
          </Link>
          <nav aria-label="Principal" className="hidden items-center gap-7 xl:flex">
            {nav.slice(0, 5).map((n) => (
              <Link key={n.href} href={n.href} className="link-line text-[0.92rem] font-medium" aria-current={pathname.startsWith(n.href) ? "page" : undefined}>
                {n.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <Link href="/contact" className="btn btn-primary hidden !min-h-10 !px-4 !py-2 text-[0.85rem] md:inline-flex">
              Programează o consultanță
            </Link>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="menu-sheet"
              className="label flex min-h-11 items-center gap-3 px-1"
            >
              <span>{open ? "Închide" : "Meniu"}</span>
              <span className="relative block h-3 w-7" aria-hidden="true">
                <span className={`absolute left-0 h-px w-full bg-current transition-transform duration-500 ${open ? "top-1.5 rotate-45" : "top-0"}`} />
                <span className={`absolute left-0 h-px w-full bg-current transition-transform duration-500 ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
              </span>
            </button>
          </div>
        </div>
      </header>

      <div
        ref={menuRef}
        id="menu-sheet"
        role="dialog"
        aria-modal="true"
        aria-label="Meniu"
        className="fixed inset-0 z-[65] overflow-y-auto bg-paper text-ink"
        style={{ visibility: "hidden" }}
      >
        <div className="grid-paper grid-mask-right absolute inset-0" />
        <div className="relative mx-auto grid min-h-full max-w-[110rem] gap-10 px-[var(--gutter)] pt-[calc(var(--header-h)+2rem)] pb-28 lg:grid-cols-[1.4fr_1fr] lg:items-end">
          <nav aria-label="Meniu complet">
            <ul>
              {[{ href: "/", label: "Acasă" }, ...nav].map((n, i) => (
                <li key={n.href} className="relative">
                  <Link href={n.href} className="group flex items-baseline gap-4 py-2 md:py-2.5" onClick={() => setOpen(false)}>
                    <span className="font-mono w-8 text-[0.7rem] text-ink-soft">{String(i).padStart(2, "0")}</span>
                    <span className="block overflow-hidden">
                      <span data-menu-link className="font-display block text-[clamp(2rem,5.2vw,4.4rem)] leading-[1.02] font-semibold transition-[font-variation-settings] duration-500 group-hover:[--wdth:118]">
                        {n.label}
                      </span>
                    </span>
                  </Link>
                  <span data-menu-rule className="absolute right-0 bottom-0 left-12 h-px origin-left bg-[var(--line-soft)]" />
                </li>
              ))}
            </ul>
          </nav>
          <div className="cartus max-w-md self-end">
            <div data-menu-meta>
              <span className="k">Telefon</span>
              <a href={`tel:${site.phoneIntl}`} className="text-base normal-case">{site.phone}</a>
            </div>
            <div data-menu-meta>
              <span className="k">E-mail</span>
              <a href={`mailto:${site.email}`} className="break-all normal-case">{site.email}</a>
            </div>
            <div data-menu-meta>
              <span className="k">Birou</span>
              {site.address.street}, {site.address.district}, {site.address.city}
            </div>
            <div data-menu-meta className="cartus-row">
              <span>
                <span className="k">Program</span>L–V 09–17
              </span>
              <span>
                <span className="k">Planșa</span>00 · Index
              </span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
