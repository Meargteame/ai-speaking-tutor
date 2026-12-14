import type { Ex, Phrase } from "./course";

/*
 * Lesson content for the three V1 units. Each lesson is six phrases plus one
 * phrase to say out loud. The practice exercises are built from the phrases,
 * so every lesson has the same shape.
 */

export type LessonContent = {
  warmUp: Phrase[];
  phrases: Phrase[];
  exercises: Ex[];
  speak: Phrase;
  speakTip: string;
};

const p = (es: string, en: string): Phrase => ({ es, en });

type Def = { speak: Phrase; tip: string; phrases: Phrase[] };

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
    { speak: p("Gire a la derecha", "Turn right"), tip: "Roll the “r” lightly in “derecha”. Hear it slowly, then try again.", phrases: [p("A la derecha", "To the right"), p("A la izquierda", "To the left"), p("Todo recto", "Straight ahead"), p("Gire a la derecha", "Turn right"), p("Está cerca", "It is near"), p("Está lejos", "It is far")] },
    { speak: p("¿Dónde está la estación?", "Where is the station?"), tip: "Say “dónde” with a strong start: DÓN-de. Hear it slowly, then try again.", phrases: [p("¿Dónde está la estación?", "Where is the station?"), p("¿Dónde está el banco?", "Where is the bank?"), p("Perdone, ¿dónde está el hotel?", "Excuse me, where is the hotel?"), p("¿Está lejos?", "Is it far?"), p("¿Está cerca?", "Is it near?"), p("No entiendo", "I do not understand")] },
    { speak: p("Un billete, por favor", "A ticket, please"), tip: "The double “ll” sounds like a “y”: bi-YE-te. Hear it slowly, then try again.", phrases: [p("El autobús", "The bus"), p("El tren", "The train"), p("El taxi", "The taxi"), p("Un billete, por favor", "A ticket, please"), p("¿A qué hora sale el tren?", "What time does the train leave?"), p("¿Cuánto cuesta el billete?", "How much is the ticket?")] },
    { speak: p("Perdone, ¿dónde está el banco?", "Excuse me, where is the bank?"), tip: "Slow down at the comma, then finish the question. Hear it slowly, then try again.", phrases: [p("¿Dónde está la estación?", "Where is the station?"), p("A la derecha", "To the right"), p("Todo recto", "Straight ahead"), p("¿Está lejos?", "Is it far?"), p("Un billete, por favor", "A ticket, please"), p("Muchas gracias", "Thank you very much")] },
  ],
};

/** Every phrase in a unit, for the checkpoint and the unit's practice. */
export function unitPhrases(unitId: number): Phrase[] {
  const seen = new Set<string>();
  return (defs[unitId] ?? []).flatMap((d) => d.phrases).filter((x) => (seen.has(x.es) ? false : (seen.add(x.es), true)));
}

const bare = (s: string) => s.replace(/[¿?¡!,.]/g, "");
const words = (s: string) => bare(s).split(" ").filter(Boolean);
const lower = (s: string) => bare(s).toLowerCase();

/** "Complete the sentence": blank the longest word of a 2+ word phrase. */
function gap(ph: Phrase[], skip: number[]): Ex | null {
  const i = ph.findIndex((x, k) => !skip.includes(k) && words(x.es).length >= 2);
  if (i < 0) return null;
  const src = ph[i].es.replace(/[¿?¡!.]/g, "");
  const ws = src.split(" ");
  const k = ws.reduce((best, w, n) => (bare(w).length > bare(ws[best]).length ? n : best), 0);
  const answer = bare(ws[k]);
  const pool = [...new Set(ph.flatMap((x) => words(x.es)).filter((w) => w.toLowerCase() !== answer.toLowerCase() && w.length > 2))];
  const others = [pool[(i + 1) % pool.length], pool[(i + 4) % pool.length]].filter((w, n, a) => w && a.indexOf(w) === n);
  return {
    t: "gap",
    before: ws.slice(0, k).join(" "),
    after: ws[k].replace(/^[^,]*/, "") + (k < ws.length - 1 ? " " : "") + ws.slice(k + 1).join(" "),
    options: [answer, ...others].sort(),
    answer,
    en: ph[i].en,
    ref: [ph[i].es],
  };
}

function build(ph: Phrase[]): Ex[] {
  const en = (i: number) => {
    const others = ph.filter((_, k) => k !== i).map((x) => x.en);
    return [...new Set([ph[i].en, others[(i + 1) % others.length], others[(i + 3) % others.length]])].sort((a, b) => a.length - b.length);
  };
  const es = (i: number) => {
    const others = ph.filter((_, k) => k !== i).map((x) => lower(x.es));
    return [...new Set([lower(ph[i].es), others[i % others.length], others[(i + 2) % others.length]])].sort();
  };
  const tiles = ph.map((x, i) => ({ i, n: words(x.es).length })).filter((x) => x.n >= 2 && x.n <= 5).sort((a, b) => a.n - b.n)[0]?.i ?? 0;
  const out: (Ex | null)[] = [
    { t: "choose", prompt: ph[2].es, options: en(2), answer: ph[2].en, ref: [ph[2].es] },
    { t: "listen", audio: lower(ph[0].es), options: es(0), answer: lower(ph[0].es), ref: [ph[0].es] },
    gap(ph, [0, 2, tiles]),
    { t: "build", en: ph[tiles].en, words: words(ph[tiles].es), ref: [ph[tiles].es] },
    { t: "choose", prompt: ph[3].es, options: en(3), answer: ph[3].en, ref: [ph[3].es] },
    { t: "match", pairs: ph.slice(0, 5).map((x) => [x.es.replace(/[¿?¡!]/g, ""), x.en] as [string, string]), ref: ph.slice(0, 5).map((x) => x.es) },
    { t: "type", audio: ph[4].es, ref: [ph[4].es] },
  ];
  return out.filter((x): x is Ex => x !== null);
}

export function lessonContent(unitId: number, idx: number): LessonContent {
  const list = defs[unitId] ?? defs[1];
  const d = list[Math.min(idx, list.length - 1)];
  // Warm-up: three phrases from the lesson before (or the previous unit's last lesson). The very first lesson has none.
  const prevUnit = defs[unitId - 1];
  const prev = idx > 0 ? list[Math.min(idx - 1, list.length - 1)].phrases : prevUnit ? prevUnit[prevUnit.length - 1].phrases : null;
  return {
    warmUp: prev ? [prev[0], prev[2], prev[4]] : [],
    phrases: d.phrases,
    exercises: build(d.phrases),
    speak: d.speak,
    speakTip: d.tip,
  };
}
