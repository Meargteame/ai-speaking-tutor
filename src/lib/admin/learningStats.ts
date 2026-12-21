/*
 * Learning-quality numbers across all signed-in learners. Pure: give it every
 * learner's synced data, get back funnel, drop-off, checkpoint, story, sound and
 * phrase statistics. (The loader in learning.ts fetches the rows.)
 */
import type { Saved } from "@/lib/progressStore";
import type { Attempt } from "@/lib/checkpointStore";
import type { Session } from "@/lib/talkStore";
import type { StoryStat } from "@/lib/storyStore";
import type { WordStat } from "@/lib/soundStore";
import { DEFAULT_COURSE, getCourse, wordsOf, type Course } from "@/lib/course";
import { lessonsFinished } from "@/lib/engine/learner";


export type LearnerData = {
  saved: Partial<Saved> | null;
  premium: boolean;
  checkpoints?: Record<string, Attempt[]>;
  stories?: Record<string, StoryStat>;
  sounds?: { words?: Record<string, WordStat> };
  talk?: Session[];
};

export type Step = { label: string; count: number };
export type LearningStats = {
  learners: number;
  funnel: Step[];
  lessons: { unit: number; title: string; steps: Step[] }[];
  checkpoints: { unit: number; title: string; tried: number; passed: number; attempts: number; avgScore: number | null; avgHints: number | null; avgFixes: number | null; aiShare: number | null; triesToPass: number | null }[];
  stories: { id: string; title: string; unit: number; readers: number; avgBest: number | null; understood: number; readAloud: number }[];
  sounds: { id: string; title: string; learners: number; tries: number; accuracy: number | null; struggling: number }[];
  fixes: { phrase: string; en: string; times: number; learners: number; example: string }[];
  missed: { phrase: string; en: string; misses: number; learners: number }[];
};

const MIN_TRIES = 3;
const norm = (s: string) => s.toLowerCase().replace(/[¡!¿?.,;:"“”]/g, "").replace(/\s+/g, " ").trim();
const avg = (xs: number[]) => (xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : null);

/** Stats for one course: give it each learner's data for that course (see learning.ts). */
export function summarizeLearning(all: LearnerData[], course: Course = getCourse(DEFAULT_COURSE)): LearningStats {
  const { units, stories, drills } = course;
  const saved = all.map((l) => ({ unitsDone: [], lessonsDone: {}, cards: {}, ...(l.saved ?? {}) }) as Saved);
  const finished = saved.map((s) => lessonsFinished(s, units));

  const funnel: Step[] = [
    { label: course.meta.id === DEFAULT_COURSE ? "Signed up" : `Started ${course.meta.language}`, count: all.length },
    { label: "Finished a lesson", count: finished.filter((n) => n >= 1).length },
    { label: "Finished 3 lessons", count: finished.filter((n) => n >= 3).length },
    { label: `Passed Unit 1 checkpoint`, count: saved.filter((s) => s.unitsDone.includes(1)).length },
    { label: "Passed every unit (A1)", count: saved.filter((s) => units.every((u) => s.unitsDone.includes(u.id))).length },
    { label: "Premium", count: all.filter((l) => l.premium).length },
  ];

  const lessons = units.map((u) => ({
    unit: u.id, title: u.title,
    steps: u.lessons.map((title, i) => ({ label: title, count: saved.filter((s) => s.unitsDone.includes(u.id) || (s.lessonsDone[u.id] ?? 0) > i).length })),
  }));

  const checkpoints = units.map((u) => {
    const per = all.map((l, i) => ({ list: l.checkpoints?.[u.id] ?? [], passed: saved[i].unitsDone.includes(u.id) }));
    const tried = per.filter((p) => p.list.length > 0);
    const attempts = tried.flatMap((p) => p.list);
    const passTries = tried.filter((p) => p.passed).map((p) => p.list.findIndex((a) => a.score >= 60) + 1).filter((n) => n > 0);
    return {
      unit: u.id, title: u.title,
      tried: tried.length,
      passed: per.filter((p) => p.passed).length,
      attempts: attempts.length,
      avgScore: avg(attempts.map((a) => a.score)),
      avgHints: avg(attempts.map((a) => a.hints)),
      avgFixes: avg(attempts.map((a) => a.fixes)),
      aiShare: attempts.length ? (attempts.filter((a) => a.ai).length / attempts.length) * 100 : null,
      triesToPass: avg(passTries),
    };
  });

  const storyRows = stories.map((st) => {
    const stats = all.map((l) => l.stories?.[st.id]).filter((s): s is StoryStat => !!s && s.tries > 0);
    return {
      id: st.id, title: st.title, unit: st.unit,
      readers: stats.length,
      avgBest: avg(stats.map((s) => Math.max(0, s.best))),
      understood: stats.filter((s) => s.best >= 67).length,
      readAloud: stats.filter((s) => s.readAloud > 0).length,
    };
  });

  const soundRows = drills.map((d) => {
    const words = new Set(wordsOf(d).map((w) => norm(w.es)));
    let tries = 0, right = 0, learners = 0, struggling = 0;
    for (const l of all) {
      const mine = Object.entries(l.sounds?.words ?? {}).filter(([w]) => words.has(norm(w))).map(([, s]) => s);
      const t = mine.reduce((n, s) => n + s.tries, 0), r = mine.reduce((n, s) => n + s.right, 0);
      if (t === 0) continue;
      learners++; tries += t; right += r;
      if (t >= MIN_TRIES && r / t < 0.6) struggling++;
    }
    return { id: d.id, title: d.title, learners, tries, accuracy: tries ? (right / tries) * 100 : null, struggling };
  });

  const fixMap = new Map<string, { phrase: string; en: string; times: number; who: Set<number>; example: string }>();
  all.forEach((l, i) => {
    for (const s of l.talk ?? []) for (const f of s.fixes ?? []) {
      const k = norm(f.tryInstead);
      if (!k) continue;
      const e = fixMap.get(k) ?? { phrase: f.tryInstead, en: f.en, times: 0, who: new Set<number>(), example: f.youSaid };
      e.times++; e.who.add(i);
      fixMap.set(k, e);
    }
  });
  const fixes = [...fixMap.values()].sort((a, b) => b.who.size - a.who.size || b.times - a.times).slice(0, 15)
    .map((e) => ({ phrase: e.phrase, en: e.en, times: e.times, learners: e.who.size, example: e.example }));

  const missMap = new Map<string, { phrase: string; en: string; misses: number; learners: number }>();
  for (const s of saved) for (const c of Object.values(s.cards ?? {})) {
    if (!c?.misses) continue;
    const k = norm(c.es);
    const e = missMap.get(k) ?? { phrase: c.es, en: c.en, misses: 0, learners: 0 };
    e.misses += c.misses; e.learners++;
    missMap.set(k, e);
  }
  const missed = [...missMap.values()].sort((a, b) => b.learners - a.learners || b.misses - a.misses).slice(0, 15);

  return { learners: all.length, funnel, lessons, checkpoints, stories: storyRows, sounds: soundRows, fixes, missed };
}
