import Link from "next/link";

/** The drawing title block (cartuș) as a data strip: rows of key/value in mono. */
export function Cartus({
  rows,
  title,
  sheet,
  href,
  cta,
  className = "",
}: {
  rows: { k: string; v: string }[];
  title?: string;
  sheet?: string;
  href?: string;
  cta?: string;
  className?: string;
}) {
  return (
    <div className={`cartus ${className}`}>
      {title ? (
        <div>
          <span className="k">Proiect</span>
          <span className="font-sans text-[0.95rem] font-semibold tracking-normal normal-case">{title}</span>
        </div>
      ) : null}
      {rows.map((r) => (
        <div key={r.k}>
          <span className="k">{r.k}</span>
          {r.v}
        </div>
      ))}
      {sheet || href ? (
        <div className="cartus-row">
          {sheet ? (
            <span>
              <span className="k">Planșa</span>
              {sheet}
            </span>
          ) : null}
          {href ? (
            <Link href={href} className="group flex items-center justify-between gap-2 hover:bg-accent hover:text-paper">
              {cta ?? "Vezi proiectul"} <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
            </Link>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
