import type { Ask, BuddyKind, Ex, LangRules, LessonContent, LessonDef, Pair, Phrase } from "./types";

/* ---------- Practice ----------
 *
 * Each lesson's practice climbs from easy to hard:
 *   1. Meet the new phrases one by one. There is no lesson before the
 *      practice, so the first exercise on a phrase has to teach it: it has a
 *      picture, or the phrase shows its meaning when tapped.
 *   2. Match them all.
 *   3. Recall them: fill a gap, tap what you hear, write from the English.
 *   4. Write the very sentence the learner says out loud next.
 * Four times along the way they say a phrase out loud: two they can read,
 * then two they have to remember from the English.
 * A review lesson has met its phrases before, so it goes almost straight to 2.
 *
 * A lesson with a word list starts from its words instead: each word is taught
 * just before the first phrase that needs it, and the matches are of words.
 *
 * Everything is worked out from the phrases and comes out the same every
 * time. Nothing is random: these pages are prerendered, and the browser has
 * to arrive at the same exercises as the server.
 *
 * The same generator serves every course; each language brings its own
 * rules (LangRules): mix-ups, words that are also right, pictures, "and".
 */

/** `before`: phrases from earlier lessons, the most recent lesson first. `later`: phrases of this lesson still to be introduced. */
type Lesson = { idx: number; ph: Phrase[]; speak: Phrase; before: Phrase[]; later?: Phrase[]; words?: Phrase[] };

const bare = (s: string) => s.replace(/[¿?¡!,.]/g, "");
const lower = (s: string) => bare(s).toLowerCase();

/** A phrase as word tiles: no punctuation, and no capital letter to give the first word away. Names keep theirs. */
const tilesOf = (es: string) =>
  es.split(" ").map((w, i, all) => (i === 0 || /[.?!]$/.test(all[i - 1]) || /^[¿¡]/.test(w) ? lower(w) : bare(w)));

const isName = (tile: string) => /^\p{Lu}/u.test(tile);
const isQuestion = (p: Phrase) => p.es.includes("?");

/** Are the words of `a` in `b`, side by side? "Un té" is inside "Para mí, un té". */
const inside = (a: string, b: string) => ` ${lower(b)} `.includes(` ${lower(a)} `);

