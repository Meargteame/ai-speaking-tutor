import type { BuddyKind } from "@/components/buddy/Buddy";
import type { Ex, Pair, Phrase } from "./course";

/*
 * Lesson content for the three V1 units. Each lesson is six phrases, one
 * phrase to say out loud, and one question from Maya to answer in your own
 * words. The practice exercises are built from the phrases (see "Practice"
 * below), so every lesson has the same shape.
 *
 * scripts/make-audio.mjs loads this file with plain Node, so it can only
 * import types.
 */

/**
 * "Answer the tutor": Maya asks a real question and the learner answers in
 * their own words. Any answer that fits one of `accept` counts: words to find
 * (accents and case ignored), where "_" stands for any word the learner
 * chooses, as in "soy de _" (any country).
 */
export type Ask = {
  q: string;
  en: string;
  accept: string[];
  /** A model answer; "…" marks where the learner's own details go. */
  hint: string;
  /** What to try after a miss. */
  tip: string;
  /** Maya's reply to a good answer. */
  reply: string;
  replyEn: string;
  /** The answer is the learner's name: the hint can use it. */
  own?: "name";
};

export type LessonContent = {
  warmUp: Phrase[];
  phrases: Phrase[];
  /** Every phrase met so far, this lesson's first. Wrong answers can come from any of them. */
  known: Phrase[];
  speak: Phrase;
  speakTip: string;
  ask: Ask;
};

const p = (es: string, en: string): Phrase => ({ es, en });

type Def = { speak: Phrase; tip: string; phrases: Phrase[] };

const drinks = ["cafe", "te", "agua"];
const food = ["bocadillo", "ensalada", "tortilla"];
const directions = ["derecha", "izquierda", "todo recto", "cerca", "lejos"];

/** One question per lesson, in lesson order. */
const asks: Record<number, Ask[]> = {
  1: [
    { q: "¡Hola! Buenos días.", en: "Hi! Good morning.", accept: ["hola", "buenos dias", "buenas tardes", "buenas noches"], hint: "¡Hola! Buenos días.", tip: "Greet her back: “Hola” or “Buenos días”.", reply: "¡Muy bien! Hasta luego.", replyEn: "Very good! See you later." },
    { q: "Me llamo Maya. ¿Cómo te llamas?", en: "My name is Maya. What is your name?", accept: ["me llamo _", "soy _", "mi nombre es _"], hint: "Me llamo …", tip: "Start with “Me llamo…”, then your name.", reply: "¡Mucho gusto!", replyEn: "Nice to meet you!", own: "name" },
    { q: "¿De dónde eres?", en: "Where are you from?", accept: ["soy de _", "vivo en _"], hint: "Soy de …", tip: "Start with “Soy de…”, then your country.", reply: "¡Qué bien!", replyEn: "How nice!" },
    { q: "¡Hola! ¿Qué tal?", en: "Hi! How are you?", accept: ["bien", "mas o menos", "estoy _", "cansado", "cansada", "regular", "mal"], hint: "Muy bien, gracias. ¿Y tú?", tip: "Say how you are: “Muy bien”, “Más o menos”…", reply: "Yo estoy muy bien, gracias.", replyEn: "I am very well, thank you." },
  ],
  2: [
    { q: "¡Hola! ¿Qué quieres beber?", en: "Hi! What would you like to drink?", accept: drinks, hint: "Un café, por favor.", tip: "Choose a drink: “Un café”, “Un té” or “Un agua”.", reply: "¡Muy bien! Ahora mismo.", replyEn: "Very good! Right away." },
    { q: "¿Y para comer?", en: "And to eat?", accept: food, hint: "Una tortilla, por favor.", tip: "Choose some food: “Un bocadillo”, “Una ensalada” or “Una tortilla”.", reply: "¡Perfecto!", replyEn: "Perfect!" },
    { q: "Aquí tiene su café. ¿Algo más?", en: "Here is your coffee. Anything else?", accept: ["cuanto es", "cuanto cuesta"], hint: "No, gracias. ¿Cuánto es?", tip: "Ask the price: “¿Cuánto es?”", reply: "Son dos euros.", replyEn: "That is two euros." },
    { q: "Son seis euros. ¿Con tarjeta o en efectivo?", en: "That is six euros. By card or in cash?", accept: ["tarjeta", "efectivo"], hint: "Pago con tarjeta.", tip: "Say how you will pay: “Pago con tarjeta” or “Pago en efectivo”.", reply: "¡Gracias! Aquí tiene.", replyEn: "Thank you! Here you are." },
    { q: "Buenas tardes. ¿Qué desea?", en: "Good afternoon. What would you like?", accept: [...drinks, ...food], hint: "Un té y un bocadillo, por favor.", tip: "Order something: a drink, some food, or both.", reply: "¡Muy bien! Ahora mismo.", replyEn: "Very good! Right away." },
  ],
  3: [
    { q: "¿Adónde vas?", en: "Where are you going?", accept: ["voy a _", "voy al _", "a la _", "al _"], hint: "Voy a la estación.", tip: "Start with “Voy a…”, then a place.", reply: "¡Muy bien! Hasta luego.", replyEn: "Very good! See you later." },
    { q: "Perdone, ¿dónde está el museo?", en: "Excuse me, where is the museum?", accept: directions, hint: "Todo recto, a la derecha.", tip: "Give a direction: “A la derecha”, “A la izquierda” or “Todo recto”.", reply: "¡Muchas gracias!", replyEn: "Thank you very much!" },
    { q: "Hola, ¿necesitas ayuda?", en: "Hi, do you need help?", accept: ["donde esta _"], hint: "Sí. ¿Dónde está la estación?", tip: "Ask where a place is: “¿Dónde está…?”", reply: "Está cerca. Todo recto.", replyEn: "It is near. Straight ahead." },
    { q: "Buenos días. ¿Qué desea?", en: "Good morning. What would you like? (at the ticket office)", accept: ["billete"], hint: "Un billete, por favor.", tip: "Ask for a ticket: “Un billete, por favor”.", reply: "Aquí tiene. Son dos euros.", replyEn: "Here you are. That is two euros." },
    { q: "¿Está lejos el banco?", en: "Is the bank far?", accept: directions, hint: "No, está cerca. Todo recto.", tip: "Say if it is near or far: “Está cerca” or “Está lejos”.", reply: "¡Gracias!", replyEn: "Thank you!" },
  ],
};

