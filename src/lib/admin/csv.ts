/*
 * CSV for admin downloads. Cells that a spreadsheet would run as a formula
 * (starting with = + - @ tab or CR) get a leading quote so they show as text.
 */

type Cell = string | number | boolean | Date | null | undefined;

export function cell(v: Cell): string {
  if (v == null) return "";
  let s = v instanceof Date ? v.toISOString() : String(v);
  if (typeof v === "string" && /^[=+\-@\t\r]/.test(s)) s = `'${s}`;
  return /[",\r\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

export function toCsv(header: string[], rows: Cell[][]): string {
  return "﻿" + [header, ...rows].map((r) => r.map(cell).join(",")).join("\r\n") + "\r\n";
}
