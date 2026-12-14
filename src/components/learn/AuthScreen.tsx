"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Buddy } from "@/components/buddy/Buddy";
import { pageClass } from "@/components/layout/AppNav";
import { Button } from "@/components/ui/Button";
import { authClient } from "@/lib/auth-client";
import { cx } from "@/lib/cx";
import { panel } from "./ui";

/** Where to go after signing in: the ?next= path, if it's one of ours. */
function nextPath() {
  const n = new URLSearchParams(window.location.search).get("next");
  return n && n.startsWith("/") && !n.startsWith("//") ? n : "/course";
}

const field = "h-14 w-full rounded-2xl border border-control bg-surface px-4 text-lg outline-none focus:border-primary";

/** Sign up or sign in with email and password. A guest's progress is kept and moves to the account. */
export function AuthScreen({ mode }: { mode: "sign-up" | "sign-in" }) {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const up = mode === "sign-up";

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setBusy(true);
    const res = up
      ? await authClient.signUp.email({ name: name.trim(), email: email.trim(), password })
      : await authClient.signIn.email({ email: email.trim(), password });
    setBusy(false);
    if (res.error) {
      setError(res.error.message ?? (up ? "We couldn’t create your account. Try again." : "That email and password don’t match."));
      return;
    }
    router.push(nextPath());
  };

  const other = up ? "/sign-in" : "/sign-up";
  return (
    <main className={cx(pageClass, "grid min-h-dvh place-items-center py-10")}>
      <section className={cx(panel, "w-full max-w-[440px]")}>
        <Link href="/" className="mx-auto mb-2 flex w-fit items-center gap-1.5">
          <Buddy kind="maya" blink={false} className="w-12" />
          <span className="font-display text-2xl text-accent-ink">Talkly</span>
        </Link>
        <h1 className="text-center font-display text-3xl">{up ? "Create your free account" : "Welcome back"}</h1>
        <p className="mt-1 text-center text-ink-muted">{up ? "Your streak, phrases and place in the course are saved to it." : "Sign in to carry on where you left off."}</p>
        <form onSubmit={submit} className="mt-6 grid gap-3">
          {up && (
            <label className="grid gap-1.5">
              <span className="text-sm font-bold">Your first name</span>
              <input required autoComplete="given-name" value={name} onChange={(e) => setName(e.target.value)} className={field} />
            </label>
          )}
          <label className="grid gap-1.5">
            <span className="text-sm font-bold">Email</span>
            <input required type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} className={field} />
          </label>
          <label className="grid gap-1.5">
            <span className="text-sm font-bold">Password</span>
            <input required type="password" minLength={8} autoComplete={up ? "new-password" : "current-password"} value={password} onChange={(e) => setPassword(e.target.value)} className={field} />
            {up && <span className="text-sm text-ink-muted">At least 8 characters.</span>}
          </label>
          {error && <p role="alert" className="rounded-xl bg-danger-soft px-4 py-2.5 text-danger">{error}</p>}
          <Button type="submit" size="xl" fullWidth disabled={busy} className="mt-2">{busy ? "One moment…" : up ? "Create account" : "Sign in"}</Button>
        </form>
        <p className="mt-5 text-center text-ink-muted">
          {up ? "Already have an account? " : "New here? "}
          <Link href={other} className="font-bold text-accent-ink" onClick={(e) => { e.preventDefault(); router.push(other + window.location.search); }}>{up ? "Sign in" : "Create one"}</Link>
        </p>
      </section>
    </main>
  );
}
