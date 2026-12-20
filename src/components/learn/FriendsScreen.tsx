"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { Buddy } from "@/components/buddy/Buddy";
import { Button } from "@/components/ui/Button";
import { ClayIcon } from "@/components/ui/ClayIcon";
import { useAccount } from "@/lib/account";
import { useNow } from "@/lib/clock";
import { cx } from "@/lib/cx";
import { useActiveCourse } from "@/lib/courseStore";
import { useCourse, useSaved, wholeMinutes } from "@/lib/progressStore";
import { AppPage, Banner, panel } from "./ui";

type Friend = { id: string; name: string; hidden: boolean; streak: number | null; longest: number | null; lastDay: string | null; days: Record<string, number> };
type Data = { code: string; friends: Friend[]; nudges: { id: string; name: string }[] };
type Board = "streak" | "week";

const hues = ["#7B52F2", "#38BF93", "#E89A10", "#E4553A", "#3F6FF0", "#C2410C"];
const hueOf = (s: string) => hues[[...s].reduce((n, c) => n + c.charCodeAt(0), 0) % hues.length];

function Initial({ name, size = 44 }: { name: string; size?: number }) {
  return (
    <span aria-hidden="true" className="grid shrink-0 place-items-center rounded-full font-display text-white" style={{ width: size, height: size, background: hueOf(name), fontSize: size * 0.45 }}>
      {name.charAt(0).toUpperCase()}
    </span>
  );
}

function Stat({ icon, n, l }: { icon: "flame" | "target" | "mic" | "chart"; n: string; l: string }) {
  return (
    <div className="flex items-center gap-3 rounded-[20px] border-2 border-line bg-surface px-4 py-3 shadow-[3px_3px_0_var(--color-line)]">
      <ClayIcon name={icon} size={44} />
      <div><p className="font-display text-3xl leading-none">{n}</p><p className="mt-1 text-sm text-ink-muted">{l}</p></div>
    </div>
  );
}

const steps = [
  { t: "Share your code", d: "Send it to someone you’d like to learn with." },
  { t: "They add it", d: "You’re connected straight away, both ways." },
  { t: "Keep each other going", d: "See who has practised today and who is on a roll." },
];

