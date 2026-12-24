"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { cx } from "@/lib/cx";

const ITEMS = [
  { href: "/admin", label: "Overview" },
  { href: "/admin/learners", label: "Learners" },
  { href: "/admin/ai", label: "AI & costs" },
  { href: "/admin/learning", label: "Learning quality" },
  { href: "/admin/alerts", label: "Alerts" },
  { href: "/admin/errors", label: "Errors" },
  { href: "/admin/settings", label: "Settings" },
];

export function AdminNav({ email, alerts = 0 }: { email: string; alerts?: number }) {
  const path = usePathname();
  const range = useSearchParams().get("range");
  const q = range ? `?range=${range}` : "";
  return (
    <aside className="sticky top-0 flex h-dvh w-60 shrink-0 flex-col border-r-2 border-line bg-surface px-4 py-6">
      <Link href="/admin" className="px-3 font-display text-2xl text-accent-ink">Voquilo <span className="text-ink-muted">admin</span></Link>
      <nav aria-label="Admin" className="mt-8 grid gap-1">
        {ITEMS.map((it) => {
          const on = it.href === "/admin" ? path === "/admin" : path.startsWith(it.href);
          return (
            <Link key={it.href} href={it.href + q} aria-current={on ? "page" : undefined}
              className={cx("rounded-xl px-3 py-2.5 font-bold transition-colors", on ? "bg-primary-soft text-accent-ink" : "text-ink-muted hover:bg-surface-2 hover:text-ink")}>
              <span className="flex items-center justify-between gap-2">
                {it.label}
                {it.href === "/admin/alerts" && alerts > 0 && <span className="rounded-full bg-warning px-2 py-0.5 text-xs text-on-primary tabular-nums" aria-label={`${alerts} open`}>{alerts}</span>}
              </span>
            </Link>
          );
        })}
      </nav>
      <div className="mt-auto px-3 text-sm text-ink-muted">
        <p className="truncate">{email}</p>
        <Link href="/course" className="mt-2 inline-block underline hover:text-ink">Back to the app</Link>
      </div>
    </aside>
  );
}

/** 7 / 30 / 90 days, kept in the URL so every page and link shares it. */
/** The page's URL with one search parameter changed, keeping the others (range, course, filters). */
function useHrefWith() {
  const path = usePathname();
  const params = useSearchParams();
  return (key: string, value: string) => {
    const q = new URLSearchParams(params.toString());
    q.set(key, value);
    q.delete("page");
    return `${path}?${q}`;
  };
}

/** Which course the page's numbers are for. Shown only when learners can choose between courses. */
export function CoursePicker({ value, courses }: { value: string; courses: { id: string; language: string }[] }) {
  const hrefWith = useHrefWith();
  if (courses.length < 2) return null;
  return (
    <div role="group" aria-label="Course" className="inline-flex rounded-xl border-2 border-line bg-surface p-1">
      {courses.map((c) => (
        <Link key={c.id} href={hrefWith("course", c.id)} aria-current={c.id === value ? "true" : undefined}
          className={cx("rounded-lg px-3 py-1.5 text-sm font-bold", c.id === value ? "bg-primary text-on-primary" : "text-ink-muted hover:text-ink")}>
          {c.language}
        </Link>
      ))}
    </div>
  );
}

export function RangePicker({ value }: { value: number }) {
  const hrefWith = useHrefWith();
  return (
    <div role="group" aria-label="Time range" className="inline-flex rounded-xl border-2 border-line bg-surface p-1">
      {[7, 30, 90].map((d) => (
        <Link key={d} href={hrefWith("range", String(d))} aria-current={d === value ? "true" : undefined}
          className={cx("rounded-lg px-3 py-1.5 text-sm font-bold", d === value ? "bg-primary text-on-primary" : "text-ink-muted hover:text-ink")}>
          {d} days
        </Link>
      ))}
    </div>
  );
}
