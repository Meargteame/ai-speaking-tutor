/** Fill `{name}` placeholders: format("{n} min left", { n: 7 }) → "7 min left". */
export function format(template: string, values: Record<string, string | number>) {
  return template.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in values ? String(values[key]) : match,
  );
}
