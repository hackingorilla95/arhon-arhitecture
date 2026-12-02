/**
 * Casă parter Rânca — simplified 3D wire model traced from the firm's own plan
 * (scrape/assets/casa-parter-ranca/3-…jpg: 8.35 × 8.35 m, terrace 16 m², gable roof
 * "în două ape"). Units: centimetres. x → east, y → south (plan down), z → up.
 *
 * The hero projects this model with an orthographic camera whose elevation goes
 * from 90° (looking straight down = the plan) to ~22° (a three-quarter view),
 * while wall height grows from 0, so the drawing literally extrudes into volume.
 */
export type V3 = [number, number, number];
export type Seg = [V3, V3];

export const W = 835;
export const D = 835;
export const H = 270; /* wall plate height */
const TY = -200; /* terrace depth (plan: 16 m² ≈ 8.35 × 1.95) */
const OV = 40; /* roof overhang */
const RIDGE_Y = (TY - OV + D + OV) / 2;
const RIDGE_Z = H + 250;
export const CENTER: V3 = [W / 2, (TY + D) / 2, 0];

const flat = (pts: [number, number][], z = 0): Seg[] => pts.slice(1).map((p, i) => [[...pts[i], z] as V3, [...p, z] as V3]);

/* Plan (z = 0) — outer walls, partitions, terrace, entrance step. Read off the drawing. */
export const outer: [number, number][] = [
  [0, 0],
  [W, 0],
  [W, D],
  [0, D],
  [0, 0],
];
export const partitions: [number, number][][] = [
  [[0, 420], [427, 420]], // living | dormitor
  [[597, 420], [W, 420]], // bucătărie | baie
  [[427, 420], [427, 470]], // dormitor wall, door gap 470–545
  [[427, 545], [427, D]],
  [[597, 420], [597, 440]], // baie wall, door gap 440–520
  [[597, 520], [597, D]],
  [[597, 663], [W, 663]], // baie | cameră tehnică
];
export const terrace: [number, number][] = [
  [0, 0],
  [0, TY],
  [W, TY],
  [W, 0],
];
export const step: [number, number][] = [
  [421, D],
  [421, D + 125],
  [625, D + 125],
  [625, D],
];
/* Windows and the terrace door, as short double lines on the walls (plan only). */
export const openings: Seg[] = [
  [[98, 0, 0], [420, 0, 0]],
  [[440, 0, 0], [610, 0, 0]],
  [[646, 0, 0], [744, 0, 0]],
  [[85, D, 0], [396, D, 0]],
  [[481, D, 0], [579, D, 0]],
  [[652, D, 0], [750, D, 0]],
  [[W, 435, 0], [W, 490, 0]],
];
/* Door swings (plan only), as SVG arc commands in plan coordinates. */
export const doorArcs = ["M427 470 A75 75 0 0 1 352 545", "M597 520 A80 80 0 0 0 677 440", "M481 835 A80 80 0 0 1 561 755"];
export const rooms = [
  { name: "LIVING", area: "15 m²", x: 210, y: 200 },
  { name: "BUCĂTĂRIE", area: "15 m²", x: 610, y: 200 },
  { name: "DORMITOR", area: "15 m²", x: 205, y: 600 },
  { name: "HOL", area: "6 m²", x: 512, y: 640 },
  { name: "BAIE", area: "4 m²", x: 716, y: 520 },
  { name: "TEHNIC", area: "3 m²", x: 716, y: 752 },
  { name: "TERASĂ", area: "16 m²", x: 417, y: -100 },
];

/* Volume: every plan segment gets a top edge at h and verticals at its ends. */
function extrude(pts: [number, number][], h: number): Seg[] {
  const segs: Seg[] = [];
  pts.forEach((p, i) => {
    segs.push([[p[0], p[1], 0], [p[0], p[1], h]]);
    if (i) segs.push([[pts[i - 1][0], pts[i - 1][1], h], [p[0], p[1], h]]);
  });
  return segs;
}

