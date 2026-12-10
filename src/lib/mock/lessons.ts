import { exercises as hand, newPhrases as handPhrases, speakPhrase as handSpeak, warmUp as handWarm, type Ex, type Phrase } from "./course";

/*
 * Sample lesson content for the three open units. Each lesson is a short list
 * of phrases; the six practice exercises are built from them so every lesson
 * has the same shape. Unit 3, lesson 1 keeps its hand-made exercises.
 */

export type LessonContent = {
  warmUp: Phrase[];
  phrases: Phrase[];
  exercises: Ex[];
  speak: Phrase;
  speakTip: string;
};

const p = (es: string, en: string): Phrase => ({ es, en });

type Def = { speak: Phrase; tip: string; phrases: Phrase[]; warm?: Phrase[] };

const unitWarm: Record<number, Phrase[]> = {
  3: handWarm,
  4: [p("Un café, por favor", "A coffee, please"), p("¿Cuánto cuesta?", "How much is it?"), p("La cuenta, por favor", "The bill, please")],
  5: [p("¿Dónde está la estación?", "Where is the station?"), p("A la derecha", "To the right"), p("Gracias", "Thank you")],
};

const defs: Record<number, Def[]> = {
  3: [
    { speak: p(handSpeak, "A coffee, please"), tip: "Your “café” was close. The stress falls on the last sound: ca-FÉ. Hear it slowly, then try again.", phrases: handPhrases },
    { speak: p("Quiero un bocadillo", "I would like a sandwich"), tip: "The “qu” is a hard k sound: KIE-ro. Hear it slowly, then try again.", phrases: [p("Un bocadillo", "A sandwich"), p("Una ensalada", "A salad"), p("Una tortilla", "An omelette"), p("Quiero un bocadillo", "I would like a sandwich"), p("Para comer, una tortilla", "To eat, an omelette"), p("Y para mí, una ensalada", "And for me, a salad")] },
    { speak: p("¿Cuánto es, por favor?", "How much is it, please?"), tip: "Let your voice rise at the end, like a question. Hear it slowly, then try again.", phrases: [p("¿Cuánto cuesta?", "How much is it?"), p("¿Cuánto es?", "How much is the total?"), p("Son seis euros", "That is six euros"), p("Cuesta dos euros", "It costs two euros"), p("Es muy caro", "It is very expensive"), p("Es barato", "It is cheap")] },
    { speak: p("Pago con tarjeta", "I pay by card"), tip: "The “j” in “tarjeta” is a soft breath from the throat. Hear it slowly, then try again.", phrases: [p("La cuenta, por favor", "The bill, please"), p("Pago con tarjeta", "I pay by card"), p("Pago en efectivo", "I pay in cash"), p("¿Puedo pagar con tarjeta?", "Can I pay by card?"), p("Aquí tiene", "Here you are"), p("Quédese con el cambio", "Keep the change")] },
    { speak: p("Un té y un bocadillo, por favor", "A tea and a sandwich, please"), tip: "Keep it smooth: one breath for the whole order. Hear it slowly, then try again.", phrases: [p("Un café, por favor", "A coffee, please"), p("Quiero un bocadillo", "I would like a sandwich"), p("¿Cuánto es?", "How much is the total?"), p("La cuenta, por favor", "The bill, please"), p("Pago con tarjeta", "I pay by card"), p("Muchas gracias", "Thank you very much")] },
  ],
  4: [
    { speak: p("Voy a la estación", "I am going to the station"), tip: "“Estación” stresses the last sound: es-ta-CIÓN. Hear it slowly, then try again.", phrases: [p("La estación", "The station"), p("El banco", "The bank"), p("La farmacia", "The pharmacy"), p("El museo", "The museum"), p("La plaza", "The square"), p("Voy a la estación", "I am going to the station")] },
    { speak: p("Gire a la derecha", "Turn right"), tip: "Roll the “r” lightly in “derecha”. Hear it slowly, then try again.", phrases: [p("A la derecha", "To the right"), p("A la izquierda", "To the left"), p("Todo recto", "Straight ahead"), p("Gire a la derecha", "Turn right"), p("Está cerca", "It is near"), p("Está lejos", "It is far")] },
    { speak: p("¿Dónde está la estación?", "Where is the station?"), tip: "Say “dónde” with a rising start: DÓN-de. Hear it slowly, then try again.", phrases: [p("¿Dónde está la estación?", "Where is the station?"), p("¿Dónde está el banco?", "Where is the bank?"), p("Perdone, ¿dónde está el hotel?", "Excuse me, where is the hotel?"), p("¿Está lejos?", "Is it far?"), p("¿Está cerca?", "Is it near?"), p("No entiendo", "I do not understand")] },
    { speak: p("Un billete, por favor", "A ticket, please"), tip: "The double “ll” sounds like a “y”: bi-YE-te. Hear it slowly, then try again.", phrases: [p("El autobús", "The bus"), p("El tren", "The train"), p("El taxi", "The taxi"), p("Un billete, por favor", "A ticket, please"), p("¿A qué hora sale el tren?", "What time does the train leave?"), p("¿Cuánto cuesta el billete?", "How much is the ticket?")] },
    { speak: p("Perdone, ¿dónde está el banco?", "Excuse me, where is the bank?"), tip: "Slow down at the comma, then finish the question. Hear it slowly, then try again.", phrases: [p("¿Dónde está la estación?", "Where is the station?"), p("A la derecha", "To the right"), p("Todo recto", "Straight ahead"), p("¿Está lejos?", "Is it far?"), p("Un billete, por favor", "A ticket, please"), p("Muchas gracias", "Thank you very much")] },
  ],
  5: [
    { speak: p("Tengo dos hermanos", "I have two brothers"), tip: "“Tengo” has a hard g: TEN-go. Hear it slowly, then try again.", phrases: [p("Tengo dos hermanos", "I have two brothers"), p("Tengo una hermana", "I have a sister"), p("Mi madre se llama Rosa", "My mother is called Rosa"), p("Mi padre es alto", "My father is tall"), p("Mi familia es grande", "My family is big"), p("Somos cuatro", "There are four of us")] },
    { speak: p("Trabajo en una oficina", "I work in an office"), tip: "The “j” in “trabajo” is a soft breath: tra-BA-jo. Hear it slowly, then try again.", phrases: [p("Trabajo en una oficina", "I work in an office"), p("Soy profesora", "I am a teacher"), p("Soy estudiante", "I am a student"), p("Trabajo en casa", "I work from home"), p("¿A qué te dedicas?", "What do you do?"), p("Me gusta mi trabajo", "I like my job")] },
    { speak: p("Me gusta leer", "I like reading"), tip: "Keep the vowels short and clean: me GUS-ta le-ER. Hear it slowly, then try again.", phrases: [p("Me gusta leer", "I like reading"), p("Me gusta cantar", "I like singing"), p("Juego al fútbol", "I play football"), p("Me gusta viajar", "I like travelling"), p("Escucho música", "I listen to music"), p("Cocino los domingos", "I cook on Sundays")] },
    { speak: p("Me encanta bailar", "I love dancing"), tip: "Stress “encanta” in the middle: en-CAN-ta. Hear it slowly, then try again.", phrases: [p("Me gusta el café", "I like coffee"), p("No me gusta el frío", "I do not like the cold"), p("¿Te gusta el té?", "Do you like tea?"), p("Me encanta bailar", "I love dancing"), p("No me gusta madrugar", "I do not like getting up early"), p("Prefiero el té", "I prefer tea")] },
    { speak: p("Mi hermano es alto", "My brother is tall"), tip: "“Hermano” starts with a silent h: er-MA-no. Hear it slowly, then try again.", phrases: [p("Mi hermano es alto", "My brother is tall"), p("Mi madre es simpática", "My mother is friendly"), p("Tiene el pelo corto", "He has short hair"), p("Es muy amable", "He is very kind"), p("Mi amiga es joven", "My friend is young"), p("Mis padres son mayores", "My parents are older")] },
    { speak: p("Tengo dos hermanos y me gusta leer", "I have two brothers and I like reading"), tip: "Join the two parts with “y” without stopping. Hear it slowly, then try again.", phrases: [p("Tengo dos hermanos", "I have two brothers"), p("Trabajo en una oficina", "I work in an office"), p("Me gusta leer", "I like reading"), p("Me encanta bailar", "I love dancing"), p("Mi hermano es alto", "My brother is tall"), p("Mucho gusto", "Nice to meet you")] },
  ],
};