/** Friends and their streaks. Learners see each other's first name and streak only. */
export function FriendsScreen() {
  const { signedIn, pending, name } = useAccount();
  const { today, progress } = useCourse();
  const { meta } = useActiveCourse();
  const mine = useSaved();
  const [data, setData] = useState<Data | null>(null);
  const [state, setState] = useState<"loading" | "ok" | "down">("loading");
  const [code, setCode] = useState("");
  const [msg, setMsg] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [board, setBoard] = useState<Board>("streak");
  const [nudged, setNudged] = useState<string[]>([]);

  const load = useCallback(async () => {
    try {
      const res = await fetch("/api/friends");
      if (!res.ok) { setState("down"); return; }
      setData((await res.json()) as Data);
      setState("ok");
    } catch { setState("down"); }
  }, []);
  // Loading from the server on sign-in is the point of this effect.
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => { if (signedIn) void load(); }, [signedIn, load]);

  const add = async (e: React.FormEvent) => {
    e.preventDefault();
    setMsg(null);
    const res = await fetch("/api/friends", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ code }) });
    const body = (await res.json()) as { error?: string };
    if (!res.ok) { setMsg(body.error === "not-ready" ? "Friends isn’t switched on yet." : body.error ?? "Couldn’t add that friend."); return; }
    setCode("");
    void load();
  };
  const nudge = async (id: string) => { setNudged((n) => [...n, id]); await fetch(`/api/friends?id=${encodeURIComponent(id)}`, { method: "PUT" }); };
  const clearNudges = async () => { await fetch("/api/friends", { method: "PATCH" }); void load(); };
  const remove = async (id: string) => { await fetch(`/api/friends?id=${encodeURIComponent(id)}`, { method: "DELETE" }); void load(); };

  const invite = `Learn ${meta.language} with me on Talkly. Add my friend code: ${data?.code ?? ""}`;
  const share = async () => {
    try {
      if (navigator.share) { await navigator.share({ text: invite }); return; }
      await navigator.clipboard.writeText(invite);
      setCopied(true);
    } catch { /* cancelled */ }
  };

  const now = useNow() ?? 0; // 0 only during the build; the real time fills in on the device
  const localToday = new Date(now - new Date(now).getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  const first = (name ?? "You").split(" ")[0];
  // Minutes in the last 7 days (today and the 6 before it).
  const weekKeys = Array.from({ length: 7 }, (_, n) => new Date(now - n * 86400000 - new Date(now).getTimezoneOffset() * 60000).toISOString().slice(0, 10));
  const weekOf = (days: Record<string, number>) => wholeMinutes(weekKeys.reduce((m, k) => m + (days[k] ?? 0), 0));
  const rows = [
    { id: "me", name: first, streak: progress.streak as number | null, hidden: false, practised: today.practisedToday, me: true, longest: progress.longest as number | null, week: weekOf(mine.days) },
    ...(data?.friends ?? []).map((f) => ({ ...f, practised: !!f.lastDay && f.lastDay === localToday, me: false, week: weekOf(f.days) })),
  ].sort((a, b) => board === "week" ? (a.hidden ? 1 : 0) - (b.hidden ? 1 : 0) || b.week - a.week : (b.streak ?? -1) - (a.streak ?? -1));
  const waiting = (data?.friends ?? []).filter((f) => !f.hidden && f.lastDay !== localToday).length;
  const practisedCount = rows.filter((r) => r.practised).length;

  const stats = (
    <div className="mt-6 grid gap-3 sm:grid-cols-3">
      <Stat icon="flame" n={`${progress.streak}`} l="day streak" />
      <Stat icon="target" n={`${progress.longest}`} l="longest streak" />
      <Stat icon="chart" n={`${today.freezes}`} l={today.freezes === 1 ? "streak freeze" : "streak freezes"} />
    </div>
  );

  const howItWorks = (
    <section className={panel} aria-labelledby="how">
      <h2 id="how" className="font-display text-2xl">How it works</h2>
      <ol className="mt-3 grid gap-3">
        {steps.map((s, i) => (
          <li key={s.t} className="flex gap-3">
            <span className="grid size-8 shrink-0 place-items-center rounded-full bg-primary-soft font-display text-accent-ink">{i + 1}</span>
            <p><strong>{s.t}.</strong> <span className="text-ink-muted">{s.d}</span></p>
          </li>
        ))}
      </ol>
      <p className="mt-4 rounded-xl bg-surface-2 px-4 py-3 text-sm text-ink-muted">Friends only ever see your first name and your streak. Turn that off any time in Settings, and you’ll show as Private.</p>
    </section>
  );

  return (
    <AppPage current="progress" wide>
      <Banner title="Friends" kind="sunny" mood="smile" pose="cheer" note="Streaks are easier together. Add a friend and see who has practised today." />
      {pending ? null : !signedIn ? (
        <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_20rem]">
          <section className={cx(panel, "text-center")}>
            <Buddy kind="sunny" mood="smile" pose="wave" className="mx-auto w-28" />
            <h2 className="mt-2 font-display text-2xl">Sign in to add friends</h2>
            <p className="mt-2 text-ink-muted">Friends are tied to your account so your streak follows you to any device.</p>
            <Link href="/sign-in" className="mt-4 inline-flex h-12 items-center rounded-2xl bg-primary px-6 font-bold text-on-primary shadow-[4px_4px_0_#4a24a6]">Sign in</Link>
          </section>
          {howItWorks}
        </div>
      ) : (
        <>
          {data && data.nudges.length > 0 && (
            <div role="status" className="mt-6 flex flex-wrap items-center gap-3 rounded-2xl border-2 border-primary bg-primary-soft px-5 py-4">
              <Buddy kind="sunny" mood="smile" pose="wave" className="w-14 shrink-0" />
              <p className="min-w-0 flex-1 text-lg"><strong>{data.nudges.map((n) => n.name).join(", ")}</strong> {data.nudges.length === 1 ? "is" : "are"} cheering you on. Do a few minutes today.</p>
              <Link href="/course" className="inline-flex h-11 items-center rounded-2xl bg-primary px-5 font-bold text-on-primary">Practise now</Link>
              <button type="button" onClick={() => { void clearNudges(); }} className="text-sm font-bold text-accent-ink underline">Dismiss</button>
            </div>
          )}
          {stats}
          <div className="mt-6 grid items-start gap-6 lg:grid-cols-[1fr_21rem]">
            <div className="grid gap-6">
              <section className={panel} aria-labelledby="board">
                <div className="flex items-baseline justify-between gap-3">
                  <h2 id="board" className="font-display text-2xl">This week’s streaks</h2>
                  {state === "ok" && rows.length > 1 && <p className="text-sm text-ink-muted">{practisedCount} of {rows.length} practised today{waiting > 0 ? ` · ${waiting} still to go` : ""}</p>}
                </div>
                {state === "ok" && (
                  <div role="radiogroup" aria-label="Ranking" className="mt-3 inline-flex gap-1 rounded-full bg-surface-2 p-1">
                    {([["streak", "Streak"], ["week", "Minutes this week"]] as const).map(([v, l]) => <button key={v} type="button" role="radio" aria-checked={board === v} onClick={() => setBoard(v)} className={cx("h-9 rounded-full px-4 text-[15px] font-bold", board === v ? "bg-primary text-on-primary" : "text-ink-muted hover:text-ink")}>{l}</button>)}
                  </div>
                )}
                {state === "down" ? (
                  <div className="mt-4 rounded-2xl bg-surface-2 px-5 py-5 text-center">
                    <p className="font-display text-xl">Friends is coming online</p>
                    <p className="mt-1 text-ink-muted">We can’t reach the friends service yet. Your own streak is safe. Check back soon.</p>
                    <Button variant="secondary" size="lg" className="mt-3" onClick={() => { setState("loading"); void load(); }}>Try again</Button>
                  </div>
                ) : state === "loading" ? (
                  <p className="mt-4 text-ink-muted">Loading…</p>
                ) : (
                  <ul className="mt-4 grid gap-2">
                    {rows.map((r, i) => (
                      <li key={r.id} className={cx("flex items-center gap-3 rounded-2xl px-4 py-3", r.me ? "bg-primary-soft" : "bg-surface-2")}>
                        <span className="w-5 text-center font-display text-lg text-ink-muted">{i + 1}</span>
                        <Initial name={r.name} />
                        <div className="min-w-0">
                          <p className="truncate font-bold">{r.me ? `${r.name} (you)` : r.name}</p>
                          <p className="text-sm text-ink-muted">{r.hidden ? "Keeps their streak private" : `${r.practised ? "Practised today" : "Not yet today"}${r.longest ? ` · longest ${r.longest}` : ""}`}</p>
                        </div>
                        <span className={cx("ml-auto flex items-center gap-1.5 font-display text-2xl", r.practised ? "text-[#c2410c]" : "text-ink-muted")}>
                          {!r.hidden && <ClayIcon name="flame" size={30} className={r.practised ? "animate-flicker" : "opacity-60"} />}
                          {r.hidden ? "Private" : board === "week" ? <>{r.week}<span className="text-base font-body text-ink-muted"> min</span></> : r.streak ?? 0}
                        </span>
                        {!r.me && !r.hidden && !r.practised && (nudged.includes(r.id) ? <span className="text-sm text-success">Nudged</span> : <Button variant="secondary" size="md" onClick={() => { void nudge(r.id); }}>Nudge</Button>)}
                        {!r.me && <button type="button" onClick={() => { void remove(r.id); }} aria-label={`Remove ${r.name}`} className="grid size-8 place-items-center rounded-full text-ink-muted hover:bg-surface">✕</button>}
                      </li>
                    ))}
                  </ul>
                )}
                {state === "ok" && rows.length === 1 && (
                  <div className="mt-4 flex items-center gap-4 rounded-2xl border-2 border-dashed border-line px-5 py-4">
                    <Buddy kind="pip" mood="smile" pose="wave" className="w-20 shrink-0" />
                    <p className="text-ink-muted"><strong className="text-ink">It’s just you so far.</strong> Share your code and your first friend will appear here with their streak.</p>
                  </div>
                )}
              </section>
              {howItWorks}
            </div>

            <div className="grid gap-6 lg:sticky lg:top-8">
              <section className={panel} aria-labelledby="mycode">
                <h2 id="mycode" className="font-display text-2xl">Invite a friend</h2>
                <p className="mt-1 text-ink-muted">Your code</p>
                <p className="mt-1 rounded-2xl bg-surface-2 py-3 text-center font-display text-4xl tracking-[0.25em]">{data?.code ?? "······"}</p>
                <Button size="xl" fullWidth className="mt-3" disabled={!data} onClick={() => { void share(); }}>{copied ? "Copied. Paste it to a friend" : "Share invite"}</Button>
              </section>
              <section className={panel} aria-labelledby="addcode">
                <h2 id="addcode" className="font-display text-2xl">Have a code?</h2>
                <form onSubmit={add} className="mt-3 grid gap-2">
                  <input value={code} onChange={(e) => setCode(e.target.value.toUpperCase())} maxLength={12} placeholder="Friend’s code" aria-label="Friend’s code" className="h-12 rounded-2xl border border-control bg-surface px-4 text-center text-xl uppercase tracking-widest outline-none focus:border-primary" />
                  <Button type="submit" size="lg" variant="secondary" disabled={code.trim().length < 4}>Add friend</Button>
                </form>
                {msg && <p role="alert" className="mt-3 rounded-xl bg-danger-soft px-4 py-2.5 text-danger">{msg}</p>}
              </section>
            </div>
          </div>
        </>
      )}
    </AppPage>
  );
}
