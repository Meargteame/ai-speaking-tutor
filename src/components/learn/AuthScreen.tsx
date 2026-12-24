"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Cast } from "@/components/buddy/Cast";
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

/** The Google "G", in Google's own colours (their sign-in button rules ask for this mark unchanged). */
function GoogleG() {
  return (
    <svg aria-hidden="true" viewBox="0 0 48 48" className="size-6 shrink-0">
      <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
      <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
      <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
      <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
    </svg>
  );
}

/** Sign up or sign in with email and password, or with Google. A guest's progress is kept and moves to the account. */
export function AuthScreen({ mode, google = false }: { mode: "sign-up" | "sign-in"; google?: boolean }) {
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

  // Google leaves the page and comes back to callbackURL; same account either way, so one button serves sign-up and sign-in.
  const withGoogle = async () => {
    setError(null);
    setBusy(true);
    const res = await authClient.signIn.social({ provider: "google", callbackURL: nextPath(), errorCallbackURL: window.location.pathname + window.location.search });
    if (res?.error) {
      setBusy(false);
      setError(res.error.message ?? "Google sign-in didn’t work. Try again, or use your email.");
    }
  };

  const other = up ? "/sign-in" : "/sign-up";
  return (
    <main className={cx(pageClass, "grid min-h-dvh place-items-center py-10")}>
      <section className={cx(panel, "w-full max-w-[440px]")}>
        <Link href="/" className="mx-auto mb-2 flex w-fit items-center gap-1.5">
          <Cast kind="maya" mood="talk" className="w-12" />
          <span className="font-display text-2xl text-accent-ink">Voquilo</span>
        </Link>
        <h1 className="text-center font-display text-3xl">{up ? "Create your free account" : "Welcome back"}</h1>
        <p className="mt-1 text-center text-ink-muted">{up ? "Your streak, phrases and place in the course are saved to it." : "Sign in to carry on where you left off."}</p>
        {google && (
          <>
            <button type="button" onClick={withGoogle} disabled={busy} className="mt-6 flex h-14 w-full items-center justify-center gap-3 rounded-2xl border-2 border-line bg-surface text-lg font-bold shadow-[3px_3px_0_var(--color-line)] transition-[translate,box-shadow] enabled:hover:translate-x-[1.5px] enabled:hover:translate-y-[1.5px] enabled:hover:shadow-[1.5px_1.5px_0_var(--color-line)] enabled:active:translate-x-[3px] enabled:active:translate-y-[3px] enabled:active:shadow-none disabled:opacity-60">
              <GoogleG /> Continue with Google
            </button>
            <p aria-hidden="true" className="mt-5 flex items-center gap-3 text-sm text-ink-muted before:h-0.5 before:flex-1 before:bg-line after:h-0.5 after:flex-1 after:bg-line">or with email</p>
          </>
        )}
        <form onSubmit={submit} className={cx("grid gap-3", google ? "mt-4" : "mt-6")}>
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
        {up && (
          <p className="mt-3 text-center text-sm text-ink-muted">
            By creating an account you agree to the <Link href="/terms" className="underline hover:text-ink">terms</Link> and <Link href="/privacy" className="underline hover:text-ink">privacy policy</Link>.
          </p>
        )}
      </section>
    </main>
  );
}
