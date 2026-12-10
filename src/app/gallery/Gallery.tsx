"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { Buddy } from "@/components/buddy/Buddy";
import { SpeechBubble } from "@/components/buddy/SpeechBubble";
import { MicButton } from "@/components/conversation/parts";
import { DiffText } from "@/components/home/TopFixCard";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Ring } from "@/components/ui/Ring";
import { diffWords } from "@/lib/diff";
import { useLocale } from "@/hooks/useLocale";

/*
 * Every token and component, rendered twice: once inside data-theme="light"
 * and once inside data-theme="dark". Token overrides are attribute-scoped,
 * so each panel shows its theme regardless of the page theme.
 *
 * Add each new component (and each of its states) to <GallerySections />.
 */

const colorTokens = [
  "bg", "surface", "surface-2", "ink", "ink-muted", "line",
  "primary", "on-primary", "primary-soft",
  "accent", "on-accent", "accent-soft",
  "success", "success-soft", "warning", "warning-soft",
  "danger", "danger-soft", "correction", "correction-soft",
];
const typeSteps = ["4xl", "3xl", "2xl", "xl", "lg", "md", "sm", "xs"];
const spaceSteps = ["1", "2", "3", "4", "6", "8", "12", "16"];
const radii = ["sm", "md", "lg", "xl", "full"];
const shadows = ["sm", "md", "lg"];

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-8 first:mt-0">
      <h3 className="mb-3 text-sm font-semibold text-ink-muted">{title}</h3>
      {children}
    </section>
  );
}

const sampleDiff = diffWords("I keeped everyone updated.", "I kept everyone updated.");

function GallerySections() {
  return (
    <>
      <Section title="Colour">
        <div className="grid grid-cols-4 gap-2">
          {colorTokens.map((name) => (
            <div key={name} className="text-xs">
              <div
                className="h-12 rounded-md border border-line"
                style={{ background: `var(--color-${name})` }}
              />
              <code className="mt-1 block break-all text-ink-muted">{name}</code>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Type scale">
        <div className="flex flex-col gap-1">
          {typeSteps.map((step) => (
            <div key={step} className="flex items-baseline gap-3">
              <code className="w-10 shrink-0 text-xs text-ink-muted">{step}</code>
              <span className="truncate" style={{ fontSize: `var(--text-${step})`, lineHeight: `var(--leading-${step})` }}>
                Speak with confidence
              </span>
            </div>
          ))}
          <p className="mt-2 text-md">
            Tiếng Việt · Português · Español · Bahasa Indonesia
          </p>
        </div>
      </Section>

      <Section title="Spacing">
        <div className="flex flex-col gap-1">
          {spaceSteps.map((step) => (
            <div key={step} className="flex items-center gap-3">
              <code className="w-10 shrink-0 text-xs text-ink-muted">{step}</code>
              <div className="h-3 rounded-sm bg-primary" style={{ width: `var(--space-${step})` }} />
            </div>
          ))}
        </div>
      </Section>

      <Section title="Radius & shadow">
        <div className="flex flex-wrap gap-3">
          {radii.map((r) => (
            <div
              key={r}
              className="flex size-16 items-center justify-center border border-line bg-surface text-xs"
              style={{ borderRadius: `var(--radius-${r})` }}
            >
              {r}
            </div>
          ))}
        </div>
        <div className="mt-3 flex flex-wrap gap-4">
          {shadows.map((s) => (
            <div
              key={s}
              className="flex size-16 items-center justify-center rounded-md bg-surface text-xs"
              style={{ boxShadow: `var(--shadow-${s})` }}
            >
              {s}
            </div>
          ))}
        </div>
      </Section>

      <Section title="Button">
        <div className="flex flex-wrap gap-2">
          <Button>Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="soft">Soft</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="danger">Danger</Button>
          <Button disabled>Disabled</Button>
        </div>
        <Button size="lg" fullWidth className="mt-2">
          Large, full width
        </Button>
        <Button size="xl" fullWidth className="mt-2">
          Extra large (hero actions)
        </Button>
      </Section>

      <Section title="Buddy family">
        <div className="grid grid-cols-4 gap-2">
          <Buddy kind="maya" pose="wave" mood="talk" />
          <Buddy kind="pip" />
          <Buddy kind="sunny" mood="grin" />
          <Buddy kind="momo" mood="calm" />
        </div>
        <Link href="/gallery/characters" className="mt-2 inline-flex min-h-tap items-center font-bold text-accent-ink">
          Every mood and prop ›
        </Link>
      </Section>

      <Section title="Speech bubble & ring">
        <div className="flex flex-wrap items-center gap-6">
          <SpeechBubble className="relative px-4 py-3 shadow-md">
            <p className="font-display text-lg font-bold">I’m Maya! Let’s practise.</p>
          </SpeechBubble>
          <Ring value={7 / 15} size={88} stroke={10}>
            <span className="font-display text-2xl font-extrabold">7</span>
          </Ring>
        </div>
      </Section>

      <Section title="Mic button">
        <div className="flex flex-wrap items-end justify-around gap-4">
          <MicButton status="idle" onClick={() => {}} />
          <MicButton status="listening" onClick={() => {}} />
          <MicButton status="processing" onClick={() => {}} />
        </div>
      </Section>

      <Section title="What we heard → a better way">
        <p lang="en" className="rounded-bubble rounded-br-md bg-bubble-learner px-4 py-3 text-lg">
          <DiffText parts={sampleDiff.heard} />
        </p>
        <p lang="en" className="mt-2 rounded-bubble rounded-bl-md bg-correction-soft px-4 py-3 text-lg">
          <DiffText parts={sampleDiff.better} />
        </p>
      </Section>

      <Section title="Card">
        <div className="flex flex-col gap-3">
          <Card>Raised card: surface + soft violet shadow</Card>
          <Card tone="flat">Flat card: surface + line border</Card>
        </div>
      </Section>
    </>
  );
}

export function Gallery() {
  const { t } = useLocale();

  return (
    <main className="mx-auto w-full max-w-6xl px-4 pt-[calc(var(--safe-top)+var(--space-2))] pb-[calc(var(--safe-bottom)+var(--space-12))]">
      <Link href="/" className="-ml-2 inline-flex min-h-tap items-center rounded-full px-2 text-primary">
        <span aria-hidden="true">‹&nbsp;</span>
        {t.common.back}
      </Link>
      <h1 className="mt-2 font-display text-3xl font-bold">{t.gallery.title}</h1>
      <p className="mt-1 text-ink-muted">{t.gallery.intro}</p>

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        {(["light", "dark"] as const).map((theme) => (
          <div
            key={theme}
            data-theme={theme}
            className="rounded-xl border border-line bg-bg p-4 text-ink"
          >
            <h2 className="mb-4 font-display text-xl font-semibold">{t.gallery[theme]}</h2>
            <GallerySections />
          </div>
        ))}
      </div>
    </main>
  );
}
