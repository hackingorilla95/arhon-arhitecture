"use client";

import Link from "next/link";
import { useEffect, useId, useState } from "react";
import { site } from "@/lib/site";

const TYPES = ["Casă", "Bloc / ansamblu rezidențial", "Hală / clădire industrială", "HoReCa / agrement", "Școală / grădiniță", "Consultanță", "Altceva"];

export function ContactForm() {
  const id = useId();
  const [state, setState] = useState<"idle" | "sending" | "ok" | "error" | "fallback">("idle");
  const [error, setError] = useState("");
  const [subject, setSubject] = useState("");
  const [mailto, setMailto] = useState("");

  useEffect(() => {
    setSubject(new URLSearchParams(window.location.search).get("subiect") ?? "");
  }, []);

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const data = Object.fromEntries(fd.entries()) as Record<string, string>;
    const payload = { ...data, consent: fd.get("consent") === "on" };
    setState("sending");
    setError("");
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      const json = await res.json().catch(() => ({}));
      if (res.ok) return setState("ok");
      if (res.status === 503) {
        const body = `Nume: ${data.name}\nTelefon: ${data.phone}\nTip proiect: ${data.type}\nLocalitate: ${data.place}\n\n${data.message}`;
        setMailto(`mailto:${site.email}?subject=${encodeURIComponent(data.subject || "Mesaj de pe site")}&body=${encodeURIComponent(body)}`);
        return setState("fallback");
      }
      setError(json.error ?? "Ceva nu a mers. Încearcă din nou sau sună-ne.");
      setState("error");
    } catch {
      setError("Conexiunea a eșuat. Încearcă din nou sau sună-ne.");
      setState("error");
    }
  };

  if (state === "ok")
    return (
      <div className="cartus" role="status">
        <div>
          <span className="k">Status</span>Mesaj trimis. Îți răspundem în programul L–V, 09:00–17:00.
        </div>
      </div>
    );

  const field = "mt-2 w-full min-h-12 border border-[var(--line-soft)] bg-paper px-4 py-3 text-ink placeholder:text-ink-soft/70 focus:border-accent focus:outline-none";
  return (
    <form onSubmit={submit} className="grid gap-5" noValidate={false}>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="label text-ink-soft">
          Nume *
          <input name="name" required autoComplete="name" className={`${field} font-sans text-base tracking-normal normal-case`} />
        </label>
        <label className="label text-ink-soft">
          Telefon
          <input name="phone" type="tel" autoComplete="tel" inputMode="tel" className={`${field} font-sans text-base tracking-normal normal-case`} />
        </label>
        <label className="label text-ink-soft">
          E-mail
          <input name="email" type="email" autoComplete="email" className={`${field} font-sans text-base tracking-normal normal-case`} />
        </label>
        <label className="label text-ink-soft">
          Localitate
          <input name="place" autoComplete="address-level2" className={`${field} font-sans text-base tracking-normal normal-case`} />
        </label>
      </div>
      <label className="label text-ink-soft">
        Tip proiect
        <select name="type" className={`${field} font-sans text-base tracking-normal normal-case`} defaultValue="">
          <option value="" disabled>
            Alege…
          </option>
          {TYPES.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </label>
      <label className="label text-ink-soft">
        Subiect
        <input name="subject" value={subject} onChange={(e) => setSubject(e.target.value)} className={`${field} font-sans text-base tracking-normal normal-case`} />
      </label>
      <label className="label text-ink-soft">
        Mesaj *
        <textarea name="message" required rows={6} placeholder="Spune-ne pe scurt ce vrei să construiești, unde și când." className={`${field} font-sans text-base tracking-normal normal-case`} />
      </label>
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 opacity-0" />
      <label htmlFor={`${id}-c`} className="flex min-h-11 items-start gap-3 text-[0.92rem] text-ink-soft">
        <input id={`${id}-c`} name="consent" type="checkbox" required className="mt-1 h-5 w-5 shrink-0 accent-[var(--accent)]" />
        <span>
          Sunt de acord ca Arhon Arhitectură să folosească datele din acest formular doar pentru a-mi răspunde, conform{" "}
          <Link href="/confidentialitate" className="underline underline-offset-2">
            politicii de confidențialitate
          </Link>
          . *
        </span>
      </label>
      <p className="text-[0.85rem] text-ink-soft">* obligatoriu; lasă cel puțin un telefon sau un e-mail.</p>
      {state === "error" ? (
        <p role="alert" className="border-l-2 border-accent pl-4 text-accent">
          {error}
        </p>
      ) : null}
      {state === "fallback" ? (
        <div role="alert" className="cartus">
          <div>
            <span className="k">Trimitere</span>
            Formularul nu este încă legat de o adresă de e-mail. Trimite același mesaj din aplicația ta de e-mail:{" "}
            <a href={mailto} className="underline">
              deschide e-mailul precompletat
            </a>{" "}
            sau sună la <a href={`tel:${site.phoneIntl}`}>{site.phone}</a>.
          </div>
        </div>
      ) : null}
      <button type="submit" disabled={state === "sending"} className="btn btn-primary justify-self-start disabled:opacity-60">
        {state === "sending" ? "Se trimite…" : "Trimite mesajul"} <span className="arrow">→</span>
      </button>
    </form>
  );
}
