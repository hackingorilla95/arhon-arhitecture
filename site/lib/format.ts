/* Pure formatters, safe to import from client components (no content JSON behind them). */
const fmt = new Intl.NumberFormat("ro-RO");
export const area = (v: number | string | undefined) => (v === undefined ? null : typeof v === "number" ? `${fmt.format(v)} m²` : `${v} m²`);
