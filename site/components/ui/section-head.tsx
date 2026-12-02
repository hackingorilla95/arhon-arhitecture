import type { ReactNode } from "react";

/**
 * Section heading in the house pattern: axis bubble + mono eyebrow, then a
 * grotesk statement with one serif italic word (pass it as <em>).
 */
export function SectionHead({
  axis,
  eyebrow,
  children,
  lead,
  className = "",
  as: Tag = "h2",
  size = "t-2",
  dark,
}: {
  axis?: string;
  eyebrow: string;
  children: ReactNode;
  lead?: ReactNode;
  className?: string;
  as?: "h1" | "h2" | "h3";
  size?: "t-1" | "t-2" | "t-hero";
  dark?: boolean;
}) {
  return (
    <div className={className}>
      <div className={`flex items-center gap-4 ${dark ? "text-fog-soft" : "text-ink-soft"}`}>
        {axis ? <span className="axis">{axis}</span> : null}
        <span className="label">{eyebrow}</span>
        <span className={`h-px flex-1 ${dark ? "bg-[var(--line-dark)]" : "bg-[var(--line-soft)]"}`} />
      </div>
      <Tag data-split className={`font-display ${size} mt-6 max-w-[18ch] text-balance`}>
        {children}
      </Tag>
      {lead ? (
        <p data-reveal className={`lead mt-6 max-w-[56ch] ${dark ? "text-fog-soft" : "text-ink-soft"}`}>
          {lead}
        </p>
      ) : null}
    </div>
  );
}