export function wallSegs(h: number): Seg[] {
  return [...flat(outer), ...extrude(outer.slice(0, 4), h), [[0, D, h], [0, 0, h]] as Seg];
}
export function partitionSegs(h: number): Seg[] {
  return partitions.flatMap((p) => [...flat(p), [[p[0][0], p[0][1], h], [p[1][0], p[1][1], h]] as Seg]);
}
export function terraceSegs(h: number): Seg[] {
  const posts = [0, W / 3, (2 * W) / 3, W].map((x) => [[x, TY, 0], [x, TY, h]] as Seg);
  return [...flat(terrace), ...flat(step), ...posts, [[0, TY, h], [W, TY, h]]];
}
export function roofSegs(drop: number): { main: Seg[]; faint: Seg[] } {
  const z = (v: number) => v + drop;
  const y0 = TY - OV;
  const y1 = D + OV;
  const x0 = -OV;
  const x1 = W + OV;
  const main: Seg[] = [
    [[x0, y0, z(H)], [x1, y0, z(H)]],
    [[x0, y1, z(H)], [x1, y1, z(H)]],
    [[x0, RIDGE_Y, z(RIDGE_Z)], [x1, RIDGE_Y, z(RIDGE_Z)]],
    [[x0, y0, z(H)], [x0, RIDGE_Y, z(RIDGE_Z)]],
    [[x0, RIDGE_Y, z(RIDGE_Z)], [x0, y1, z(H)]],
    [[x1, y0, z(H)], [x1, RIDGE_Y, z(RIDGE_Z)]],
    [[x1, RIDGE_Y, z(RIDGE_Z)], [x1, y1, z(H)]],
  ];
  const faint: Seg[] = [];
  for (let x = x0 + 110; x < x1 - 40; x += 110) {
    faint.push([[x, y0, z(H)], [x, RIDGE_Y, z(RIDGE_Z)]], [[x, RIDGE_Y, z(RIDGE_Z)], [x, y1, z(H)]]);
  }
  return { main, faint };
}
/* Light-steel studs every 60 cm (thinned on phones), with a diagonal brace per wall. */
export function steelSegs(h: number, spacing = 60): Seg[] {
  const s: Seg[] = [];
  for (let x = spacing; x < W; x += spacing) s.push([[x, 0, 0], [x, 0, h]], [[x, D, 0], [x, D, h]]);
  for (let y = spacing; y < D; y += spacing) s.push([[0, y, 0], [0, y, h]], [[W, y, 0], [W, y, h]]);
  s.push([[0, 0, 0], [W / 2, 0, h]], [[W, D, 0], [W / 2, D, h]], [[0, D, 0], [0, D / 2, h]], [[W, 0, 0], [W, D / 2, h]]);
  return s;
}

export type Camera = { az: number; el: number; scale?: number };

/** Orthographic projection: azimuth around z, then elevation (90° = plan view). */
export function project([x, y, z]: V3, cam: Camera): [number, number] {
  const a = (cam.az * Math.PI) / 180;
  const e = (cam.el * Math.PI) / 180;
  const X = x - CENTER[0];
  const Y = y - CENTER[1];
  const xr = X * Math.cos(a) - Y * Math.sin(a);
  const yr = X * Math.sin(a) + Y * Math.cos(a);
  const k = cam.scale ?? 1;
  return [xr * k, (yr * Math.sin(e) - z * Math.cos(e)) * k];
}

export function segsToPath(segs: Seg[], cam: Camera) {
  let d = "";
  for (const [a, b] of segs) {
    const p = project(a, cam);
    const q = project(b, cam);
    d += `M${p[0].toFixed(1)} ${p[1].toFixed(1)}L${q[0].toFixed(1)} ${q[1].toFixed(1)}`;
  }
  return d;
}

/** Plan-view path of a polyline (for the DrawSVG plan layer: one continuous stroke per element). */
export function planPath(pts: [number, number][]) {
  return pts.map((p, i) => `${i ? "L" : "M"}${(p[0] - CENTER[0]).toFixed(1)} ${(p[1] - CENTER[1]).toFixed(1)}`).join("");
}
export const toPlan = (x: number, y: number): [number, number] => [x - CENTER[0], y - CENTER[1]];
