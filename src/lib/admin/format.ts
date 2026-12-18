/** Number formatting for the admin console. Plain functions, usable on the server and in the browser. */
export type Fmt = "int" | "usd" | "min" | "pct" | "sec";
export function fmt(v: number | null | undefined, f: Fmt): string {
  if (v === null || v === undefined || Number.isNaN(v)) return "—";
  switch (f) {
    case "usd": return v > 0 && v < 0.01 ? `$${v.toFixed(4)}` : `$${v.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    case "min": return `${Math.round(v).toLocaleString("en-US")} min`;
    case "pct": return `${Math.round(v)}%`;
    case "sec": return `${(v / 1000).toFixed(1)}s`;
    default: return Math.round(v).toLocaleString("en-US");
  }
}
