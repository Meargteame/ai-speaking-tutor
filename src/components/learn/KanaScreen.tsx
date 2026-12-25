"use client";

import { useState } from "react";
import { useCourseId } from "@/lib/courseStore";
import { kanaSteps, readingOf } from "@/lib/courses/ja/kana";
import { speak } from "@/lib/speak";
import { cx } from "@/lib/cx";
import { AppPage, panel } from "./ui";

/** The kana track of the Japanese course: the charts, one group per course slot. Tap a kana to hear it. */
export function KanaScreen() {
  const course = useCourseId();
  const [script, setScript] = useState<"hiragana" | "katakana">("hiragana");
  const steps = kanaSteps.filter((s) => s.script === script);
  return (
    <AppPage current="learn">
      <div className="mx-auto w-full max-w-3xl space-y-5">
        <h1 className="font-display text-4xl">Kana</h1>
        {course !== "ja" ? <p className={panel}>The kana track belongs to the Japanese course.</p> : (
          <>
            <p className="text-ink-muted">The kana run beside the units and never block speaking. You can read the lessons in romaji; learn the kana at your own pace. Tap a kana to hear it.</p>
            <div className="flex gap-2" role="tablist">
              {(["hiragana", "katakana"] as const).map((s) => (
                <button key={s} type="button" role="tab" aria-selected={script === s} onClick={() => setScript(s)} className={cx("rounded-xl border-2 border-line px-4 py-2 font-bold capitalize", script === s ? "bg-primary text-on-primary" : "bg-surface")}>{s}</button>
              ))}
            </div>
            {steps.map((s) => (
              <section key={s.id} className={panel}>
                <h2 className="font-bold">{s.title} <span className="ml-2 text-sm font-normal text-ink-muted">with Unit {s.slot === 1 ? "1" : `slot ${s.slot}`}</span></h2>
                <div className="mt-3 flex flex-wrap gap-2">
                  {s.kana.map((k) => (
                    <button key={k} type="button" onClick={() => speak(k)} className="flex min-w-16 flex-col items-center px-2 rounded-xl border-2 border-line bg-surface-2 py-2">
                      <span lang="ja" className="text-3xl whitespace-nowrap">{k}</span>
                      <span className="text-sm text-ink-muted">{readingOf(k)}</span>
                    </button>
                  ))}
                </div>
              </section>
            ))}
          </>
        )}
      </div>
    </AppPage>
  );
}