const defs: Record<number, Def[]> = {
  1: [
    { speak: p("Hola, buenos días", "Hello, good morning"), tip: "The “h” in “hola” is silent: O-la. Hear it slowly, then try again.", phrases: [p("Hola", "Hello"), p("Buenos días", "Good morning"), p("Buenas tardes", "Good afternoon"), p("Buenas noches", "Good evening"), p("Hasta luego", "See you later"), p("Adiós", "Goodbye")] },
    { speak: p("Me llamo Ana. Mucho gusto.", "My name is Ana. Nice to meet you."), tip: "The double “ll” in “llamo” sounds like a “y”: YA-mo. Hear it slowly, then try again.", phrases: [p("Me llamo Ana", "My name is Ana"), p("¿Cómo te llamas?", "What is your name?"), p("Soy Carlos", "I am Carlos"), p("Mucho gusto", "Nice to meet you"), p("Encantada", "Pleased to meet you"), p("¿Y tú?", "And you?")] },
    { speak: p("Soy de Kenia", "I am from Kenya"), tip: "Keep “de” short and soft, almost “the”. Hear it slowly, then try again.", phrases: [p("¿De dónde eres?", "Where are you from?"), p("Soy de Kenia", "I am from Kenya"), p("Soy de Inglaterra", "I am from England"), p("Vivo en Londres", "I live in London"), p("Hablo inglés", "I speak English"), p("Hablo un poco de español", "I speak a little Spanish")] },
    { speak: p("Muy bien, gracias. ¿Y tú?", "Very well, thank you. And you?"), tip: "Let your voice rise on “¿Y tú?”, like a question. Hear it slowly, then try again.", phrases: [p("¿Qué tal?", "How are you?"), p("Muy bien, gracias", "Very well, thank you"), p("Estoy bien", "I am well"), p("Más o menos", "So-so"), p("Estoy cansada", "I am tired"), p("¿Y tú?", "And you?")] },
  ],
  2: [
    { speak: p("Un café, por favor", "A coffee, please"), tip: "The stress falls on the last sound of “café”: ca-FÉ. Hear it slowly, then try again.", phrases: [p("Un café", "A coffee"), p("Un té", "A tea"), p("Un agua", "A water"), p("Por favor", "Please"), p("Un café, por favor", "A coffee, please"), p("Para mí, un té", "For me, a tea")] },
    { speak: p("Quiero un bocadillo", "I would like a sandwich"), tip: "The “qu” is a hard k sound: KIE-ro. Hear it slowly, then try again.", phrases: [p("Un bocadillo", "A sandwich"), p("Una ensalada", "A salad"), p("Una tortilla", "An omelette"), p("Quiero un bocadillo", "I would like a sandwich"), p("Para comer, una tortilla", "To eat, an omelette"), p("Y para mí, una ensalada", "And for me, a salad")] },
    { speak: p("¿Cuánto es, por favor?", "How much is it, please?"), tip: "Let your voice rise at the end, like a question. Hear it slowly, then try again.", phrases: [p("¿Cuánto cuesta?", "How much is it?"), p("¿Cuánto es?", "How much is the total?"), p("Son seis euros", "That is six euros"), p("Cuesta dos euros", "It costs two euros"), p("Es muy caro", "It is very expensive"), p("Es barato", "It is cheap")] },
    { speak: p("Pago con tarjeta", "I pay by card"), tip: "The “j” in “tarjeta” is a soft breath from the throat. Hear it slowly, then try again.", phrases: [p("La cuenta, por favor", "The bill, please"), p("Pago con tarjeta", "I pay by card"), p("Pago en efectivo", "I pay in cash"), p("¿Puedo pagar con tarjeta?", "Can I pay by card?"), p("Aquí tiene", "Here you are"), p("Quédese con el cambio", "Keep the change")] },
    { speak: p("Un té y un bocadillo, por favor", "A tea and a sandwich, please"), tip: "Keep it smooth: one breath for the whole order. Hear it slowly, then try again.", phrases: [p("Un café, por favor", "A coffee, please"), p("Quiero un bocadillo", "I would like a sandwich"), p("¿Cuánto es?", "How much is the total?"), p("La cuenta, por favor", "The bill, please"), p("Pago con tarjeta", "I pay by card"), p("Muchas gracias", "Thank you very much")] },
  ],
  3: [
    { speak: p("Voy a la estación", "I am going to the station"), tip: "“Estación” stresses the last sound: es-ta-CIÓN. Hear it slowly, then try again.", phrases: [p("La estación", "The station"), p("El banco", "The bank"), p("La farmacia", "The pharmacy"), p("El museo", "The museum"), p("La plaza", "The square"), p("Voy a la estación", "I am going to the station")] },
    { speak: p("Gire a la derecha", "Turn right"), tip: "The “r” in “derecha” is one quick tap of the tongue, like the “tt” in American “butter”. Hear it slowly, then try again.", phrases: [p("A la derecha", "To the right"), p("A la izquierda", "To the left"), p("Todo recto", "Straight ahead"), p("Gire a la derecha", "Turn right"), p("Está cerca", "It is near"), p("Está lejos", "It is far")] },
    { speak: p("¿Dónde está la estación?", "Where is the station?"), tip: "Say “dónde” with a strong start: DÓN-de. Hear it slowly, then try again.", phrases: [p("¿Dónde está la estación?", "Where is the station?"), p("¿Dónde está el banco?", "Where is the bank?"), p("Perdone, ¿dónde está el hotel?", "Excuse me, where is the hotel?"), p("¿Está lejos?", "Is it far?"), p("¿Está cerca?", "Is it near?"), p("No entiendo", "I do not understand")] },
    { speak: p("Un billete, por favor", "A ticket, please"), tip: "The double “ll” sounds like a “y”: bi-YE-te. Hear it slowly, then try again.", phrases: [p("El autobús", "The bus"), p("El tren", "The train"), p("El taxi", "The taxi"), p("Un billete, por favor", "A ticket, please"), p("¿A qué hora sale el tren?", "What time does the train leave?"), p("¿Cuánto cuesta el billete?", "How much is the ticket?")] },
    { speak: p("Perdone, ¿dónde está el banco?", "Excuse me, where is the bank?"), tip: "Slow down at the comma, then finish the question. Hear it slowly, then try again.", phrases: [p("¿Dónde está la estación?", "Where is the station?"), p("A la derecha", "To the right"), p("Todo recto", "Straight ahead"), p("¿Está lejos?", "Is it far?"), p("Un billete, por favor", "A ticket, please"), p("Muchas gracias", "Thank you very much")] },
  ],
};

