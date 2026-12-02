import { NextResponse } from "next/server";

/*
 * Contact form endpoint. Sends with Resend when RESEND_API_KEY and CONTACT_TO are
 * set (see README); without them it answers 503 and the form offers a prefilled
 * e-mail instead, so no message is ever silently lost.
 */
type Body = { name?: string; phone?: string; email?: string; type?: string; place?: string; message?: string; subject?: string; consent?: boolean; website?: string };

const clean = (v: unknown, max = 2000) => (typeof v === "string" ? v.replace(/[\u0000-\u001f\u007f]/g, (c) => (c === "\n" ? c : " ")).trim().slice(0, max) : "");

export async function POST(req: Request) {
  let body: Body;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Cerere invalidă." }, { status: 400 });
  }
  /* honeypot */
  if (clean(body.website)) return NextResponse.json({ ok: true });
  const name = clean(body.name, 120);
  const phone = clean(body.phone, 40);
  const email = clean(body.email, 160);
  const message = clean(body.message, 4000);
  if (!name || (!phone && !email) || !message || body.consent !== true) {
    return NextResponse.json({ ok: false, error: "Completează numele, un telefon sau e-mail, mesajul și acordul GDPR." }, { status: 422 });
  }
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return NextResponse.json({ ok: false, error: "Adresa de e-mail nu pare corectă." }, { status: 422 });

  const key = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO;
  if (!key || !to) return NextResponse.json({ ok: false, error: "not-configured" }, { status: 503 });

  const text = [
    `Nume: ${name}`,
    `Telefon: ${phone || "—"}`,
    `E-mail: ${email || "—"}`,
    `Tip proiect: ${clean(body.type, 60) || "—"}`,
    `Localitate: ${clean(body.place, 120) || "—"}`,
    `Subiect: ${clean(body.subject, 200) || "—"}`,
    "",
    message,
  ].join("\n");
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from: process.env.CONTACT_FROM ?? "Site Arhon <site@arhon.ro>", to: [to], reply_to: email || undefined, subject: `Mesaj nou de pe site — ${name}`, text }),
  });
  if (!res.ok) return NextResponse.json({ ok: false, error: "Mesajul nu a putut fi trimis. Încearcă telefonic." }, { status: 502 });
  return NextResponse.json({ ok: true });
}