/** Shuffles the same way every time for the same `seed`. */
function shuffle<T>(list: T[], seed: string): T[] {
  let h = 2166136261;
  for (const ch of seed) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  const out = [...list];
  for (let i = out.length - 1; i > 0; i--) {
    h = Math.imul(h ^ (h >>> 15), 2246822519) ^ (h >>> 13);
    const j = (h >>> 0) % (i + 1);
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/** The first shuffle of `list` that passes `ok`. */
function shuffleUntil<T>(list: T[], seed: string, ok: (x: T[]) => boolean): T[] {
  for (let n = 0; n < 50; n++) {
    const x = shuffle(list, `${seed}${n}`);
    if (ok(x)) return x;
  }
  return list;
}

/** Moves the first one to the end. */
const turn = <T,>(list: T[]) => [...list.slice(1), ...list.slice(0, 1)];

/** Where the right answer goes among three options: spread evenly, without a pattern to spot. */
const spots = [1, 2, 0, 2, 0, 1, 0, 2, 1];
const place = <T,>(answer: T, wrong: T[], n: number) => {
  const at = Math.min(spots[n % spots.length], wrong.length);
  return [...wrong.slice(0, at), answer, ...wrong.slice(at)];
};

function match(phrases: Phrase[]): Ex {
  const pairs = phrases.map((x) => [x.es.replace(/[¿?¡!]/g, ""), x.en] as Pair);
  return { t: "match", pairs, right: apart(pairs), ref: phrases.map((x) => x.es) };
}
/** The English column in an order where no row is already a pair. */
const apart = (pairs: Pair[]) => shuffleUntil(pairs.map((p) => p[1]), pairs[0][0], (x) => x.every((en, i) => en !== pairs[i][1]));

/** A course's lessons, worked out from its phrases and its language rules. */
export function makeLessons({ defs, asks, rules }: { defs: Record<number, LessonDef[]>; asks: Record<number, Ask[]>; rules: LangRules }) {
  const { twins, alsoRight, mixUps, pictures, and } = rules;
  const twinsOf = (es: string) => twins.flatMap(([x, y]) => (x === es ? [y] : y === es ? [x] : []));
  const first = Number(Object.keys(defs)[0] ?? 1);

  /**
   * Phrases to offer next to `p`, the most tempting first: those that share
   * words with it, then others of the same kind (questions with questions, so a
   * question mark gives nothing away), this lesson's before older ones. Phrases
   * still to be introduced come up only when nothing else is as tempting.
   */
  function others(p: Phrase, l: Lesson): Phrase[] {
    const mine = tilesOf(p.es);
    const like = (x: Phrase) => tilesOf(x.es).filter((w) => mine.includes(w)).join("").length + (isQuestion(x) === isQuestion(p) ? 4 : 0) + (l.later?.includes(x) ? 0 : 3);
    const pool = [...l.ph, ...l.before.filter((x) => isQuestion(x) === isQuestion(p))];
    return pool
      .filter((x, i) => x.es !== p.es && !twinsOf(p.es).includes(x.es) && pool.findIndex((y) => y.es === x.es) === i)
      .sort((x, y) => like(y) - like(x));
  }

  /** How alike two neighboring words are. Both missing means both at the edge of their phrase. */
  const near = (a?: string, b?: string) => (a === b ? (a ? 3 : 1) : a && b && mixUps[a]?.includes(b) ? 2 : 0);

  /**
   * Words that don't belong in `es`, the most tempting first: a mix-up such as
   * un/una, then words from similar phrases or from the same place in another
   * ("Buenas tardes" → noches). Only words the learner has met. With `at`, they
   * are alternatives for that one word; without it, they could go anywhere.
   */
  function wrongWords(es: string, n: number, l: Lesson, at?: number): string[] {
    const t = tilesOf(es);
    const slots = at === undefined ? t.map((_, k) => k) : [at];
    const met = [...l.ph, ...l.before];
    const parts = met.map((p) => p.es).filter((x) => inside(x, es));
    const banned = [...t, ...parts.flatMap((x) => [...twinsOf(x).flatMap(tilesOf), ...(alsoRight[x] ?? [])])].map(lower);
    const scores = new Map<string, number>();
    met.forEach((p, k) => {
      const q = tilesOf(p.es);
      const english = lower(p.en).split(" ");
      const similar = q.some((w) => w.length > 3 && t.includes(w));
      q.forEach((w, j) => {
        if (banned.includes(lower(w))) return;
        const fit = Math.max(...slots.map((m) => near(q[j - 1], t[m - 1]) + near(q[j + 1], t[m + 1])));
        // Nobody falls for a word they can read in the English ("taxi"), a stray name or a tiny word in a big gap.
        const silly = (english.includes(lower(w)) ? 3 : 0) + (isName(w) && !slots.some((m) => isName(t[m])) ? 3 : 0) + (w.length > 2 ? 0 : at === undefined ? 1 : 3);
        scores.set(w, Math.max(scores.get(w) ?? -9, fit + (similar ? 3 : 0) + (k < l.ph.length ? 2 : 0) - silly));
      });
    });
    // A gap offers every mix-up for its word. A whole sentence gets one, the likeliest for one of its words: enough to think about.
    const mixes = slots.map((m) => mixUps[lower(t[m])] ?? []);
    const taught = (w: string) => scores.has(w);
    const first = at === undefined ? shuffle(mixes.map((ws) => ws[0]).filter(taught), es).slice(0, 1) : mixes[0].filter(taught);
    const rest = [...scores.keys()].filter((w) => !first.includes(w)).sort((x, y) => scores.get(y)! - scores.get(x)!);
    return [...first, ...rest].slice(0, n);
  }

  /** See it: choose the phrase for an English meaning. Picture cards when the lesson has enough pictures, otherwise text. */
  function see(p: Phrase, n: number, l: Lesson, round: number): Ex {
    const isLater = (x: Phrase) => Number(!!l.later?.includes(x)); // a picture explains itself, so these can fill in
    const cards = pictures[p.es] ? l.ph.filter((x) => pictures[x.es] && x.es !== p.es).sort((x, y) => isLater(x) - isLater(y)) : [];
    const wrong = cards.length > 1 ? [0, 1].map((i) => cards[(round * 2 + i) % cards.length]) : others(p, l).slice(0, 2);
    const options = place(p, wrong, n).map((x) => (cards.length > 1 ? { es: x.es, img: pictures[x.es] } : { es: x.es }));
    return { t: "pick", en: p.en, options, answer: p.es, ref: [p.es] };
  }

  /** Read it: choose the English for a phrase. */
  function read(p: Phrase, n: number, l: Lesson): Ex {
    const o = others(p, l);
    return { t: "choose", prompt: p.es, options: place(p.en, [o[0], o[1 + (n % 2)] ?? o[1]].map((x) => x.en), n), answer: p.en, ref: [p.es] };
  }

  /** Hear it: choose what was said, from the phrases that sound most alike. */
  function hear(p: Phrase, n: number, l: Lesson): Ex {
    // Options have no punctuation, so they don't show which one is a question. The audio does: it plays the phrase as written.
    const say = (x: Phrase) => tilesOf(x.es).join(" ");
    return { t: "listen", audio: p.es, options: place(say(p), others(p, l).slice(0, 2).map(say), n), answer: say(p), ref: [p.es] };
  }

  /** Fill the gap: hides the longest word that the English doesn't give away, as "taxi" or a name would. */
  function gap(p: Phrase, n: number, l: Lesson): Ex {
    const ws = p.es.split(" ");
    const t = tilesOf(p.es);
    const english = lower(p.en).split(" ");
    const size = (w: string) => (isName(w) || english.includes(w) ? 0 : w.length);
    const k = t.reduce((best, w, i) => (size(w) > size(t[best]) ? i : best), 0);
    const [, open, answer, close] = /^([¿¡]*)(.*?)([,.?!]*)$/.exec(ws[k])!;
    const starts = isName(answer) && !isName(t[k]); // the gap opens the sentence
    const wrong = wrongWords(p.es, 2, l, k).map((w) => (starts ? w[0].toUpperCase() + w.slice(1) : w));
    return {
      t: "gap",
      before: ws.slice(0, k).map((w) => `${w} `).join("") + open,
      after: close + ws.slice(k + 1).map((w) => ` ${w}`).join(""),
      options: place(answer, wrong, n),
      answer,
      en: p.en,
      ref: [p.es],
    };
  }

  /**
   * Every word order that is right. Parts split by a comma or full stop can
   * swap ("por favor, un café"), but an "and" (y, et) stays where it is.
   */
  function orders(es: string): string[] {
    const parts = es.split(/(?<=[.,])\s+/).map((x) => tilesOf(x).join(" "));
    const last = parts.length > 1 && parts[parts.length - 1].startsWith(`${and} `) ? [parts.pop()!] : [];
    const first = parts.length > 1 && parts[0].startsWith(`${and} `) ? [and] : [];
    if (first.length) parts[0] = parts[0].slice(and.length + 1);
    const mixed = (p: string[]): string[][] => (p.length < 2 ? [p] : p.flatMap((x, i) => mixed(p.filter((_, k) => k !== i)).map((r) => [x, ...r])));
    return mixed(parts).map((p) => [...first, ...p, ...last].join(" "));
  }

  /** Write it from the English, with two or three tiles that don't belong. */
  function write(p: Phrase, l: Lesson, ref = [p.es]): Ex {
    const t = tilesOf(p.es);
    const tiles = [...t, ...wrongWords(p.es, t.length < 4 ? 3 : 2, l)];
    return { t: "build", es: p.es, en: p.en, tiles: shuffleUntil(tiles, p.es, (x) => t.length < 2 || !` ${x.join(" ")} `.includes(` ${t.join(" ")} `)), answers: orders(p.es), ref };
  }

  /** Tap what you hear: the same tiles, for a phrase that is only heard. */
  const tapHeard = (p: Phrase, l: Lesson): Ex => ({ ...write(p, l), answers: [tilesOf(p.es).join(" ")], heard: true } as Ex);

  /** Meet a word: choose its English. A tap on the word shows the meaning. */
  function meetWord(w: Phrase, n: number, words: Phrase[]): Ex {
    const wrong = shuffle(words.filter((x) => x.en !== w.en), w.es).slice(0, 2);
    return { t: "choose", prompt: w.es, options: place(w.en, wrong.map((x) => x.en), n), answer: w.en, ref: [w.es], fresh: true, word: true };
  }

  /**
   * Words first, then the phrase they make. When the words' meanings add up to
   * the phrase's ("I am" + "tired"), the learner builds it; when they don't
   * ("¿Qué tal?"), the phrase is new in its own right and shows its meaning on a tap.
   */
  function meetWithWords(l: Lesson, words: Phrase[]): Ex[] {
    const out: Ex[] = [];
    const met = new Map<string, Phrase>();
    let unmatched: Phrase[] = [];
    const matchWords = (list: Phrase[]) => out.push({ ...match(list), word: true });
    l.ph.forEach((p, i) => {
      const ws = tilesOf(p.es).map(lower);
      for (const w of words) {
        if (met.has(w.es) || !ws.includes(w.es)) continue;
        out.push(meetWord(w, out.length + l.idx, words));
        met.set(w.es, w);
        unmatched.push(w);
      }
      // Only phrases met so far lend their words, so no tile is a word still to come.
      const now = { ...l, ph: l.ph.slice(0, i + 1) };
      const addsUp = ws.map((w) => met.get(w)?.en ?? "").join(" ").toLowerCase() === lower(p.en);
      out.push({ ...(addsUp ? write(p, now) : read(p, out.length + l.idx, l)), fresh: !l.before.some((x) => x.es === p.es) });
      if (unmatched.length < 6 || i === l.ph.length - 1) return;
      matchWords(unmatched);
      unmatched = [];
    });
    // The last match has the words since the one before, and never fewer than three.
    matchWords([...unmatched, ...words.filter((w) => !unmatched.includes(w)).slice(0, Math.max(0, 3 - unmatched.length))]);
    return out;
  }

  function practice(l: Lesson): Ex[] {
    if (l.words?.length) return withSpeaking([...meetWithWords(l, l.words), ...recallAll(l)], l);
    const out: Ex[] = [];
    const isNew = (p: Phrase) => !l.before.some((x) => x.es === p.es);
    const fresh = l.ph.filter(isNew);
    const known = l.ph.filter((p) => !isNew(p));

    // 1. Meet the new phrases. After every two, one of them comes back in another form.
    fresh.forEach((p, i) => {
      const now = { ...l, later: fresh.slice(i + 2) };
      const round = Math.floor(i / 3);
      // Pictures where there are any, but not three in a row.
      const meet = pictures[p.es] && i % 3 !== 1 ? see(p, out.length + l.idx, now, round) : read(p, out.length + l.idx, now);
      out.push({ ...meet, fresh: true });
      if (i !== 1 && i !== 3) return;
      const one = fresh[i - 1];
      out.push(i === 3 && !pictures[one.es] ? see(one, out.length + l.idx, now, round) : hear(one, out.length + l.idx, now));
    });
    for (const p of known.filter((_, i) => i === 1 || i === 3)) out.push(hear(p, out.length + l.idx, l));

    // 2. Match them all. Of two that mean the same, only one: the other was tested on its own above.
    out.push(match(l.ph.filter((p, i) => !l.ph.slice(0, i).some((x) => twinsOf(p.es).includes(x.es)))));

    return withSpeaking([...out, ...recallAll(l, out.length)], l);
  }

  /** `from`: how many exercises come before these. */
  function recallAll(l: Lesson, from = 0): Ex[] {
    const out: Ex[] = [];
    // 3. Recall. The last sentence, or a longer phrase, covers the phrases inside it; those only fill up the round.
    const left = l.ph.filter((p) => !inside(p.es, l.speak.es));
    const own = left.filter((p) => !left.some((x) => x.es !== p.es && inside(p.es, x.es)));
    const fill = l.ph.filter((p) => !own.includes(p) && p.es !== l.speak.es).reverse();
    const recall = [...own, ...fill.slice(0, Math.max(0, 4 - own.length))];
    // Short phrases to hear and fill in, the longest to write.
    const size = (p: Phrase) => tilesOf(p.es).length * 100 + bare(p.es).length;
    const [heard, ...more] = [...recall].sort((x, y) => size(x) - size(y));
    const gaps = more.splice(0, recall.length > 4 ? 2 : 1);
    const turns = [gaps[0], more[0], heard, gaps[1], ...more.slice(1)];
    for (const p of turns) {
      if (!p) continue;
      out.push(p === heard ? tapHeard(p, l) : gaps.includes(p) ? gap(p, from + out.length + l.idx, l) : write(p, l));
    }

    // 4. The sentence they are about to say.
    const covered = l.ph.filter((p) => inside(p.es, l.speak.es)).map((p) => p.es);
    out.push(write(l.speak, l, covered.includes(l.speak.es) ? [l.speak.es] : covered.length ? covered : others(l.speak, l).filter((x) => l.ph.includes(x)).slice(0, 1).map((x) => x.es)));
    return out;
  }

  /**
   * Puts the spoken turns between the exercises. They are added last, so the
   * other exercises and their recordings stay exactly as they were. The
   * lesson's own sentence is left out: the Speak step ends with it.
   */
  function withSpeaking(list: Ex[], l: Lesson): Ex[] {
    const left = l.ph.filter((p) => p.es !== l.speak.es);
    const after = new Map<number, Ex>();
    const add = (at: number, recall: boolean, ok: (p: Phrase) => boolean) => {
      const p = left.find(ok);
      if (!p || after.has(at)) return false;
      left.splice(left.indexOf(p), 1);
      after.set(at, { t: "say", es: p.es, en: p.en, recall, ref: [p.es] });
      return true;
    };
    const tests = (at: number) => (p: Phrase) => list[at].ref.includes(p.es);
    const matchAt = list.map((e) => e.t).lastIndexOf("match"); // a lesson with a word list has more than one
    // Read it out: straight after an exercise on the same phrase, with others in between.
    let read = 0;
    for (let at = 1; at < matchAt && read < 2; at++) if (!after.has(at - 1) && !after.has(at - 2) && add(at, false, tests(at))) read++;
    // A short start can leave no room, when its second exercise is on the lesson's own sentence: then the first one goes straight after the opening.
    if (!read && add(0, false, tests(0))) read++;
    if (read < 2) add(matchAt, false, () => true);
    // Remember it: not the phrase the exercise before has just shown, nor one with two right translations if there's a choice.
    for (const at of [matchAt + 2, list.length - 2]) {
      const hidden = (p: Phrase) => !tests(at)(p);
      if (!add(at, true, (p) => hidden(p) && !twinsOf(p.es).length)) add(at, true, hidden);
    }
    return list.flatMap((e, at) => (after.has(at) ? [e, after.get(at)!] : [e]));
  }

  /** Phrases from the lessons before this one, the most recent lesson first. */
  const taughtBefore = (unitId: number, idx: number): Phrase[] =>
    Object.entries(defs)
      .flatMap(([u, list]) => list.filter((_, i) => Number(u) < unitId || (Number(u) === unitId && i < idx)))
      .reverse()
      .flatMap((d) => d.phrases);

  function lessonContent(unitId: number, idx: number): LessonContent {
    const list = defs[unitId] ?? defs[first];
    const d = list[Math.min(idx, list.length - 1)];
    const questions = asks[unitId] ?? asks[first];
    // Warm-up: three phrases from the lesson before (or the previous unit's last lesson). The very first lesson has none.
    const prevUnit = defs[unitId - 1];
    const prev = idx > 0 ? list[Math.min(idx - 1, list.length - 1)].phrases : prevUnit ? prevUnit[prevUnit.length - 1].phrases : null;
    return {
      warmUp: prev ? [prev[0], prev[2], prev[4]] : [],
      phrases: d.phrases,
      words: d.words ?? [],
      known: [...d.phrases, ...(d.words ?? []), ...taughtBefore(unitId, idx)],
      speak: d.speak,
      speakTip: d.tip,
      ask: questions[Math.min(idx, questions.length - 1)],
    };
  }

  /** The lesson's practice. It takes a few milliseconds to work out, so ask once, not on every render. */
  function lessonPractice(unitId: number, idx: number): Ex[] {
    const list = defs[unitId] ?? defs[first];
    const at = Math.min(idx, list.length - 1);
    return practice({ idx: at, ph: list[at].phrases, speak: list[at].speak, before: taughtBefore(unitId, at), words: list[at].words });
  }

  /** Every phrase in a unit, for the checkpoint and the unit's practice. */
  function unitPhrases(unitId: number): Phrase[] {
    const seen = new Set<string>();
    return (defs[unitId] ?? []).flatMap((d) => d.phrases).filter((x) => (seen.has(x.es) ? false : (seen.add(x.es), true)));
  }

  const contentCounts = (unitId: number) => ({ lessons: defs[unitId]?.length ?? 0, asks: asks[unitId]?.length ?? 0 });

  return { lessonContent, lessonPractice, unitPhrases, contentCounts };
}

/**
 * The phrases of a match that weren't paired right at the first go: they got a
 * wrong meaning, or it was skipped before they had one. `tried` is every pair
 * the learner tried, in order.
 */
export const shaky = (ex: Extract<Ex, { t: "match" }>, tried: Pair[]): string[] =>
  ex.ref.filter((_, i) => tried.find(([es]) => es === ex.pairs[i][0])?.[1] !== ex.pairs[i][1]);

/**
 * A missed exercise for its second try, with the answers moved so it can't be
 * solved by position. A match comes back with just its shaky phrases, and
 * others to make three: first the ones they were mixed up with.
 */
export function secondTry(ex: Ex, tried: Pair[] = []): Ex {
  switch (ex.t) {
    case "choose":
      return { ...ex, options: turn(ex.options), fresh: false }; // no longer new: the meaning can't be looked up
    case "listen":
    case "gap":
      return { ...ex, options: turn(ex.options) };
    case "pick":
      return { ...ex, options: turn(ex.options) };
    case "build":
      return { ...ex, tiles: turn(ex.tiles) };
    case "match": {
      const again = shaky(ex, tried);
      const mixedUp = ex.ref.filter((_, i) => tried.some(([es, en]) => en === ex.pairs[i][1] && es !== ex.pairs[i][0]));
      const others = [...new Set([...mixedUp, ...ex.ref])].filter((es) => !again.includes(es));
      const ref = turn([...again, ...others.slice(0, Math.max(0, 3 - again.length))]);
      const pairs = ref.map((es) => ex.pairs[ex.ref.indexOf(es)]);
      return { ...ex, pairs, right: apart(pairs), ref };
    }
    default:
      return ex;
  }
}

/**
 * Who does exercise `i` of a lesson. The characters take turns, starting one
 * further along every four steps so nobody always gets the same kind of
 * exercise. Each has a voice of their own, so the recordings
 * (scripts/make-audio.mjs) follow this order too.
 */
export const speakerOf = (i: number): BuddyKind => (["sunny", "pip", "maya", "momo"] as const)[(i + Math.floor(i / 4)) % 4];

/** Who does each exercise of a lesson. Spoken turns and single words are Maya's, who has them all recorded, and don't use up a character's turn. */
export function speakersOf(list: Ex[]): BuddyKind[] {
  let n = 0;
  return list.map((ex) => (ex.t === "say" || ex.word ? "maya" : speakerOf(n++)));
}