/** How many lessons and questions a unit really has (0 when it has none), for the content check. */
export const contentCounts = (unitId: number) => ({ lessons: defs[unitId]?.length ?? 0, asks: asks[unitId]?.length ?? 0 });

/** Every phrase in a unit, for the checkpoint and the unit's practice. */
export function unitPhrases(unitId: number): Phrase[] {
  const seen = new Set<string>();
  return (defs[unitId] ?? []).flatMap((d) => d.phrases).filter((x) => (seen.has(x.es) ? false : (seen.add(x.es), true)));
}

/** Phrases with a picture in public/words, for the "Which one of these is…?" exercise. */
export const pictures: Record<string, string> = {
  "Buenos días": "buenos-dias", "Buenas tardes": "buenas-tardes", "Buenas noches": "buenas-noches",
  "Un café": "cafe", "Un té": "te", "Un agua": "agua",
  "Un bocadillo": "bocadillo", "Una ensalada": "ensalada", "Una tortilla": "tortilla",
  "La estación": "estacion", "El banco": "banco", "La farmacia": "pharmacy", "El museo": "museo", "La plaza": "plaza",
  "A la derecha": "derecha", "A la izquierda": "izquierda", "Todo recto": "recto",
  "El autobús": "autobus", "El tren": "tren", "El taxi": "taxi",
};

