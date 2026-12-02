import Link from "next/link";

export default function NotFound() {
  return (
    <section data-header="light" className="relative flex min-h-[90svh] items-center bg-paper pt-[var(--header-h)]">
      <div className="grid-paper absolute inset-0" />
      <div className="relative mx-auto w-full max-w-[110rem] px-[var(--gutter)]">
        <p className="font-mono text-[0.8rem] tracking-[0.14em] text-ink-soft uppercase">Eroare 404 · planșa lipsește din set</p>
        <h1 className="font-display t-hero mt-6 max-w-[14ch]">
          Aici nu e încă <em className="text-accent">nimic desenat.</em>
        </h1>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link href="/" className="btn btn-primary">
            Înapoi acasă <span className="arrow">→</span>
          </Link>
          <Link href="/proiecte" className="btn">
            Vezi proiectele
          </Link>
        </div>
      </div>
    </section>
  );
}
