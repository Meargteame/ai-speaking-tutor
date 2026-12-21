import type { Ask, CheckpointDef, Course, CourseData, Guide, LessonDef, Phrase, Unit } from "./types";

/*
 * A course with draft units added after its live ones, in memory only: for
 * the content tools (recording audio for drafts before they go live). The
 * files in src/lib/courses/ are not touched; `npm run content:draft -- --apply`
 * is still how a draft goes live, and builds the same shapes as here.
 */

/** A draft as content:draft writes it (content/drafts/<course>/unit-N.json). */
export type DraftUnit = {
  id: number;
  unit: { title: string; goal: string; example: string; canDo: string; icon: Unit["icon"] };
  lessons: { title: string; phrases: Phrase[]; speak: Phrase; tip: string; ask: Ask }[];
  twins: string[][];
  alsoRight: { phrase: string; words: string[] }[];
  checkpoint: Omit<CheckpointDef, "tint">;
  guide: Guide;
};

/** Empty optional text ("") means "none" in a draft. */
function clean<T>(v: T): T {
  if (Array.isArray(v)) return v.map(clean) as T;
  if (!v || typeof v !== "object") return v;
  return Object.fromEntries(Object.entries(v).filter(([, x]) => x !== "").map(([k, x]) => [k, clean(x)])) as T;
}

/** `data` with `drafts` added as its next units, in order. */
export function addDrafts(data: CourseData, drafts: DraftUnit[]): CourseData {
  const out: CourseData = {
    ...data,
    units: [...data.units],
    defs: { ...data.defs },
    asks: { ...data.asks },
    checkpoints: { ...data.checkpoints },
    guides: { ...data.guides },
    rules: { ...data.rules, twins: [...data.rules.twins], alsoRight: { ...data.rules.alsoRight } },
  };
  for (const raw of drafts) {
    const d = clean(raw);
    const { icon, ...about } = d.unit;
    out.units.push({ id: d.id, ...about, status: "locked", lessons: d.lessons.map((l) => l.title), lessonsDone: 0, icon } as Unit);
    out.defs[d.id] = d.lessons.map((l): LessonDef => ({ speak: l.speak, tip: l.tip, phrases: l.phrases }) as LessonDef);
    out.asks[d.id] = d.lessons.map((l) => l.ask);
    out.checkpoints[d.id] = { ...d.checkpoint, tint: "var(--tint-blue)" } as CheckpointDef;
    out.guides[d.id] = d.guide;
    out.rules.twins.push(...d.twins.filter((t): t is [string, string] => t.length === 2));
    for (const a of d.alsoRight) out.rules.alsoRight[a.phrase] = [...(out.rules.alsoRight[a.phrase] ?? []), ...a.words];
  }
  return out;
}

export type { Course };
