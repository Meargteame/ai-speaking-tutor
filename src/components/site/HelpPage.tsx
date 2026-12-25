"use client";

import Link from "next/link";
import { cx } from "@/lib/cx";
import { Block, card, Cta, Faq, PageHero, SiteShell, wrap, type QA } from "./Site";

/*
 * Help: the common questions, by topic. Answers follow the landing page's FAQ and the privacy policy; keep them in step.
 * SUPPORT_EMAIL is empty until there's a real inbox, and the "Still stuck?" card only shows once it's set.
 */
const SUPPORT_EMAIL = "";

const topics: { id: string; title: string; items: QA[] }[] = [
  {
    id: "start",
    title: "Getting started",
    items: [
      ["Do I need an account?", "No. Try 2 lessons without one. Then create a free account to keep going through the whole course and its checkpoints. No card needed."],
      ["Where is my progress saved?", "In your account once you sign up. As a guest, your progress stays on your device only."],
      ["Can I use Voquilo like an app?", <>Yes. You can install it on your phone or computer from your browser. <Link href="/install">See how to install it</Link>.</>],
    ],
  },
  {
    id: "speaking",
    title: "Speaking and your microphone",
    items: [
      ["Voquilo can’t hear me. What do I do?", "Check that your browser is allowed to use the microphone: look for the microphone or lock icon next to the address bar. Then try again somewhere quiet."],
      ["What if I can’t talk out loud right now?", "Switch to typing. You still get what we heard and a better way to say it."],
      ["I’m nervous about speaking. Is that okay?", "That’s who we built it for. Choose “Nervous” and Maya slows down and waits longer for you. Mistakes are expected."],
    ],
  },
  {
    id: "plans",
    title: "Plans and paying",
    items: [
      ["Is it really free?", "Yes. Try 2 lessons without an account, then create a free account for the whole course and its checkpoints. No card needed. Premium adds free talk with Maya."],
      ["How do I cancel Premium?", "Anytime in Settings. You keep access until the end of the period you paid for, and yearly plans get a reminder 7 days before renewal."],
      ["Where can I compare the plans?", <>On the <Link href="/pricing">pricing page</Link>.</>],
    ],
  },
  {
    id: "privacy",
    title: "Your account and privacy",
    items: [
      ["Do you keep my recordings?", <>No. Your voice is sent to AI services to check what you said, and Voquilo doesn’t store it. The <Link href="/privacy">privacy policy</Link> has the details.</>],
      ["How do I download or delete my data?", <>Anytime in <Link href="/settings/account">Settings</Link>: you can download everything we have about you, or delete your account.</>],
      ["Maya remembers things I said. Can I remove them?", "Yes. Go to Settings, then What Maya remembers, and delete any fact."],
    ],
  },
];

export function HelpPage() {
  return (
    <SiteShell>
      <PageHero title="How can we help?" kind="momo" mood="listen"
        text="Answers to common questions about lessons, speaking, plans and your account." />

      <Block>
        <nav aria-label="Help topics" className={wrap}>
          <ul className="flex flex-wrap justify-center gap-2">
            {topics.map((t) => (
              <li key={t.id}>
                <a href={`#${t.id}`} className="inline-flex h-11 items-center rounded-full border-2 border-line bg-surface px-5 text-[16px] font-bold shadow-[3px_3px_0_var(--color-line)] hover:bg-surface-2">{t.title}</a>
              </li>
            ))}
          </ul>
        </nav>
      </Block>

      {topics.map((t) => (
        <Block key={t.id}><Faq id={t.id} title={t.title} items={t.items} /></Block>
      ))}

      {SUPPORT_EMAIL && (
        <Block>
          <section className={wrap}>
            <div className={cx(card, "text-center")}>
              <h2 className="font-display text-[28px] font-bold">Still stuck?</h2>
              <p className="mt-2 text-[17px] text-ink-muted">Write to us at <a href={`mailto:${SUPPORT_EMAIL}`} className="font-bold text-primary underline">{SUPPORT_EMAIL}</a>.</p>
            </div>
          </section>
        </Block>
      )}

      <Block><Cta /></Block>
    </SiteShell>
  );
}
