"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Icon } from "@/components/brand/icons";
import { site } from "@/lib/site";

/** Phones only: after the first screen, a bottom bar with the three actions people actually take. */
export function StickyBar() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 0.9);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const item = "flex min-h-14 flex-1 flex-col items-center justify-center gap-1 text-[0.72rem] font-semibold tracking-wide";
  return (
    <nav
      aria-label="Acțiuni rapide"
      className={`fixed inset-x-0 bottom-0 z-[60] grid grid-cols-3 border-t border-[var(--line-dark)] bg-graphite-0 pb-[env(safe-area-inset-bottom)] text-fog transition-transform duration-500 md:hidden ${show ? "translate-y-0" : "translate-y-full"}`}
    >
      <a href={`tel:${site.phoneIntl}`} className={item}>
        <Icon name="phone" className="h-5 w-5" />
        Sună
      </a>
      <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer" className={`${item} border-x border-[var(--line-dark)]`}>
        <Icon name="chat" className="h-5 w-5" />
        WhatsApp
      </a>
      <Link href="/contact" className={`${item} bg-accent text-paper`}>
        <Icon name="calendar" className="h-5 w-5" />
        Programează
      </Link>
    </nav>
  );
}
