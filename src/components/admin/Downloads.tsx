/** CSV download links for an admin page header (plain links: the browser saves the file). */
export function Downloads({ items }: { items: { kind: string; label: string; days: number; extra?: Record<string, string> }[] }) {
  return (
    <div className="flex flex-wrap gap-2">
      {items.map((it) => {
        const qs = new URLSearchParams({ days: String(it.days), ...(it.extra ?? {}) });
        return (
          <a key={it.kind} href={`/admin/export/${it.kind}?${qs}`} download
            className="inline-flex items-center gap-1.5 rounded-xl border-2 border-line bg-surface px-3 py-1.5 text-sm font-bold text-ink-muted hover:text-ink">
            <span aria-hidden>↓</span> {it.label}
          </a>
        );
      })}
    </div>
  );
}