const words = (s: string) => s.replace(/[¿?¡!,.]/g, "").split(" ");

function build(ph: Phrase[]): Ex[] {
  const en = (i: number, n: number) => {
    const others = ph.filter((_, k) => k !== i).map((x) => x.en);
    return [ph[i].en, others[(i + 1) % others.length], others[(i + 3) % others.length]].slice(0, n).sort((a, b) => a.length - b.length);
  };
  const es = (i: number) => {
    const others = ph.filter((_, k) => k !== i).map((x) => x.es.replace(/[¿?¡!,.]/g, "").toLowerCase());
    return [ph[i].es.replace(/[¿?¡!,.]/g, "").toLowerCase(), others[i % others.length], others[(i + 2) % others.length]].sort();
  };
  const shortest = ph.map((x, i) => ({ i, n: words(x.es).length })).filter((x) => x.n >= 2 && x.n <= 5).sort((a, b) => a.n - b.n)[0]?.i ?? 0;
  return [
    { t: "choose", prompt: ph[2].es, options: en(2, 3), answer: ph[2].en },
    { t: "build", en: ph[shortest].en, words: words(ph[shortest].es) },
    { t: "listen", audio: ph[0].es.replace(/[¿?¡!,.]/g, "").toLowerCase(), options: es(0), answer: ph[0].es.replace(/[¿?¡!,.]/g, "").toLowerCase() },
    { t: "choose", prompt: ph[3].es, options: en(3, 3), answer: ph[3].en },
    { t: "match", pairs: ph.slice(0, 5).map((x) => [x.es.replace(/[¿?¡!]/g, ""), x.en] as [string, string]) },
    { t: "type", audio: ph[4].es },
  ];
}

export function lessonContent(unitId: number, idx: number): LessonContent {
  const list = defs[unitId] ?? defs[3];
  const d = list[Math.min(idx, list.length - 1)];
  const prev = idx > 0 ? list[Math.min(idx - 1, list.length - 1)].phrases : null;
  const warmUp = prev ? [prev[0], prev[2], prev[4]] : (unitWarm[unitId] ?? unitWarm[3]);
  return {
    warmUp,
    phrases: d.phrases,
    exercises: unitId === 3 && idx === 0 ? hand : build(d.phrases),
    speak: d.speak,
    speakTip: d.tip,
  };
}
