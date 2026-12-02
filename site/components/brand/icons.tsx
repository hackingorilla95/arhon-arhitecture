/**
 * Custom line icons, drawn on the same 48-unit grid and the same stroke as the
 * logo symbol, so they can draw themselves ([data-draw]). Square caps, mitred
 * joins, no fills: they read as drafting, not as UI clip-art.
 */
import type { ReactNode } from "react";

const P = {
  /* Consultanță: two speech lines meeting over a plan corner. */
  consultanta: ["M6 30 V10 H30 V22 H18 L12 28 V22 H6", "M24 26 H42 V40 H36 L32 44 V40 H24 Z", "M11 15 H25", "M29 32 H37"],
  /* Proiectare: a set square over a plan with a dimension line. */
  proiectare: ["M6 42 V6 L42 42 Z", "M13 35 V23 L25 35 Z", "M6 46 H42", "M6 44 V48", "M42 44 V48"],
  /* Execuție: a crane jib and hook over a floor slab. */
  executie: ["M10 44 V8", "M4 12 H40", "M10 8 L16 12", "M34 12 V22", "M30 22 H38 V26 H30 Z", "M4 44 H44", "M18 44 V34 H30 V44"],
  /* Light-steel frame: studs, top/bottom tracks and a diagonal brace. */
  steel: ["M6 8 H42", "M6 40 H42", "M8 8 V40", "M18 8 V40", "M28 8 V40", "M40 8 V40", "M8 40 L28 8"],
  /* HRV: two airflows crossing through the exchanger. */
  hrv: ["M14 14 H34 V34 H14 Z", "M14 14 L34 34", "M34 14 L14 34", "M4 18 H14", "M34 30 H44", "M4 30 H10", "M38 18 H44"],
  /* Pompă de căldură: unit with fan + the heat-flow wave. */
  pompa: ["M6 12 H42 V36 H6 Z", "M18 24 m-7 0 a7 7 0 1 0 14 0 a7 7 0 1 0 -14 0", "M18 17 V31", "M11 24 H25", "M30 18 Q33 21 30 24 Q27 27 30 30", "M36 18 Q39 21 36 24 Q33 27 36 30", "M12 36 V42", "M36 36 V42"],
  /* Geotermal: house on ground, loop going down into the earth. */
  geotermal: ["M8 20 L18 12 L28 20 V28 H8 Z", "M2 28 H46", "M22 28 V44 H34 V32 H40 V44", "M6 34 H12", "M8 40 H14"],
  /* Panouri solare: tilted panel grid under a sun. */
  solar: ["M8 40 L14 24 H42 L36 40 Z", "M11 32 H39", "M23 24 L19 40", "M33 24 L29 40", "M14 12 m-4 0 a4 4 0 1 0 8 0 a4 4 0 1 0 -8 0", "M14 4 V6", "M6 12 H4", "M22 12 H24"],
  /* Ape pluviale: roof slope, gutter, downpipe into a tank. */
  apa: ["M4 14 L24 4 L44 14", "M40 14 H46", "M44 14 V30", "M30 30 H46 V44 H30 Z", "M30 37 H46", "M10 22 V26", "M18 20 V24", "M26 22 V26"],
  /* Vată bazaltică / izolație: the insulation zig-zag symbol. */
  izolatie: ["M6 8 H42", "M6 40 H42", "M6 40 L10 8 L14 40 L18 8 L22 40 L26 8 L30 40 L34 8 L38 40 L42 8"],
  arrow: ["M4 24 H42", "M32 14 L42 24 L32 34"],
  phone: ["M14 6 H34 V42 H14 Z", "M20 36 H28", "M14 12 H34"],
  mail: ["M4 10 H44 V38 H4 Z", "M4 10 L24 26 L44 10"],
  chat: ["M6 8 H42 V32 H22 L12 40 V32 H6 Z", "M14 18 H34", "M14 24 H28"],
  calendar: ["M6 10 H42 V42 H6 Z", "M6 18 H42", "M14 6 V14", "M34 6 V14", "M14 26 H20", "M28 26 H34", "M14 34 H20"],
  plus: ["M24 8 V40", "M8 24 H40"],
  close: ["M10 10 L38 38", "M38 10 L10 38"],
  north: ["M24 4 L32 40 L24 32 L16 40 Z", "M24 4 V32"],
} as const;

export type IconName = keyof typeof P;

export function Icon({ name, className = "h-6 w-6", strokeWidth = 2.4, draw, title }: { name: IconName; className?: string; strokeWidth?: number; draw?: boolean | "once"; title?: string }): ReactNode {
  return (
    <svg
      viewBox="0 0 48 48"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden={title ? undefined : true}
      role={title ? "img" : undefined}
      aria-label={title}
      {...(draw ? { "data-draw": draw === true ? "once" : draw } : {})}
    >
      {P[name].map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
}
