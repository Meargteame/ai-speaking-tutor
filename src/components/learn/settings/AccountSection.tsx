"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button, buttonClasses } from "@/components/ui/Button";
import { useAccount } from "@/lib/account";
import { usePremium } from "@/lib/premium";
import { authClient } from "@/lib/auth-client";
import { clearDevice } from "@/lib/progressStore";
import { clearLearner } from "@/lib/learnerSync";
import { Row, Section } from "./shared";

/** Download or delete the signed-in learner's account (the server does both; see /api/account). */
function YourData({ email }: { email: string }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [typed, setTyped] = useState("");
  const [busy, setBusy] = useState(false);
  const [problem, setProblem] = useState<string | null>(null);
  const match = typed.trim().toLowerCase() === email.toLowerCase();

  const remove = async () => {
    setBusy(true);
    setProblem(null);
    const res = await fetch("/api/account", { method: "DELETE", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ confirm: typed }) }).catch(() => null);
    if (!res?.ok) {
      const b = (await res?.json().catch(() => ({}))) as { error?: string } | undefined;
      setProblem(b?.error ?? "Couldn’t reach Voquilo. Check your connection and try again.");
      setBusy(false);
      return;
    }
    clearDevice();
    clearLearner();
    await authClient.signOut().catch(() => {});
    router.push("/?deleted=1");
  };

  return (
    <>
      <Row label="Download my data" hint="Everything Voquilo stores about you, as a file you can keep">
        <a href="/api/account" download className={buttonClasses("secondary", "lg")}>Download</a>
      </Row>
      <Row label="Delete my account" hint="Removes your account, progress, friends and Premium for good. This can’t be undone." stack={open}>
        {!open ? <Button variant="secondary" size="lg" onClick={() => setOpen(true)}>Delete account…</Button> : (
          <div className="grid w-full max-w-md gap-2">
            <label htmlFor="confirm-delete" className="text-ink-muted">Type your email, <strong className="text-ink">{email}</strong>, to confirm</label>
            <input id="confirm-delete" type="email" autoComplete="off" value={typed} onChange={(e) => setTyped(e.target.value)} className="h-12 rounded-2xl border border-control bg-surface px-4 text-lg outline-none focus:border-primary" />
            {problem && <p role="alert" className="text-warning">{problem}</p>}
            <span className="flex gap-2">
              <Button variant="ghost" size="lg" disabled={busy} onClick={() => { setOpen(false); setTyped(""); setProblem(null); }}>Cancel</Button>
              <Button variant="danger" size="lg" disabled={!match || busy} onClick={() => void remove()}>{busy ? "Deleting…" : "Delete forever"}</Button>
            </span>
          </div>
        )}
      </Row>
    </>
  );
}

export function AccountSection() {
  const { user, signedIn, pending } = useAccount();
  const premium = usePremium();
  const router = useRouter();
  return (
    <Section id="account" title="Account">
      {pending ? <p className="text-ink-muted">Loading…</p> : signedIn && user ? (
        <>
          <Row label="Name"><span className="text-lg">{user.name}</span></Row>
          <Row label="Plan"><span className={premium ? "inline-flex items-center gap-1 rounded-full bg-warning-soft px-3 py-1 font-bold text-warning" : "text-lg text-ink-muted"}>{premium ? "★ Premium" : "Free"}</span></Row>
          <Row label="Email" hint="Used to sign in"><span className="text-lg">{user.email}</span></Row>
          <Row label="Log out" hint="Your progress stays saved in your account"><Button variant="secondary" size="lg" onClick={async () => { await authClient.signOut(); router.push("/"); }}>Log out</Button></Row>
          <YourData email={user.email} />
        </>
      ) : (
        <Row label="You’re learning as a guest" hint="Create a free account to save your progress and use it on any device">
          <span className="flex flex-wrap gap-2">
            <Link href="/sign-up?next=/settings/account" className={buttonClasses("primary", "lg")}>Create account</Link>
            <Link href="/sign-in?next=/settings/account" className={buttonClasses("secondary", "lg")}>Sign in</Link>
          </span>
        </Row>
      )}
    </Section>
  );
}
