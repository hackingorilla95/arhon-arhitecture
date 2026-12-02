"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const KEY = "arhon-consent-v1";
export type Consent = { necessary: true; analytics: boolean; date: string };

/** Read the stored choice anywhere (e.g. before loading analytics). */
export function getConsent(): Consent | null {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? "null");
  } catch {
    return null;
  }
}

/**
 * GDPR banner with a real "Refuz": refusing is as easy as accepting, nothing
 * optional loads before a choice (the site currently loads no analytics at all;
 * the stored choice is ready for when the client adds one).
 */
export function CookieBanner() {
  /* Rendered on the server so it paints with the page (not after hydration); an inline
   * script in <head> hides it before first paint when a choice already exists. */
  const [open, setOpen] = useState(true);
  useEffect(() => {
    setOpen(!getConsent());
    const reopen = () => setOpen(true);
    window.addEventListener("arhon:cookies", reopen);
    return () => window.removeEventListener("arhon:cookies", reopen);
  }, []);
  const choose = (analytics: boolean) => {
    localStorage.setItem(KEY, JSON.stringify({ necessary: true, analytics, date: new Date().toISOString() }));
    setOpen(false);
  };
  if (!open) return null;
  return (
    <div data-cookie-banner role="dialog" aria-label="Preferințe cookies" className="fixed inset-x-3 bottom-3 z-[85] max-w-md border border-[var(--line-soft)] bg-paper p-5 text-ink shadow-[0_20px_60px_-20px_rgb(17_18_19/0.35)] md:right-auto md:left-6 md:bottom-6">
      <p className="label text-ink-soft">Cookies</p>
      <p className="mt-2 text-[0.95rem] leading-relaxed">
        Folosim doar cookie-uri necesare funcționării site-ului. Cu acordul tău am putea folosi și cookie-uri de analiză, ca să înțelegem ce pagini sunt utile.{" "}
        <Link href="/cookies" className="underline underline-offset-2">
          Detalii
        </Link>
        .
      </p>
      <div className="mt-4 flex gap-3">
        <button type="button" onClick={() => choose(false)} className="btn flex-1 !min-h-11 !py-2">
          Refuz
        </button>
        <button type="button" onClick={() => choose(true)} className="btn btn-primary flex-1 !min-h-11 !py-2">
          Accept
        </button>
      </div>
    </div>
  );
}
