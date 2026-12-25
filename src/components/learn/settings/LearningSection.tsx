"use client";

import { FlagTile } from "@/components/learn/FlagTile";
import { Icon } from "@/components/ui/Icon";
import { cx } from "@/lib/cx";
import { COURSES, comingSoon } from "@/lib/course";
import { setCourse, useActiveCourse } from "@/lib/courseStore";
import { BASE_LANGS, BASE_NAMES } from "@/lib/baseLanguage";
import { setBase, useBase } from "@/lib/baseStore";
import { setPaused, setPrefs, useSaved } from "@/lib/progressStore";
import { Chips, Row, Section, Segmented, Switch } from "./shared";

export function LearningSection() {
  const { meta } = useActiveCourse();
  const saved = useSaved();
  const base = useBase();
  return (
    <Section id="learning" title="Learning">
      <Row label="Course" hint={`${meta.language} · ${meta.level} beginner · you speak ${meta.forSpeakers}. Your progress in each course is kept separately.`} stack>
        <ul role="radiogroup" aria-label="Course" className="grid w-full gap-2 sm:grid-cols-2">
          {COURSES.map(({ meta: c }) => {
            const on = c.id === meta.id;
            return (
              <li key={c.id}>
                <button type="button" role="radio" aria-checked={on} onClick={() => setCourse(c.id)} className={cx("flex w-full items-center gap-3 rounded-xl p-3 text-left ring-1 transition-colors", on ? "bg-primary-soft ring-2 ring-primary" : "ring-line hover:bg-surface-2")}>
                  <FlagTile course={c.id} w={40} />
                  <span className="min-w-0"><span className={cx("block", on && "text-accent-ink")}>{c.language}</span><span lang={c.htmlLang} className="block text-[13px] font-bold text-ink-muted">{c.ownName}</span></span>
                  {on && <Icon name="check" size={18} className="ml-auto text-accent-ink" strokeWidth={2.75} />}
                </button>
              </li>
            );
          })}
          {comingSoon(COURSES.map((c) => c.meta.id)).map((p) => (
            <li key={p.id} aria-disabled="true" className="flex items-center gap-3 rounded-xl border-2 border-dashed border-line p-3 text-ink-muted">
              <FlagTile course={p.id} w={40} /><span>{p.language}</span>
              <span className="ml-auto flex items-center gap-2 text-[13px] font-bold"><span lang={p.htmlLang}>{p.ownName}</span><span className="rounded-full bg-surface-2 px-2 py-0.5">Coming soon</span></span>
            </li>
          ))}
        </ul>
      </Row>
      {meta.id === "en" && <Row label="Explained in" hint="The language the English course explains things in" stack><Segmented label="Explained in" value={base} onChange={setBase} options={BASE_LANGS.map((b) => ({ v: b, l: BASE_NAMES[b].own }))} /></Row>}
      <Row label="Goal" hint="Why you’re learning" stack>
        <Chips label="Goal" value={saved.goal} onChange={(g) => setPrefs({ goal: g })} options={[["travel", "Travel"], ["work", "Work"], ["exam", "An exam"], ["abroad", "Moving abroad"], ["family", "Family"], ["school", "School"]].map(([v, l]) => ({ v, l }))} />
      </Row>
      <Row label="Daily goal" hint="A little each day beats a lot once a week">
        <Segmented label="Daily goal" value={saved.dailyGoal} onChange={(m) => setPrefs({ dailyGoal: m })} options={[{ v: 5, l: "5 min" }, { v: 10, l: "10 min" }, { v: 15, l: "15 min" }]} />
      </Row>
      <Row label="Rest day" hint="One day a week that never breaks your streak" stack>
        <Chips label="Rest day" value={saved.restDay} onChange={(d) => setPrefs({ restDay: d })} options={[{ v: -1, l: "None" }, ...["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((l, v) => ({ v, l }))]} />
      </Row>
      <Row label="Pause my streak" hint="Away or unwell? While this is on, missed days never break your streak."><Switch on={saved.paused} onChange={setPaused} label="Pause my streak" /></Row>
      <Row label="Show my streak" hint="Turn it off if streaks add pressure. Your daily goal stays."><Switch on={saved.showStreak} onChange={(v) => setPrefs({ showStreak: v })} label="Show my streak" /></Row>
    </Section>
  );
}
