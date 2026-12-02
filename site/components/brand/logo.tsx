/**
 * ARHON logo system — "Linia".
 *
 * Symbol: an "A" that is also a gable section and a light-steel truss node.
 * Three strokes, one uniform weight, drawn in order (rafters → king post →
 * collar tie) so it can draw itself with DrawSVG. The collar tie is the
 * "active line": magenta in colour versions, the equity carried over from the
 * old logo's magenta "on".
 *
 * Wordmark: ARHON in Archivo at full width (wdth 125), optical tracking;
 * descriptor ARHITECTURĂ in mono, tracked, sitting on a dimension line.
 */
type SymbolProps = {
  className?: string;
  /** Attribute added to every stroke so a parent animation can target them (e.g. "data-sh-stroke"). */
  strokeData?: string;
  /** Colour the collar tie with the accent. */
  accent?: boolean;
  strokeWidth?: number;
  title?: string;
};

export const SYMBOL_PATHS = {
  rafters: "M7 41 L24 7 L41 41",
  post: "M24 7 V26",
  tie: "M14.5 26 H33.5",
} as const;

export function Symbol({ className, strokeData, accent = true, strokeWidth = 2.6, title }: SymbolProps) {
  const extra = strokeData ? { [strokeData]: "" } : {};
  return (
    <svg viewBox="0 0 48 48" className={className} fill="none" role={title ? "img" : undefined} aria-hidden={title ? undefined : true} aria-label={title}>
      <path d={SYMBOL_PATHS.rafters} stroke="currentColor" strokeWidth={strokeWidth} strokeLinejoin="miter" strokeLinecap="square" {...extra} />
      <path d={SYMBOL_PATHS.post} stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="square" {...extra} />
      <path d={SYMBOL_PATHS.tie} stroke={accent ? "var(--accent)" : "currentColor"} strokeWidth={strokeWidth} strokeLinecap="square" {...extra} />
    </svg>
  );
}

/** Descriptor on a dimension line: |—— ARHITECTURĂ ——|. Rule segments sit beside the text, so it works on any ground. */
export function Descriptor({ className = "" }: { className?: string; bg?: string }) {
  return (
    <span className={`flex items-center ${className}`}>
      <span className="h-[0.55em] w-px shrink-0 bg-current" />
      <span className="h-px min-w-[0.4em] flex-1 bg-current opacity-70" />
      <span className="font-mono px-[0.5em] text-[0.62em] leading-none tracking-[0.42em]">ARHITECTURĂ</span>
      <span className="h-px min-w-[0.4em] flex-1 bg-current opacity-70" />
      <span className="h-[0.55em] w-px shrink-0 bg-current" />
    </span>
  );
}

/** Horizontal lockup: symbol + wordmark with descriptor. Size it with font-size. */
export function Logo({ className = "", bg, accent = true, strokeData }: { className?: string; bg?: string; accent?: boolean; strokeData?: string }) {
  return (
    <span className={`inline-flex items-center gap-[0.55em] leading-none ${className}`}>
      <Symbol className="h-[2.2em] w-[2.2em] shrink-0" accent={accent} strokeData={strokeData} />
      <span className="inline-flex flex-col gap-[0.32em]">
        <span className="font-display wdth-125 text-[1.32em] leading-[0.8] font-semibold tracking-[0.07em]">ARHON</span>
        <Descriptor className="text-[0.78em]" bg={bg} />
      </span>
    </span>
  );
}

/** Stacked lockup for square formats (sheet, social avatar, stamp). */
export function LogoStacked({ className = "", bg, accent = true }: { className?: string; bg?: string; accent?: boolean }) {
  return (
    <span className={`inline-flex flex-col items-center gap-[0.6em] leading-none ${className}`}>
      <Symbol className="h-[3.4em] w-[3.4em]" accent={accent} />
      <span className="font-display wdth-125 text-[1.9em] leading-[0.8] font-semibold tracking-[0.07em]">ARHON</span>
      <Descriptor className="w-full text-[0.8em]" bg={bg} />
    </span>
  );
}