/* ---------- Practice ----------
 *
 * Each lesson's practice climbs from easy to hard:
 *   1. Meet the new phrases one by one. There is no lesson before the
 *      practice, so the first exercise on a phrase has to teach it: it has a
 *      picture, or the phrase shows its meaning when tapped.
 *   2. Match them all.
 *   3. Recall them: fill a gap, tap what you hear, write from the English.
 *   4. Write the very sentence the learner says out loud next.
 * A review lesson has met its phrases before, so it goes almost straight to 2.
 *
 * Everything is worked out from the phrases and comes out the same every
 * time. Nothing is random: these pages are prerendered, and the browser has
 * to arrive at the same exercises as the server.
 */

/** Phrases an English speaker could translate the same way. Never a wrong answer for each other. */
const twins: [string, string][] = [["Mucho gusto", "Encantada"], ["¿Cuánto cuesta?", "¿Cuánto es?"]];
const twinsOf = (es: string) => twins.flatMap(([x, y]) => (x === es ? [y] : y === es ? [x] : []));

/** Words that would also make a right sentence, so they are never offered as wrong ones. */
const alsoRight: Record<string, string[]> = {
  "Me llamo Ana": ["soy"],
  "Soy Carlos": ["llamo"],
  "Muy bien, gracias": ["estoy"],
  "Estoy bien": ["muy"],
  "Pago en efectivo": ["con"],
  "Son seis euros": ["cuesta"],
  "Cuesta dos euros": ["son"],
};

/** Words learners really do mix up, the likeliest first: the best wrong answers, once they have been taught. */
const mixUps: Record<string, string[]> = {
  un: ["una"], una: ["un"], el: ["la"], la: ["el"], buenos: ["buenas"], buenas: ["buenos"],
  me: ["te"], te: ["me"], soy: ["estoy"], estoy: ["soy", "hablo"], es: ["son"], son: ["es"], está: ["es"],
  por: ["para"], para: ["por"], de: ["en"], en: ["de"], con: ["en"],
  dónde: ["cómo", "qué"], cuánto: ["cómo", "qué"], gracias: ["favor", "tardes"], entiendo: ["hablo", "quiero"],
  vivo: ["soy", "hablo"],
};

/** `before`: phrases from earlier lessons, the most recent lesson first. `later`: phrases of this lesson still to be introduced. */
type Lesson = { idx: number; ph: Phrase[]; speak: Phrase; before: Phrase[]; later?: Phrase[] };

const bare = (s: string) => s.replace(/[¿?¡!,.]/g, "");
const lower = (s: string) => bare(s).toLowerCase();

/** A phrase as word tiles: no punctuation, and no capital letter to give the first word away. Names keep theirs. */
const tilesOf = (es: string) =>
  es.split(" ").map((w, i, all) => (i === 0 || /[.?!]$/.test(all[i - 1]) || /^[¿¡]/.test(w) ? lower(w) : bare(w)));

const isName = (tile: string) => /^[A-ZÁÉÍÓÚÑ]/.test(tile);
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

/** How alike two neighbouring words are. Both missing means both at the edge of their phrase. */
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

/** See it: choose the Spanish for an English phrase. Picture cards when the lesson has enough pictures, otherwise text. */
function see(p: Phrase, n: number, l: Lesson, round: number): Ex {
  const isLater = (x: Phrase) => Number(!!l.later?.includes(x)); // a picture explains itself, so these can fill in
  const cards = pictures[p.es] ? l.ph.filter((x) => pictures[x.es] && x.es !== p.es).sort((x, y) => isLater(x) - isLater(y)) : [];
  const wrong = cards.length > 1 ? [0, 1].map((i) => cards[(round * 2 + i) % cards.length]) : others(p, l).slice(0, 2);
  const options = place(p, wrong, n).map((x) => (cards.length > 1 ? { es: x.es, img: pictures[x.es] } : { es: x.es }));
  return { t: "pick", en: p.en, options, answer: p.es, ref: [p.es] };
}

/** Read it: choose the English for a Spanish phrase. */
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

function match(phrases: Phrase[]): Ex {
  const pairs = phrases.map((x) => [x.es.replace(/[¿?¡!]/g, ""), x.en] as Pair);
  return { t: "match", pairs, right: apart(pairs), ref: phrases.map((x) => x.es) };
}
/** The English column in an order where no row is already a pair. */
const apart = (pairs: Pair[]) => shuffleUntil(pairs.map((p) => p[1]), pairs[0][0], (x) => x.every((en, i) => en !== pairs[i][1]));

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
 * swap ("por favor, un café"), but an “y” stays where it is.
 */
function orders(es: string): string[] {
  const parts = es.split(/(?<=[.,])\s+/).map((x) => tilesOf(x).join(" "));
  const last = parts.length > 1 && parts[parts.length - 1].startsWith("y ") ? [parts.pop()!] : [];
  const first = parts.length > 1 && parts[0].startsWith("y ") ? ["y"] : [];
  if (first.length) parts[0] = parts[0].slice(2);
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

function practice(l: Lesson): Ex[] {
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
    out.push(p === heard ? tapHeard(p, l) : gaps.includes(p) ? gap(p, out.length + l.idx, l) : write(p, l));
  }

  // 4. The sentence they are about to say.
  const covered = l.ph.filter((p) => inside(p.es, l.speak.es)).map((p) => p.es);
  out.push(write(l.speak, l, covered.includes(l.speak.es) ? [l.speak.es] : covered.length ? covered : others(l.speak, l).filter((x) => l.ph.includes(x)).slice(0, 1).map((x) => x.es)));
  return out;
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

/** Phrases from the lessons before this one, the most recent lesson first. */
const taughtBefore = (unitId: number, idx: number): Phrase[] =>
  Object.entries(defs)
    .flatMap(([u, list]) => list.filter((_, i) => Number(u) < unitId || (Number(u) === unitId && i < idx)))
    .reverse()
    .flatMap((d) => d.phrases);

export function lessonContent(unitId: number, idx: number): LessonContent {
  const list = defs[unitId] ?? defs[1];
  const d = list[Math.min(idx, list.length - 1)];
  const questions = asks[unitId] ?? asks[1];
  // Warm-up: three phrases from the lesson before (or the previous unit's last lesson). The very first lesson has none.
  const prevUnit = defs[unitId - 1];
  const prev = idx > 0 ? list[Math.min(idx - 1, list.length - 1)].phrases : prevUnit ? prevUnit[prevUnit.length - 1].phrases : null;
  return {
    warmUp: prev ? [prev[0], prev[2], prev[4]] : [],
    phrases: d.phrases,
    known: [...d.phrases, ...taughtBefore(unitId, idx)],
    speak: d.speak,
    speakTip: d.tip,
    ask: questions[Math.min(idx, questions.length - 1)],
  };
}

/** The lesson's practice. It takes a few milliseconds to work out, so ask once, not on every render. */
export function lessonPractice(unitId: number, idx: number): Ex[] {
  const list = defs[unitId] ?? defs[1];
  const at = Math.min(idx, list.length - 1);
  return practice({ idx: at, ph: list[at].phrases, speak: list[at].speak, before: taughtBefore(unitId, at) });
}

/**
 * Who does exercise `i` of a lesson. The characters take turns, starting one
 * further along every four steps so nobody always gets the same kind of
 * exercise. Each has a voice of their own, so the recordings
 * (scripts/make-audio.mjs) follow this order too.
 */
export const speakerOf = (i: number): BuddyKind => (["sunny", "pip", "maya", "momo"] as const)[(i + Math.floor(i / 4)) % 4];
